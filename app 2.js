(() => {
'use strict';
const $=id=>document.getElementById(id);
const dayKeys=['2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03'];
const days=[
{date:'2026-12-30',label:'12/30（三）',title:'飛向福岡，冬日旅程開始！',theme:'DAY 01 • HAKATA',pic:'https://commons.wikimedia.org/wiki/Special:FilePath/Hakata_station_2024_3.jpg?width=1000',fallback:'assets/cover.jpg',desc:'抵達日本後先住進博多祇園，喝一口熱湯、逛一段夜景，第一晚簡單就很幸福。',tip:'去程 BR120 實際落地時間是 18:55，不是舊版行程的 18:30；入境與接駁請保留足夠時間。',events:[
['15:30–18:55','長榮航空 BR120・高雄 → 福岡','飛機','3 小時 25 分','KHH → FUK','已付款・去程機票'],
['18:55–19:55','入境、領行李','步行','約 60 分','福岡機場國際線','依入境人潮調整'],
['19:55–20:40','前往祇園飯店、辦理入住','接駁巴士＋地鐵／計程車','約 45 分','HOTEL TORIFITO HAKATA GION','住宿已確認'],
['20:45–21:40','博多豚骨拉麵晚餐','步行','約 55 分','博多／祇園','彈性・未訂位'],
['21:40–22:10','祇園與中洲夜景散步','步行','約 30 分','福岡市區','早點休息，隔天要搭早班 JR']
]},
{date:'2026-12-31',label:'12/31（四）',title:'由布院泡溫泉，金鱗湖慢旅行',theme:'DAY 02 • YUFUIN',pic:'https://commons.wikimedia.org/wiki/Special:FilePath/Lake_Kinrin_with_Morning_fog.jpg?width=1000',fallback:'assets/yufuin.jpg',desc:'小鎮的甜點香、湯屋的暖霧，還有金鱗湖的倒影；今年最後一天，交給由布院的慢節奏。',tip:'12:00–13:00 的私人湯屋已確認，2 人 ¥2,500 現金付款。Dogenkai 仍以 21:15 原訂位為準，20:30 尚未確認變更。',events:[
['06:50–07:20','飯店前往博多車站','步行／地鐵','30 分','HOTEL → 博多站','請提早到月台'],
['07:43–10:02','JR 特急 博多 → 由布院','JR','2 小時 19 分','博多 → 由布院','已購票・去程指定班次'],
['10:15–11:20','湯之坪街道散步','步行','65 分','由布院','甜點、雜貨、街景'],
['11:20–11:45','前往私人湯屋','步行／計程車','25 分','ゆふいん夢ひろば','請提前抵達'],
['12:00–13:00','雙人私人露天湯屋 ♨','步行','60 分','ゆふいん夢ひろば','已確認・¥2,500（現金）'],
['13:15–14:30','午餐：鰻魚或地雞釜飯','步行','75 分','由布院','年末營業時間待確認'],
['14:30–15:15','金鱗湖散步','步行','45 分','金鱗湖','湖畔拍照'],
['15:15–16:30','湯之坪自由逛街','步行','75 分','由布院','準備返回車站'],
['16:30–17:00','由布院站候車','步行','30 分','由布院站','預留上車時間'],
['17:17–19:27','JR 特急 由布院 → 博多','JR','2 小時 10 分','由布院 → 博多','已購票・回程指定班次'],
['19:45–20:35','飯店稍作休息、準備晚餐','步行','50 分','祇園飯店','若時間調整需縮短休息'],
['21:15','Hakata Izakaya Dogenkai 晚餐','步行／計程車','依用餐情況','博多','已確認・2 位；20:30 改期未確認']
]},
{date:'2027-01-01',label:'1/1（五）',title:'太宰府初詣，新年好運開場',theme:'DAY 03 • DAZAIFU',pic:'https://commons.wikimedia.org/wiki/Special:FilePath/Dazaifu_Tenmangu.jpg?width=1000',fallback:'assets/dazaifu.jpg',desc:'走進參道、感受熱鬧初詣，吃一口熱熱的梅枝餅，讓2027的第一天從滿滿儀式感開始。',tip:'元旦太宰府人潮可能非常多，請務必預留排隊彈性；晚餐 20:30「個室 水炊善哉」已確認 2 位。',events:[
['08:00–09:30','飯店 → 太宰府','地鐵＋西鐵','約 90 分','祇園 → 天神 → 太宰府','元旦列車與轉乘人潮多'],
['09:30–12:00','太宰府天滿宮初詣','步行','150 分','太宰府天滿宮','新年參拜・排隊彈性'],
['12:15–14:30','參道午餐＋梅枝餅','步行','135 分','太宰府表參道','推薦梅枝餅、拉麵／蕎麥麵'],
['14:30–15:30','返回福岡市區','西鐵＋地鐵','約 60 分','太宰府 → 天神','現場確認班次'],
['15:30–18:30','天神散步或回飯店休息','步行／地鐵','180 分','天神／祇園','彈性安排'],
['19:50–20:20','前往水炊鍋餐廳','地鐵／步行','約 30 分','福岡市區','請提前到達'],
['20:30','個室 水炊善哉・雞肉水炊鍋','步行','依用餐情況','福岡市區','已確認・2 位']
]},
{date:'2027-01-02',label:'1/2（六）',title:'門司港復古散步，跨海去水族館',theme:'DAY 04 • MOJIKO',pic:'https://commons.wikimedia.org/wiki/Special:FilePath/Mojiko_Station_20221023-1.jpg?width=1000',fallback:'assets/mojiko.jpg',desc:'在紅磚老街遇見海風，搭關門連絡船到下關，欣賞企鵝與海洋世界。好天氣再加碼皿倉山夜景！',tip:'門司港渡船、海響館和皿倉山都需查看 1/2 當日營運資訊；皿倉山只在天候與交通許可時前往。',events:[
['07:15–09:20','飯店 → 小倉 → 門司港','JR','約 125 分','福岡 → 北九州','依當日車次調整'],
['09:20–10:45','門司港車站、懷舊街區','步行','85 分','門司港','經典復古港灣景點'],
['11:00–12:00','午餐：海鮮壽司','步行','60 分','門司港','年初營業時間待確認'],
['12:00–12:45','門司港碼頭 → 下關唐戶','渡輪＋步行','45 分','關門連絡船','可能受風浪影響'],
['12:45–15:30','海響水族館','步行','165 分','下關 海響館','保留 2.5–3 小時'],
['15:30–16:15','搭船返回北九州','渡輪＋JR','45 分','唐戶 → 門司港','視實際船班'],
['17:30–18:30','皿倉山夜景（天氣好才去）','JR＋接駁＋纜車','60 分','皿倉山','條件式・不強求'],
['20:00 左右','返回博多、自由晚餐','JR／地鐵','彈性','福岡市區','以體力及末班車為準']
]},
{date:'2027-01-03',label:'1/3（日）',title:'天神大採買，滿載好心情回台灣',theme:'DAY 05 • TENJIN',pic:'https://commons.wikimedia.org/wiki/Special:FilePath/Hakata_station_2024_3.jpg?width=1000',fallback:'assets/shopping.jpg',desc:'最後一天把時間留給天神地下街、百貨與博多伴手禮，下午到機場，帶著滿滿的九州回憶回家。',tip:'回程實際為 BR119 19:55 起飛（不是舊版的 19:30）；建議 16:00 從飯店出發，17:00 前抵達國際線航廈。',events:[
['09:00','退房／寄放行李','步行','約 20 分','祇園飯店','飯店正式退房時間 11:00'],
['10:00–11:30','天神地下街購物','地鐵＋步行','90 分','天神','年初營業時間需確認'],
['11:30–13:00','岩田屋／福岡三越＋午餐','步行','90 分','天神','壽司或海鮮丼'],
['13:00–15:30','天神／博多購物、買伴手禮','地鐵＋步行','150 分','天神／博多阪急','注意行李容量'],
['15:40–16:00','返回飯店領行李','地鐵＋步行','20 分','祇園飯店','準備前往機場'],
['16:00–17:00','前往福岡機場國際線','接駁巴士＋地鐵／計程車','約 60 分','飯店 → 福岡機場','建議 17:00 前抵達'],
['19:55–22:00','長榮航空 BR119・福岡 → 高雄','飛機','3 小時 05 分','FUK → KHH','已付款・回程機票']
]}
];
const travelTransport=[
{icon:'✈️',title:'機場 ↔ 博多',route:'福岡機場國際線 ⇄ 國內線接駁 ⇄ 地鐵 ⇄ 祇園',detail:'前往國際線時，搭地鐵到福岡空港站後還需要免費航廈接駁巴士；若行李較多，也可比較計程車或機場直達巴士。',link:'https://www.fukuoka-airport.jp/en/access/'},
{icon:'🚂',title:'由布院 JR 特急',route:'12/31 博多 07:43 → 由布院 10:02',detail:'回程由布院 17:17 → 博多 19:27。以已購車票的實際車次、車廂與座位為準，建議提前 15–20 分鐘抵達車站。',link:'https://www.jrkyushu.co.jp/'},
{icon:'⛩️',title:'太宰府初詣',route:'祇園／天神 → 西鐵福岡（天神）→ 二日市轉車 → 太宰府',detail:'可搭地鐵後步行轉乘西鐵。元旦參拜熱門，請留足候車與排隊時間。',link:'https://dazaifutenmangu.or.jp/'},
{icon:'🚢',title:'門司港 → 下關',route:'博多 → 小倉 → 門司港 → 關門連絡船 → 唐戶',detail:'逛門司港懷舊區後搭船赴唐戶，參觀海響館；請以現場最新船班及風浪狀況為準。',link:'https://www.kanmon-kisen.co.jp/'},
{icon:'🌃',title:'皿倉山夜景',route:'門司港／小倉 → 八幡 → 接駁 → 纜車',detail:'加碼景點，依當天天氣、纜車營業及時間決定是否前往，不勉強趕行程。',link:'https://www.sarakurayama-cablecar.co.jp/'},
{icon:'🛍️',title:'天神與博多購物',route:'地鐵祇園／天神 + 步行',detail:'1/3 可先在天神地下街與百貨購物，再回博多買伴手禮；16:00 領行李後前往機場。',link:'https://www.fukuoka-airport.jp/'}
];
const makeId=()=> (globalThis.crypto?.randomUUID?.() || `x${Date.now()}_${Math.random().toString(36).slice(2)}`);
const expenseSeed=[
{id:'seed-flight-a',date:'2026-12-30',name:'長榮航空來回機票－旅人 A',category:'機票',amount:18829,currency:'TWD',status:'paid',payer:'A',split:'A',note:'BR120 / BR119・易遊網付款成功（旅人 A）'},
{id:'seed-flight-b',date:'2026-12-30',name:'長榮航空來回機票－旅人 B',category:'機票',amount:18829,currency:'TWD',status:'paid',payer:'B',split:'B',note:'BR120 / BR119・易遊網付款成功（旅人 B）'},
{id:'seed-hotel',date:'2026-12-30',name:'HOTEL TORIFITO HAKATA GION 四晚雙人房',category:'住宿',amount:15583,currency:'TWD',status:'paid',payer:'A',split:'both',note:'已付款；不含早餐。飯店當地住宿稅另付'},
{id:'seed-jr',date:'2026-12-31',name:'博多 ⇄ 由布院 JR 特急來回（2 人）',category:'交通',amount:null,currency:'JPY',status:'paid',payer:'A',split:'both',note:'已購票，但付款金額未從確認資料中取得，請補填'},
{id:'seed-onsen',date:'2026-12-31',name:'由布院私人湯屋（2 人）',category:'溫泉',amount:2500,currency:'JPY',status:'planned',payer:'none',split:'both',note:'ゆふいん夢ひろば・12:00–13:00・現金支付'},
{id:'seed-tax',date:'2026-12-30',name:'福岡住宿稅（4 晚 × 2 人）',category:'住宿',amount:1600,currency:'JPY',status:'planned',payer:'none',split:'both',note:'暫按每人每晚 ¥200 估算，實際依飯店現場收取'},
{id:'seed-dogenkai',date:'2026-12-31',name:'Dogenkai 晚餐（2 人）',category:'餐飲',amount:null,currency:'JPY',status:'planned',payer:'none',split:'both',note:'21:15 已確認，改 20:30 尚未成功確認；金額待用餐後填'},
{id:'seed-mizutaki',date:'2027-01-01',name:'個室 水炊善哉 雞肉水炊鍋（2 人）',category:'餐飲',amount:null,currency:'JPY',status:'planned',payer:'none',split:'both',note:'20:30 已預約 2 位；餐費尚未確定'},
{id:'seed-aquarium',date:'2027-01-02',name:'海響水族館門票（2 人）',category:'門票',amount:null,currency:'JPY',status:'planned',payer:'none',split:'both',note:'金額請依入場門票填入'},
{id:'seed-ferry',date:'2027-01-02',name:'關門連絡船船票（2 人）',category:'交通',amount:null,currency:'JPY',status:'planned',payer:'none',split:'both',note:'依實際搭乘與票價填入'},
{id:'seed-sarakura',date:'2027-01-02',name:'皿倉山纜車（條件式）',category:'門票',amount:null,currency:'JPY',status:'planned',payer:'none',split:'both',note:'僅天候與交通許可才前往'}
];
const packDefaults=['護照（有效期限檢查）','兩人機票／登機證','飯店訂房確認資料','JR 由布院來回車票','日圓現金與信用卡','網卡／eSIM／漫遊設定','日本交通卡','手機充電線與行動電源','發熱衣／外套／圍巾','舒適好走的鞋','溫泉用毛巾與換洗衣物','常備藥品','旅行保險資料','伴手禮購物袋'];
const spotDefaults=['博多車站','祇園與中洲夜景','湯之坪街道','由布院私人湯屋','金鱗湖','太宰府天滿宮','梅枝餅','門司港車站','關門海峽渡輪','下關海響水族館','皿倉山夜景（選去）','天神地下街'];
const makeSeed=()=>({version:2,people:{A:'珈欣',B:'旅伴'},theme:'hongkong',customAccent:'',rate:0.22,expenses:expenseSeed.map(e=>({...e,updatedAt:Date.now()})),hotels:[{id:'hotel-main',name:'HOTEL TORIFITO HAKATA GION',jp:'ホテル・トリフィート博多祇園',from:'2026-12-30',to:'2027-01-03',checkin:'15:00',checkout:'11:00',address:'福岡市博多區冷泉町8-24',status:'已確認',detail:'4 晚・雙人房一張大床・不含早餐・房費已付；住宿稅現場付款'}],pack:packDefaults.map(n=>({id:makeId(),name:n,done:false})),spots:spotDefaults.map(n=>({id:makeId(),name:n,done:false}))});
let state;
const storeKey='kyushu-trip-site-v2';
try{const stored=localStorage.getItem(storeKey);state=stored?{...makeSeed(),...JSON.parse(stored)}:makeSeed();}catch(e){state=makeSeed()}
state.expenses=Array.isArray(state.expenses)?state.expenses:expenseSeed.map(e=>({...e}));
state.hotels=Array.isArray(state.hotels)?state.hotels:[];
state.pack=Array.isArray(state.pack)?state.pack:[];state.spots=Array.isArray(state.spots)?state.spots:[];
let selectedDay=dayKeys[0],filterStatus='all',filterCat='all',filterQuery='',cloud=null,cloudActive=false;
const $all=s=>document.querySelectorAll(s);
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nval=n=>Number.isFinite(Number(n))?Number(n):0;
const numberFormat=new Intl.NumberFormat('zh-TW',{maximumFractionDigits:0});
const money=(n,c='TWD')=>c==='JPY'?'¥'+numberFormat.format(Math.round(n)):'NT$'+numberFormat.format(Math.round(n));
const valueTwd=e=>e.amount===null||e.amount===''||e.amount===undefined?null:nval(e.amount)*(e.currency==='JPY'?state.rate:1);
const dateLabel=d=>d==='2026-12-30'?'12/30':d==='2026-12-31'?'12/31':d==='2027-01-01'?'1/1':d==='2027-01-02'?'1/2':d==='2027-01-03'?'1/3':d;
const statusBadge=s=>`<span class="badge ${s==='paid'?'badge-paid':'badge-planned'}">${s==='paid'?'✓ 已付款':'◇ 未付款／待估價'}</span>`;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(window.__toast);window.__toast=setTimeout(()=>$('toast').classList.remove('show'),2500)}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(state));$('save-status').textContent=cloudActive?'雲端＋本機':'本機已儲存'}catch(e){$('save-status').textContent='建議備份 JSON';}}
function applyTheme(){document.body.dataset.theme=state.theme||'hongkong';document.documentElement.style.setProperty('--user-accent',state.customAccent||'');if(state.customAccent){document.documentElement.style.setProperty('--teal',state.customAccent)}else{document.documentElement.style.removeProperty('--teal')} $('theme-select').value=state.theme||'hongkong';$('accent-color').value=state.customAccent||'#176b69';}
function renderFlights(){const flights=[{no:'BR120',date:'2026/12/30（三）',src:'KHH',srcCity:'高雄小港',dst:'FUK',dstCity:'福岡',take:'15:30',land:'18:55',label:'去程'}, {no:'BR119',date:'2027/01/03（日）',src:'FUK',srcCity:'福岡',dst:'KHH',dstCity:'高雄小港',take:'19:55',land:'22:00',label:'回程'}];$('flights-list').innerHTML=flights.map(f=>`<article class="flight-card"><div class="flight-top"><span class="airline">✈ 長榮航空 EVA AIR　${f.label}</span><span class="flight-number">${f.no}</span></div><div class="flight-route"><div><div class="airport-code">${f.src}</div><div>${f.srcCity}</div><div class="flight-time">${f.take}</div></div><div class="arrow">➜</div><div class="end"><div class="airport-code">${f.dst}</div><div>${f.dstCity}</div><div class="flight-time">${f.land}</div></div></div><div class="flight-meta"><span>📆 ${f.date}</span><span>✅ 機票已付款</span><span>🕒 當地時間</span></div></article>`).join('');$('hotels-list').innerHTML=state.hotels.map((h,i)=>`<article class="hotel-card"><div><div class="badge badge-paid">🏡 ${escape(h.status||'已確認')}</div><h3>${escape(h.name)}</h3><div class="japanese">${escape(h.jp||'')}</div><div>📍 ${escape(h.address||'地址待補')}</div><div class="hotel-params"><div><small>入住日期</small><strong>${escape(dateLabel(h.from))}</strong></div><div><small>退房日期</small><strong>${escape(dateLabel(h.to))}</strong></div><div><small>入住（此時間起）</small><strong>${escape(h.checkin||'待確認')}</strong></div><div><small>退房（此時間前）</small><strong>${escape(h.checkout||'待確認')}</strong></div><div><small>住宿天數</small><strong>${Math.max(0,Math.round((new Date(h.to+'T12:00:00')-new Date(h.from+'T12:00:00'))/86400000))} 晚</strong></div></div></div><aside class="hotel-side"><strong>${i===0?'✔ 官方已確認':'📌 自行新增'}</strong><p>${escape(h.detail||'補充資訊可在此記錄。')}</p>${i===0?'<span class="muted-note">房費已付款 NT$15,583；住宿稅另付</span>':`<button class="outline-button" data-delete-hotel="${escape(h.id)}">移除這筆住宿</button>`}</aside></article>`).join('');}
function renderBudget(){const known=state.expenses.filter(e=>valueTwd(e)!==null), paid=known.filter(e=>e.status==='paid'),pending=known.filter(e=>e.status==='planned');const totalPaid=paid.reduce((s,e)=>s+valueTwd(e),0),totalPending=pending.reduce((s,e)=>s+valueTwd(e),0), unknown=state.expenses.filter(e=>valueTwd(e)===null).length;
$('budget-stats').innerHTML=[['✅ 已付金額',money(totalPaid),'已付款且金額已知'],['⏳ 待付已知',money(totalPending),'僅包含已有金額的待付款'],['🧮 預計總額',money(totalPaid+totalPending),'已知費用合計'],['❔ 待補金額',`${unknown} 筆`,'未知金額不計入總額']].map(([k,v,t])=>`<div class="stat-card"><div class="stat-name">${k}</div><div class="stat-value">${v}</div><div class="stat-caption">${t}</div></div>`).join('');
const cats={};known.forEach(e=>cats[e.category]=(cats[e.category]||0)+valueTwd(e));const max=Math.max(1,...Object.values(cats));$('category-bars').innerHTML=Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([cat,val])=>`<div class="budget-line"><b>${escape(cat)}</b><div class="bar-bg"><div class="bar-inner" style="width:${(val/max)*100}%"></div></div><b>${money(val)}</b></div>`).join('')||'<p>尚無金額資料</p>';
const payerPaid={A:0,B:0},share={A:0,B:0};paid.forEach(e=>{const v=valueTwd(e);if(e.payer==='A'||e.payer==='B')payerPaid[e.payer]+=v;if(e.split==='both'){share.A+=v/2;share.B+=v/2}else if(e.split==='A'||e.split==='B')share[e.split]+=v});const diff=payerPaid.A-share.A;
$('payer-summary').innerHTML=['A','B'].map(x=>`<div class="payer-row"><div><b>${escape(state.people[x])}</b><small>已知費用・已付款</small></div><div><strong>${money(payerPaid[x])}</strong><small>個人應分攤 ${money(share[x])}</small></div></div>`).join('')+`<div class="split-note">${Math.abs(diff)<1?'目前兩人已付款分攤相等。':diff>0?`${escape(state.people.B)} 依已知已付款項目，尚應分攤 ${money(diff)} 給 ${escape(state.people.A)}。`:`${escape(state.people.A)} 依已知已付款項目，尚應分攤 ${money(-diff)} 給 ${escape(state.people.B)}。`}<br><small>此為已付款代墊試算，未納入待付款及金額不明項目。</small></div>`;
$('budget-rows').innerHTML=[...state.expenses].sort((a,b)=>a.date.localeCompare(b.date)).map(e=>`<tr><td>${escape(dateLabel(e.date))}</td><td><b>${escape(e.name)}</b><br><small>${escape(e.note||'')}</small></td><td>${escape(e.category)}</td><td>${statusBadge(e.status)}</td><td class="amount-strong">${valueTwd(e)===null?'待填':money(e.amount,e.currency)}</td><td class="amount-strong">${valueTwd(e)===null?'—':money(valueTwd(e))}</td></tr>`).join('');$('rate-input').value=state.rate;}
function renderDates(){$('date-tabs').innerHTML=days.map((d,i)=>`<button role="tab" aria-selected="${d.date===selectedDay}" data-date="${d.date}" class="date-tab ${d.date===selectedDay?'active':''}"><strong>DAY ${i+1}</strong><small>${d.label}</small></button>`).join('');const d=days.find(x=>x.date===selectedDay)||days[0];$('day-details').innerHTML=`<article class="day-main"><div class="day-hero"><img src="${escape(d.pic)}" alt="${escape(d.title)}" onerror="this.onerror=null;this.src='${escape(d.fallback)}'" /><div class="day-hero-copy"><span class="day-badge">${escape(d.theme)}</span><h3>${escape(d.title)}</h3><p>${escape(d.desc)}</p><p>🏨 每晚住宿：HOTEL TORIFITO HAKATA GION</p></div></div><div class="day-schedule">${d.events.map(e=>`<div class="timeline-item"><div class="timeline-time">${escape(e[0])}</div><div class="timeline-card"><h4>${escape(e[1])}</h4><p>📍 ${escape(e[4])}</p><div class="timeline-meta"><span>🚏 ${escape(e[2])}</span><span>⏱ ${escape(e[3])}</span>${/已確認|已購票|已付款|已預約/.test(e[5])?'<span class="reserved">★ 已確認項目</span>':''}</div><p style="margin-top:7px">${escape(e[5])}</p></div></div>`).join('')}</div><div class="day-footer"><b>★ 當日提醒：</b> ${escape(d.tip)}</div></article>`;}
function renderTransport(){$('transport-cards').innerHTML=travelTransport.map(t=>`<article class="transport-card"><h3>${t.icon} ${escape(t.title)}</h3><div class="transport-route">${escape(t.route)}</div><p>${escape(t.detail)}</p><a href="${t.link}" target="_blank" rel="noopener" class="text-action">查看官方資料 ↗</a></article>`).join('');}
function renderLedger(){const cats=[...new Set(state.expenses.map(e=>e.category))].sort();$('filter-category').innerHTML='<option value="all">所有分類</option>'+cats.map(cat=>`<option ${cat===filterCat?'selected':''}>${escape(cat)}</option>`).join('');$('filter-status').value=filterStatus;$('filter-query').value=filterQuery;const items=state.expenses.filter(e=>(filterStatus==='all'||e.status===filterStatus)&&(filterCat==='all'||e.category===filterCat)&&(e.name+e.category+e.note+(e.amount??'')).toLowerCase().includes(filterQuery.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date));$('ledger-list').innerHTML=items.map(e=>`<article class="ledger-entry"><div class="ledger-entry-top"><div><h4>${escape(e.name)}</h4><small>${escape(dateLabel(e.date))}・${escape(e.category)}</small></div><div class="expense-large">${valueTwd(e)===null?'金額待填':money(e.amount,e.currency)}</div></div><div class="ledger-entry-meta">${statusBadge(e.status)}<span>付款：${escape(e.payer==='A'?state.people.A:e.payer==='B'?state.people.B:'未指定')}</span><span>分攤：${escape(e.split==='both'?'兩人均分':state.people[e.split]||'')}</span>${valueTwd(e)!==null&&e.currency==='JPY'?`<span>約 ${money(valueTwd(e))}</span>`:''}</div><small>${escape(e.note||'')}</small><div class="ledger-entry-actions"><button data-edit-expense="${escape(e.id)}">✎ 編輯</button><button data-delete-expense="${escape(e.id)}">🗑 刪除</button></div></article>`).join('')||'<article class="paper-card">沒有符合條件的記帳資料。</article>';
$('expense-payer').querySelector('option[value="A"]').textContent=state.people.A;$('expense-payer').querySelector('option[value="B"]').textContent=state.people.B;$('expense-split').querySelector('option[value="A"]').textContent=state.people.A+' 個人支出';$('expense-split').querySelector('option[value="B"]').textContent=state.people.B+' 個人支出';}
function renderChecks(){const render=(items,loc,type)=>{$(loc).innerHTML=items.map(e=>`<div class="check-item ${e.done?'done':''}"><input type="checkbox" id="c_${escape(e.id)}" data-check-type="${type}" data-check-id="${escape(e.id)}" ${e.done?'checked':''}/><label for="c_${escape(e.id)}">${escape(e.name)}</label>${type==='pack'&&!packDefaults.includes(e.name)?`<button data-remove-check="${escape(e.id)}" title="移除">×</button>`:''}</div>`).join('');const done=items.filter(x=>x.done).length;$(type==='pack'?'pack-progress':'spot-progress').textContent=`${done} / ${items.length} 完成`};render(state.pack,'pack-list','pack');render(state.spots,'spot-list','spots')}
function renderAll(){applyTheme();renderFlights();renderBudget();renderDates();renderTransport();renderLedger();renderChecks();persist()}
function selectTab(name){document.body.classList.add('js-working');$all('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${name}`));$all('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));history.replaceState(null,'','#'+name);window.scrollTo({top:0,behavior:'smooth'});}
function expenseModal(id=null){const e=id?state.expenses.find(x=>x.id===id):null;$('expense-form').reset();$('expense-id').value=e?.id||'';$('expense-modal-title').textContent=e?'編輯這筆花費':'新增旅遊花費';$('expense-date').value=e?.date||selectedDay;$('expense-name').value=e?.name||'';let cat=e?.category||'餐飲';const opts=[...$('expense-category').options].map(o=>o.value);$('expense-category').value=opts.includes(cat)?cat:'custom';$('custom-category-wrap').hidden=$('expense-category').value!=='custom';$('expense-custom-category').value=opts.includes(cat)?'':cat;$('expense-amount').value=e?.amount??'';$('expense-currency').value=e?.currency||'JPY';$('expense-status').value=e?.status||'paid';$('expense-payer').value=e?.payer||'A';$('expense-split').value=e?.split||'both';$('expense-note').value=e?.note||'';$('expense-editor').hidden=false; $('expense-editor').scrollIntoView({behavior:'smooth',block:'start'}); setTimeout(()=>$('expense-name').focus(),120);}
function saveExpense(ev){ev.preventDefault();const cat=$('expense-category').value==='custom'?$('expense-custom-category').value.trim():$('expense-category').value;const amountText=$('expense-amount').value.trim();if(!cat){toast('請填入分類');return};const existingId=$('expense-id').value;const e={id:existingId||makeId(),date:$('expense-date').value,name:$('expense-name').value.trim(),category:cat,amount:amountText===''?null:Number(amountText),currency:$('expense-currency').value,status:$('expense-status').value,payer:$('expense-payer').value,split:$('expense-split').value,note:$('expense-note').value.trim(),updatedAt:Date.now()};if(!e.name||!e.date||Number.isNaN(e.amount)||e.amount<0){toast('請檢查日期、項目和金額');return};const i=state.expenses.findIndex(x=>x.id===e.id);if(i>=0)state.expenses[i]=e;else state.expenses.push(e);persist();renderBudget();renderLedger();$('expense-editor').hidden=true;toast('已儲存這筆花費');if(cloudActive&&cloud)cloud.upsertExpense(e).catch(err=>toast('雲端同步失敗：'+err.message));}
function deleteExpense(id){const e=state.expenses.find(x=>x.id===id);if(!e||!confirm(`確定刪除「${e.name}」？`))return;state.expenses=state.expenses.filter(x=>x.id!==id);persist();renderBudget();renderLedger();if(cloudActive&&cloud)cloud.deleteExpense(id).catch(err=>toast('雲端刪除失敗：'+err.message));}
function setNames(){state.people.A=$('person-a').value.trim()||'旅人 A';state.people.B=$('person-b').value.trim()||'旅人 B';state.theme=$('theme-select').value;state.customAccent=$('accent-color').value==='#176b69'?'':$('accent-color').value;renderAll();$('settings-modal').close();toast('偏好設定已儲存')}
function download(name,text,type='application/json;charset=utf-8'){const blob=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csvValue(v){const s=String(v??'');return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s}
function exportCsv(){const header=['日期','項目','分類','原始金額','幣別','狀態','付款人','分攤方式','台幣換算','備註'];const rows=state.expenses.map(e=>[e.date,e.name,e.category,e.amount??'',e.currency,e.status,e.payer,e.split,valueTwd(e)??'',e.note]);const csv='\uFEFF'+[header,...rows].map(r=>r.map(csvValue).join(',')).join('\r\n');download('九州跨年旅行記帳.csv',csv,'text/csv;charset=utf-8')}
function saveHotel(ev){ev.preventDefault();const from=$('hotel-from').value,to=$('hotel-to').value;if(to<=from){toast('退房日期必須晚於入住日期');return}state.hotels.push({id:makeId(),name:$('hotel-name').value.trim(),from,to,checkin:$('hotel-checkin').value,checkout:$('hotel-checkout').value,address:$('hotel-address').value.trim(),status:$('hotel-status').value,detail:'自行新增住宿'});persist();renderFlights();$('hotel-modal').close();toast('已加入住宿資訊')}
function goCloudMessage(msg){$('cloud-user').textContent=msg}
async function connectCloud(){let config;try{config=JSON.parse($('firebase-json').value);if(!config.apiKey||!config.projectId||!config.authDomain)throw Error('請填入完整的 Firebase 設定 JSON')}catch(e){toast('Firebase 設定格式錯誤：'+e.message);return}try{localStorage.setItem('kyushu-firebase-config',JSON.stringify(config));const mod=await import('./cloud.js');cloud=await mod.makeCloud(config,{onExpenses:(expenses)=>{state.expenses=expenses;persist();renderBudget();renderLedger()},onStatus:(s)=>{$('sync-banner').textContent=s;goCloudMessage(s);$('save-status').textContent=cloudActive?'雲端同步中':'本機已儲存'},onMembership:renderMembership});await cloud.signIn();$('cloud-create').disabled=false;$('cloud-join').disabled=false;goCloudMessage(`已登入：${cloud.user.email||'Google 帳戶'}｜你的 UID：${cloud.user.uid}`);toast('Google 登入成功');}catch(e){toast('雲端連線失敗：'+e.message);goCloudMessage('連線失敗：'+e.message)}}
function renderMembership(info){if(!info){$('cloud-membership').innerHTML='';return}cloudActive=true;const owner=info.ownerUid===cloud.user.uid;$('cloud-membership').innerHTML=`<p><b>目前旅行本：</b><code>${escape(info.id)}</code> <button id="copy-trip-code" class="outline-button">複製代碼</button></p><p><b>成員數：</b>${info.memberUids?.length||1} ｜${owner?'你是建立者':'你是共同編輯者'}</p>${owner?'<label>加入旅伴 UID <input id="invite-uid" placeholder="請旅伴登入後複製 UID" /></label><button id="invite-member" class="outline-button">加入旅伴授權</button>':''}`;}
function initEvents(){
$all('[data-tab]').forEach(b=>b.addEventListener('click',()=>selectTab(b.dataset.tab)));
$('theme-btn').addEventListener('click',()=>{const arr=['hongkong','sakura','ocean','night'];const i=arr.indexOf(state.theme);state.theme=arr[(i+1)%arr.length];state.customAccent='';renderAll();toast('已換成新的色系')});
$('settings-btn').addEventListener('click',()=>{$('person-a').value=state.people.A;$('person-b').value=state.people.B;applyTheme();$('settings-modal').showModal()});
$all('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close).close()));
$all('[data-inline-close]').forEach(b=>b.addEventListener('click',()=>{$(b.dataset.inlineClose).hidden=true}));
$('save-settings').addEventListener('click',setNames);
$('rate-input').addEventListener('change',e=>{const n=Number(e.target.value);if(n<=0||n>10){toast('請輸入有效匯率');e.target.value=state.rate;return}state.rate=n;persist();renderBudget();toast('匯率試算值已更新')});
$('date-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-date]');if(!b)return;selectedDay=b.dataset.date;renderDates()});
$('add-expense-btn').addEventListener('click',()=>expenseModal());
$('expense-category').addEventListener('change',()=>{$('custom-category-wrap').hidden=$('expense-category').value!=='custom'});
$('expense-form').addEventListener('submit',saveExpense);
$('ledger-list').addEventListener('click',e=>{const a=e.target.closest('[data-edit-expense]');const b=e.target.closest('[data-delete-expense]');if(a)expenseModal(a.dataset.editExpense);if(b)deleteExpense(b.dataset.deleteExpense)});
$('filter-status').addEventListener('change',e=>{filterStatus=e.target.value;renderLedger()});$('filter-category').addEventListener('change',e=>{filterCat=e.target.value;renderLedger()});$('filter-query').addEventListener('input',e=>{filterQuery=e.target.value;renderLedger()});
$('add-hotel').addEventListener('click',()=>{$('hotel-form').reset();$('hotel-modal').showModal()});$('hotel-form').addEventListener('submit',saveHotel);$('hotels-list').addEventListener('click',e=>{const b=e.target.closest('[data-delete-hotel]');if(!b||!confirm('確定移除這筆住宿資訊？'))return;state.hotels=state.hotels.filter(h=>h.id!==b.dataset.deleteHotel);persist();renderFlights()});
$('export-json').addEventListener('click',()=>download('九州跨年旅遊網站_完整備份.json',JSON.stringify({exportedAt:new Date().toISOString(),...state},null,2)));
$('export-csv').addEventListener('click',exportCsv);
$('import-json').addEventListener('change',async ev=>{const f=ev.target.files?.[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!Array.isArray(data.expenses)||!Array.isArray(data.pack)||!Array.isArray(data.spots))throw Error('檔案不是本網站的完整備份');if(!confirm('匯入會覆蓋目前本機旅行資訊，確定繼續嗎？'))return;state={...makeSeed(),...data};renderAll();toast('已還原 JSON 備份');}catch(err){toast('無法匯入：'+err.message)}finally{ev.target.value=''}});
const onCheck=e=>{const b=e.target.closest('[data-remove-check]');if(b){state.pack=state.pack.filter(x=>x.id!==b.dataset.removeCheck);renderChecks();persist();return}const c=e.target.closest('[data-check-id]');if(!c)return;const arr=state[c.dataset.checkType];const x=arr.find(y=>y.id===c.dataset.checkId);if(x){x.done=c.checked;persist();renderChecks()}};$('pack-list').addEventListener('change',onCheck);$('spot-list').addEventListener('change',onCheck);$('pack-list').addEventListener('click',onCheck);
$('pack-form').addEventListener('submit',e=>{e.preventDefault();const name=$('pack-new').value.trim();if(!name)return;state.pack.push({id:makeId(),name,done:false});$('pack-new').value='';renderChecks();persist()});
$('back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
try{$('firebase-json').value=localStorage.getItem('kyushu-firebase-config')||''}catch(e){}
$('firebase-connect').addEventListener('click',connectCloud);
$('cloud-create').addEventListener('click',async()=>{try{if(!cloud)throw Error('請先登入 Google');await cloud.createTrip(state.expenses);cloudActive=true;persist();toast('雲端旅行本已建立');}catch(e){toast('建立失敗：'+e.message)}});
$('cloud-join').addEventListener('click',async()=>{try{if(!cloud)throw Error('請先登入 Google');const id=$('cloud-trip-code').value.trim();if(!id)throw Error('請填旅行本代碼');await cloud.joinTrip(id);cloudActive=true;persist();toast('已加入並開始即時同步');}catch(e){toast('加入失敗：'+e.message)}});
$('cloud-membership').addEventListener('click',async e=>{if(e.target.id==='copy-trip-code'&&cloud?.tripId){try{await navigator.clipboard.writeText(cloud.tripId);toast('已複製代碼')}catch{toast('請手動複製顯示的代碼')}}if(e.target.id==='invite-member'){const uid=$('invite-uid').value.trim();if(!uid){toast('請輸入旅伴 UID');return}try{await cloud.addMember(uid);toast('已授權旅伴 UID');$('invite-uid').value=''}catch(err){toast('授權失敗：'+err.message)}}});
}
window.tripApp={getState:()=>state,setCloudExpenses:(expenses)=>{state.expenses=expenses;persist();renderBudget();renderLedger()}};
renderAll();initEvents();document.body.classList.add('js-working');const hash=location.hash.slice(1).replace(/^tab-/, '');if(['flights','budget','itinerary','transport','ledger','pack'].includes(hash))selectTab(hash);
})();
