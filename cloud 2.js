// Firebase is optional. This module is only loaded when the user explicitly configures cloud sync.
// Firebase public web config contains project identifiers, not private server credentials.
// Install FIRESTORE_RULES.txt in Firebase console before enabling shared records.
import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, doc, collection, getDoc, setDoc, updateDoc, deleteDoc, onSnapshot, arrayUnion } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

export async function makeCloud(config, {onExpenses, onStatus, onMembership}) {
  const app=getApps().find(x=>x.name==='kyushu-trip') || initializeApp(config,'kyushu-trip');
  const auth=getAuth(app);
  const db=getFirestore(app);
  let user=null,tripId=null,unsubscribe=null,tripUnsubscribe=null;
  const compactId=()=>globalThis.crypto?.randomUUID?.().replaceAll('-','')||'trip'+Date.now()+Math.random().toString(36).slice(2);
  const api={
    get user(){return user},get tripId(){return tripId},
    async signIn(){const res=await signInWithPopup(auth,new GoogleAuthProvider());user=res.user;onStatus(`已登入 ${user.email}，可建立或加入旅行本`);return user},
    async createTrip(expenses){if(!user)throw Error('請先登入 Google');if(tripId)throw Error('目前已連接旅行本');const id=compactId();const record={ownerUid:user.uid,memberUids:[user.uid],title:'九州跨年 2026–2027',createdAt:Date.now(),updatedAt:Date.now()};await setDoc(doc(db,'trips',id),record);tripId=id;for(const e of expenses){await setDoc(doc(db,'trips',id,'expenses',e.id),e)}startSync();return id},
    async joinTrip(id){if(!user)throw Error('請先登入 Google');if(!/^[a-zA-Z0-9_-]{12,80}$/.test(id))throw Error('旅行本代碼格式錯誤');const ref=doc(db,'trips',id);const snap=await getDoc(ref);if(!snap.exists())throw Error('找不到旅行本，或旅伴尚未授權你的 UID');const data=snap.data();if(!data.memberUids.includes(user.uid))throw Error('你尚未取得授權：請建立者將你的 UID 加入成員');tripId=id;startSync();return id},
    async addMember(uid){if(!tripId||!user)throw Error('請先建立旅行本');if(!/^[a-zA-Z0-9_-]{16,200}$/.test(uid))throw Error('UID 格式可能不正確');const ref=doc(db,'trips',tripId);const current=await getDoc(ref);if(current.data().ownerUid!==user.uid)throw Error('只有旅行本建立者可以授權新成員');await updateDoc(ref,{memberUids:arrayUnion(uid),updatedAt:Date.now()});},
    async upsertExpense(e){if(!tripId)throw Error('尚未連接旅行本');await setDoc(doc(db,'trips',tripId,'expenses',e.id),e)},
    async deleteExpense(id){if(!tripId)throw Error('尚未連接旅行本');await deleteDoc(doc(db,'trips',tripId,'expenses',id))},
    disconnect(){unsubscribe?.();tripUnsubscribe?.();unsubscribe=tripUnsubscribe=null;tripId=null;onMembership(null)}
  };
  function startSync(){
    unsubscribe?.();tripUnsubscribe?.();
    tripUnsubscribe=onSnapshot(doc(db,'trips',tripId),snapshot=>{
      if(snapshot.exists()){const d=snapshot.data();onMembership({...d,id:tripId});onStatus('☁️ 雲端共編已連線・雙人即時同步記帳')}
    },error=>onStatus('雲端成員同步異常：'+error.message));
    unsubscribe=onSnapshot(collection(db,'trips',tripId,'expenses'),snapshot=>{
      const expenses=snapshot.docs.map(d=>d.data());
      // Each expense is a distinct Firestore document: simultaneous additions on separate phones do not overwrite each other.
      onExpenses(expenses);onStatus('☁️ 雲端記帳已同步・資料也備份於本機');
    },error=>onStatus('雲端記帳同步異常：'+error.message));
  }
  return api;
}
