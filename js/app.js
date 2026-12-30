window.CAW_BOOT=true;
{
/* audit 2026-12-04: every timer the app starts is remembered here, so a language switch (which boots the app again without reloading) can stop the old copy's timers instead of letting them poke the new screen.
   Only the app's own code sees these two names; the radio keeps its own timers and plays on. */
let dead=false;const TM=new Set();
const setTimeout=(f,ms,...a)=>{const id=window.setTimeout((...x)=>{TM.delete(id);if(!dead)f(...x)},ms,...a);TM.add(id);return id};
const setInterval=(f,ms,...a)=>{const id=window.setInterval((...x)=>{if(!dead)f(...x)},ms,...a);TM.add(id);return id};
window.CAW_TEARDOWN=()=>{dead=true;TM.forEach(id=>{window.clearTimeout(id);window.clearInterval(id)});TM.clear();
  if(idbPend||idbWant){const j=idbPend||idbWant;idbPend=idbWant=null;idb().then(d=>{d.transaction('kv','readwrite').objectStore('kv').put(j,KEY)}).catch(()=>{})}};/* the last backup still goes out */
const I18=window.CAW_I18N,_t=I18.t;
const OL='#14100F';
const COLORS={classic:['#2B2422','#5A463F'],midnight:['#22306E','#4A5BA8'],forest:['#1E5A3A','#3F8A5E'],plum:['#5A2A6A','#8A559A'],cocoa:['#6A3E22','#9A6A44'],snow:['#ECE6DA','#FFFFFF'],ruby:['#8A1F2E','#B8475A'],ocean:['#14606B','#3A939E'],golden:['#9A6814','#D9A441'],rose:['#A84A6E','#D6809E'],sky:['#2E5E98','#6E9FD4'],mint:['#22806A','#5FC0A6'],slate:['#4A505C','#7A828E']};
const ITEMS=[
 {id:'detective',slot:'costume',n:'Detective',p:200},
 {id:'professor',slot:'costume',n:'Wild-haired professor',p:300},
 {id:'painter',slot:'costume',n:'Surreal painter',p:300},
 {id:'rocker',slot:'costume',n:'Rock legend',p:400},
 {id:'pirate',slot:'costume',n:'Pirate captain',p:200},
 {id:'poet',slot:'costume',n:'Gloomy poet',p:150},
 {id:'photographer',slot:'costume',n:'Press photographer',p:500},
 {id:'classic',slot:'color',n:'Classic black',p:0},
 {id:'beanie',slot:'hat',n:'Cozy beanie',p:10,gone:1}, /* taken out of the shop 2026-12-03 (Narek); kids who own it keep it */
 {id:'cap',slot:'hat',n:'Baseball cap',p:15},
 {id:'party',slot:'hat',n:'Party hat',p:20},
 {id:'santa',slot:'hat',n:'Red Santa hat',p:25},
 {id:'tophat',slot:'hat',n:'Top hat',p:30},
 {id:'grad',slot:'hat',n:'Graduation cap',p:35},
 {id:'wizard',slot:'hat',n:'Wizard hat',p:45},
 {id:'crown',slot:'hat',n:'Golden crown',p:60},
 {id:'f_happy',slot:'face',n:'Happy face',p:60},
 {id:'f_wink',slot:'face',n:'Wink',p:80},
 {id:'f_wow',slot:'face',n:'Wow!',p:80},
 {id:'f_love',slot:'face',n:'Heart eyes',p:100},
 {id:'f_star',slot:'face',n:'Starry eyes',p:120},
 {id:'f_sly',slot:'face',n:'Sly look',p:100},
 {id:'f_angry',slot:'face',n:'Grumpy',p:80},
 {id:'f_think',slot:'face',n:'Thinking',p:80},
 {id:'f_doubt',slot:'face',n:'Not so sure',p:100},
 {id:'g_round',slot:'eyes',n:'Round glasses',p:15},
 {id:'g_square',slot:'eyes',n:'Big smart glasses',p:20},
 {id:'g_heart',slot:'eyes',n:'Heart glasses',p:25},
 {id:'g_star',slot:'eyes',n:'Star glasses',p:30},
 {id:'g_aviator',slot:'eyes',n:'Cool aviators',p:35},
 {id:'g_3d',slot:'eyes',n:'3D movie glasses',p:40},
 {id:'bg_sky',slot:'bg',n:'Sunny sky',p:15},
 {id:'bg_snow',slot:'bg',n:'Snowy evening',p:20},
 {id:'bg_sunset',slot:'bg',n:'Sunset',p:20},
 {id:'bg_sea',slot:'bg',n:'Under the sea',p:25},
 {id:'bg_library',slot:'bg',n:'Cozy library',p:25},
 {id:'bg_night',slot:'bg',n:'Starry night',p:30},
 {id:'bg_aurora',slot:'bg',n:'Northern lights',p:35},
 {id:'bg_space',slot:'bg',n:'Outer space',p:45},
 {id:'bg_paris',slot:'bg',n:'Paris',p:35},
 {id:'bg_egypt',slot:'bg',n:'Pyramids of Egypt',p:35},
 {id:'bg_china',slot:'bg',n:'Great Wall of China',p:35},
 {id:'bg_nyc',slot:'bg',n:'New York',p:35},
 {id:'bg_london',slot:'bg',n:'London',p:35},
 {id:'bg_japan',slot:'bg',n:'Mount Fuji',p:35},
 {id:'bg_rome',slot:'bg',n:'Rome',p:35},
 {id:'bg_sydney',slot:'bg',n:'Sydney',p:35},
 {id:'bg_ararat',slot:'bg',n:'Mount Ararat',p:35},
 {id:'bg_belgrade',slot:'bg',n:'Belgrade',p:35},
 {id:'oak',slot:'tree',n:'Big oak',p:15},
 {id:'pine',slot:'tree',n:'Tall pine',p:15},
 {id:'birch',slot:'tree',n:'Birch',p:20},
 {id:'maple',slot:'tree',n:'Autumn maple',p:25},
 {id:'apple',slot:'tree',n:'Apple tree',p:25},
 {id:'cherry',slot:'tree',n:'Cherry blossom',p:30},
 {id:'palm',slot:'tree',n:'Palm tree',p:35},
 {id:'snowfir',slot:'tree',n:'Snowy fir',p:40},
 {id:'bowtie',slot:'neck',n:'Bow tie',p:10},
 {id:'scarf',slot:'neck',n:'Striped scarf',p:15},
 {id:'medal',slot:'neck',n:'Gold medal',p:40},
 {id:'midnight',slot:'color',n:'Midnight blue',p:25},
 {id:'forest',slot:'color',n:'Forest green',p:25},
 {id:'cocoa',slot:'color',n:'Cocoa brown',p:25},
 {id:'plum',slot:'color',n:'Plum purple',p:30},
 {id:'ruby',slot:'color',n:'Ruby red',p:25},
 {id:'ocean',slot:'color',n:'Ocean teal',p:25},
 {id:'sky',slot:'color',n:'Sky blue',p:25},
 {id:'mint',slot:'color',n:'Mint green',p:30},
 {id:'rose',slot:'color',n:'Rose pink',p:30},
 {id:'slate',slot:'color',n:'Stormy grey',p:30},
 {id:'golden',slot:'color',n:'Golden crow',p:60},
 {id:'snow',slot:'color',n:'Snow crow',p:50}
];
const SLOTS=[['hat','Hats'],['face','Faces'],['eyes','Glasses'],['bg','Backgrounds'],['tree','Trees'],['neck','Neck'],['costume','Costumes'],['color','Colours']];
/* a hat, glasses or neck item takes the costume off, so the kid sees what they picked */
const OVER=['hat','eyes','neck','face'];
const withItem=(eq,it)=>Object.assign({},eq,{[it.slot]:it.id},OVER.includes(it.slot)?{costume:null}:{},it.slot==='face'?{eyes:null}:{});
const DEFAULT_EQ={costume:null,bg:null,hat:null,face:null,eyes:null,tree:null,neck:null,hand:null,color:'classic'};
/* shop art: hand-drawn in Recraft (img/shop). Layers share one 512 frame: base crow + hat / eyes / neck / face on top. */
const COSTUMES=['detective','professor','painter','rocker','pirate','poet','photographer'];
function crowSVG(eq,o){
  eq=Object.assign({},DEFAULT_EQ,eq||{});o=o||{};
  const im=(f,c)=>`<img class="${c}" src="img/shop/${f}.webp" alt="" draggable="false" loading="lazy" onerror="this.remove()">`;
  const cos=COSTUMES.includes(eq.costume);
  let h='';
  if(o.bg&&eq.bg)h+=im('bg-'+eq.bg.replace(/^bg_/,''),'sbg');
  if(eq.tree)h+=im('tree-'+eq.tree,'stree');
  if(cos)h+=im('costume-'+eq.costume,'sb');
  else{
    h+=im('b/'+(COLORS[eq.color]?eq.color:'classic'),'sb');
    if(eq.neck)h+=im(eq.neck,'sl');
    if(eq.face)h+=im(eq.face,'sl');else if(eq.eyes)h+=im(eq.eyes,'sl');
    if(eq.hat&&eq.hat!=='beanie')h+=im(eq.hat,'sl');
  }
  return `<span class="cl${o.sleep?' zz':''}${o.flip?' fl':''}">${h}</span>`;
}
const BN={first:1,nest:2,bookworm:3,raven:4,explorer:5,globe:6,hunter:7,quiz:8};
const ICON={
 first:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v13"/>',
 nest:'<path d="M3 13h18c0 4-4 7-9 7s-9-3-9-7z"/><ellipse cx="9" cy="11" rx="2.2" ry="2.8"/><ellipse cx="14" cy="10.5" rx="2.2" ry="2.8"/>',
 bookworm:'<path d="M4 19h16M5 19V8h4v11M9 19V5h4v14M14 19l2-12 4 1-2 11"/>',
 raven:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/>',
 explorer:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 hunter:'<path d="M4 19 L12 5 L20 19 Z"/><path d="M9 14h6"/>',
 feather:'<path d="M20 4C10 4 5 10 5 19l2 1c1-6 5-10 11-12-5 3-8 6-9 10 7 0 11-6 11-14z"/>',
 quiz:'<path d="M9 9a3 3 0 1 1 4 2.8c-.7.3-1 1-1 1.7V15"/><path d="M12 18.5v.5"/>'
};
const FEATHER='<img class="fi" src="img/ui/feather.webp" alt="" aria-hidden="true">';
function mapSVG(cs){
  const land=[
   '15,25 40,20 85,18 120,30 125,40 100,65 83,73 98,82 75,68 62,58 55,42 30,32',
   '100,82 120,80 145,96 140,112 122,128 110,144 105,130 108,108 99,94',
   '170,54 171,46 175,42 185,37 190,32 185,28 195,20 210,20 220,25 220,45 208,49 195,52',
   '163,69 175,55 190,53 212,59 223,78 231,79 220,105 212,118 200,125 192,105 189,86 172,85 163,76',
   '220,45 220,25 250,17 290,13 320,18 350,22 340,30 320,40 310,50 302,60 290,70 285,80 280,88 275,75 260,82 252,70 238,65 228,60 215,55',
   '294,112 302,104 316,102 325,105 333,117 326,129 315,124 295,124'
  ].map(p=>`<polygon points="${p}"/>`).join('');
  const pins=cs.map((c,i)=>{const g=GEO[c];if(!g)return'';const [x,y]=g,col=PINC[i%PINC.length];return `<g><path d="M${x} ${y}V${y-12}" stroke="#14132B" stroke-width="1.4"/><path d="M${x} ${y-12}h9l-2.5 3 2.5 3h-9z" fill="${col}" stroke="#14132B" stroke-width="1"/><circle cx="${x}" cy="${y}" r="1.6" fill="#14132B"/><title>${esc(I18.country(c))}</title></g>`}).join('');
  return `<svg class="map" viewBox="0 0 360 160" role="img" aria-label="${esc(_t('mapAria',cs.length))}"><g fill="#F3E7C4" stroke="#14132B" stroke-width="1.3" stroke-linejoin="round">${land}<ellipse cx="318" cy="53" rx="3" ry="7"/><ellipse cx="177" cy="36" rx="2.5" ry="4"/><ellipse cx="161" cy="25" rx="4" ry="2.5"/><ellipse cx="352" cy="131" rx="2.5" ry="5"/></g>${pins}</svg>`;
}

const T={
 animals:{l:'ANIMALS',bg:'var(--ok)',fg:'var(--white)'},
 nature:{l:'NATURE',bg:'var(--k-teal)',fg:'var(--white)'},
 technology:{l:'TECH',bg:'var(--blue)',fg:'var(--white)'},
 space:{l:'SPACE',bg:'var(--k-navy)',fg:'var(--white)'},
 dinosaurs:{l:'DINOS & ANCIENT',bg:'var(--k-brown)',fg:'var(--white)'},
 sports:{l:'SPORTS',bg:'var(--k-orange)',fg:'var(--white)'},
 kid_heroes:{l:'KID HEROES',bg:'var(--sun)',fg:'var(--night)'},
 arts:{l:'ART & MUSIC',bg:'var(--k-plum)',fg:'var(--white)'},
 food:{l:'FOOD',bg:'var(--k-olive)',fg:'var(--white)'},
 ocean:{l:'OCEAN',bg:'var(--k-ocean)',fg:'var(--white)'},
 records:{l:'RECORDS & ODDITIES',bg:'var(--k-violet)',fg:'var(--white)'},
 invention:{l:'INVENTIONS',bg:'var(--orange)',fg:'var(--white)'},
 good_news:{l:'KIND NEWS',bg:'var(--pink)',fg:'var(--white)'},
 birthday:{l:'BORN THIS WEEK',bg:'var(--sun)',fg:'var(--night)'},
 game:{l:'GAME',bg:'var(--k-cyan)',fg:'var(--white)'},
 movie:{l:'MOVIE',bg:'var(--purple)',fg:'var(--white)'},
 album:{l:'MUSIC',bg:'var(--k-rose)',fg:'var(--white)'},
 book:{l:'BOOK',bg:'var(--k-cobalt)',fg:'var(--white)'},
 app:{l:'APP',bg:'var(--plum)',fg:'var(--white)'},
 recipe:{l:'RECIPE',bg:'var(--k-orange)',fg:'var(--white)',k:'Cook with The Caw!'},
 joke:{l:'JOKES',bg:'var(--gold)',fg:'var(--night)',k:'Giggle break!'},
 story:{l:'FUNNY STORY',bg:'var(--k-aqua)',fg:'var(--white)',k:'Story time!'},
 prank:{l:'BEST PRANKS',bg:'var(--k-lime)',fg:'var(--night)',k:'World\'s Best Pranks'},
 on_this_day:{l:'ON THIS DAY',bg:'var(--k-indigo)',fg:'var(--white)',k:'On this day!'},
 minecraft:{l:'MINECRAFT',bg:'var(--k-grass)',fg:'var(--white)'},
 ai:{l:'ROBOTS & AI',bg:'var(--k-cyan)',fg:'var(--white)'},
 screen:{l:'SCREEN',bg:'var(--purple)',fg:'var(--white)'},
 music:{l:'MUSIC NEWS',bg:'var(--k-rose)',fg:'var(--white)'},
 other:{l:'NEWS',bg:'var(--night)',fg:'var(--white)'}
};
const CK={space:{l:'SPACE',bg:'var(--k-navy)',fg:'var(--white)'},nature:{l:'NATURE',bg:'var(--k-teal)',fg:'var(--white)'},sports:{l:'SPORTS',bg:'var(--k-orange)',fg:'var(--white)'},culture:{l:'CULTURE',bg:'var(--k-plum)',fg:'var(--white)'},holiday:{l:'HOLIDAY',bg:'var(--red)',fg:'var(--white)'},science:{l:'SCIENCE',bg:'var(--blue)',fg:'var(--white)'},other:{l:'EVENT',bg:'var(--night)',fg:'var(--white)'}};
Object.keys(T).forEach(k=>{T[k].l=I18.label(k,T[k].l);if(T[k].k)T[k].k=I18.kick(k,T[k].k)});Object.keys(CK).forEach(k=>{CK[k].l=I18.ck(k,CK[k].l)});
const OLDKIND={kids_movies:'movie',kids_books:'book',apps:'app',games:'game',music:'album',albums:'album'};
const NEWS_TOPICS=['animals','nature','technology','invention','good_news','space','dinosaurs','sports','kid_heroes','arts','food','ocean','records'];
const EXPLORER_N=8;
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const ord=n=>n+((n%100>=11&&n%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
const fmtDate=I18.fmtDate;

/* Issues come from data.js (built by build.py from issues/<week>/issue.json). */
const ISSUES=(window.CAW_ISSUES||[]).map(I18.applyIssue).map(raw=>{
  let news=raw.stories||[],reviews=raw.reviews;
  if(!reviews){reviews=news.filter(s=>OLDKIND[s.rubric]).map(s=>Object.assign({kind:OLDKIND[s.rubric]},s));news=news.filter(s=>!OLDKIND[s.rubric])}
  const fix=(s,i,pre)=>Object.assign({},s,{key:pre+i,t:pre==='r'?(T[s.kind]?s.kind:'other'):(T[s.rubric]?s.rubric:'other'),
    country:s.country==='UK'?'United Kingdom':s.country,img:s.photo&&s.photo.local?raw._dir+'/'+s.photo.local:''});
  const FA={onthisday:'on_this_day','on-this-day':'on_this_day',jokes:'joke',recipes:'recipe'};
  const fun=(raw.fun||[]).map((s,i)=>Object.assign({},s,{key:'f'+i,t:T[FA[s.kind]||s.kind]?(FA[s.kind]||s.kind):'story',img:s.photo&&s.photo.local?raw._dir+'/'+s.photo.local:''}));
  const N=news.map((s,i)=>fix(s,i,'n')),R=reviews.map((s,i)=>fix(s,i,'r')),X=(raw.extra||[]).map((s,i)=>fix(s,i,'x')); /* Extra (Narek 2026-12-04): bonus news after the quiz */
  const conv=x=>{const m=/^([srf])(\d+)$/.exec(String(x).trim());if(!m)return null;const k=(m[1]==='s'?'n':m[1])+(+m[2]-1);return k};
  let order=(raw.order||[]).map(conv).filter(Boolean);
  const all=N.map(s=>s.key).concat(R.map(s=>s.key),fun.map(s=>s.key));
  order=order.filter((k,j)=>all.includes(k)&&order.indexOf(k)===j);
  if(!order.length){const X=[];const rr=R.map(s=>s.key),ff=fun.map(s=>s.key);while(rr.length||ff.length){if(rr.length)X.push(rr.shift());if(ff.length)X.push(ff.shift())}
    const nk=N.map(s=>s.key),gap=X.length?nk.length/(X.length+1):0;order=[];let xi=0;nk.forEach((k,j)=>{order.push(k);while(xi<X.length&&j+1>=Math.round(gap*(xi+1)))order.push(X[xi++])});while(xi<X.length)order.push(X[xi++])}
  all.forEach(k=>{if(!order.includes(k))order.push(k)});
  return {lang:raw.lang,fun,order,id:raw.issue,date:raw.date,status:raw.status,number:raw.number,theme:raw.theme,cow:raw.crow_of_week&&raw.crow_of_week.local?{src:raw._dir+'/'+raw.crow_of_week.local,by:raw.crow_of_week.by||'',age:raw.crow_of_week.age||''}:null,coming:(raw.coming_up||[]).slice().sort((a,b)=>a.date<b.date?-1:1).slice(0,3),/* Narek 2026-12-03: 3 events per issue */news:N,reviews:R,extra:X};
}).sort((a,b)=>a.id<b.id?1:-1);
const TODAY=new Date().toISOString().slice(0,10);
const CURRENT=ISSUES.find(I=>I.status!=='draft')||ISSUES[0]; /* the newest finished issue is the main one; drafts wait in the list */
let IS=CURRENT;
const NUMBERED=ISSUES.some(I=>I.number!=null);
const issueLabel=I=>I.number!=null?_t('no',I.number):NUMBERED?_t('trial'):_t('no',+String(I.id).split('W')[1]||'');
const itemOf=(I,k)=>(k[0]==='n'?I.news:k[0]==='x'?I.extra:k[0]==='r'?I.reviews:I.fun)[+k.slice(1)];
const item=k=>itemOf(IS,k);

const GEO={Ethiopia:[219,81],Brazil:[137,112],Netherlands:[185,38],USA:[85,60],'United States':[85,60],Japan:[319,54],France:[182,43],Thailand:[280,82],'United Kingdom':[177,36],Kenya:[217,90],Canada:[80,34],India:[258,69],Australia:[314,115],Mexico:[78,67],Iceland:[161,25],Peru:[105,100],'New Zealand':[352,131],Egypt:[210,64],Norway:[189,29],Greenland:[140,18],Ireland:[172,37],Germany:[190,40],Italy:[192,48],Spain:[178,50],Portugal:[173,51],Sweden:[194,28],Finland:[203,26],Denmark:[189,35],Poland:[199,39],Greece:[203,51],Turkey:[214,51],China:[288,56],'South Korea':[310,55],Indonesia:[295,100],Philippines:[307,80],Vietnam:[287,80],Singapore:[285,95],'South Africa':[205,128],Nigeria:[188,88],Ghana:[180,89],Tanzania:[218,100],Uganda:[214,92],Rwanda:[212,96],Madagascar:[228,118],Morocco:[176,58],Argentina:[124,135],Chile:[112,130],Colombia:[106,90],Ecuador:[100,96],'Costa Rica':[93,84],Cuba:[98,72],Switzerland:[187,44],Austria:[194,43],Belgium:[183,40],Scotland:[176,33],Wales:[174,38],England:[178,38],Serbia:[202,46],Ukraine:[210,40],Mongolia:[285,45],Nepal:[262,64],Bangladesh:[270,70],Pakistan:[250,62],'Saudi Arabia':[226,68],'United Arab Emirates':[238,69],Israel:[217,60],Jordan:[218,61],Antarctica:[220,156],Space:null};
const PINC=['#D6245F','#2F3FE0','#0E8A3E','#C94A00','#7B2FE0','#007A74'];

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dom=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};
const $=id=>document.getElementById(id);
const KEY='caw-app-1';
/* The build this page really is. The "version" workflow rewrites this value in the same commit that writes version.json, so the two always match for a fresh page and differ for a page that came from an old cache. */
const CAW_BUILD='2026-12-05 16:39 cf20ff6';
const cawVerLabel=()=>({ru:'Версия',sr:'Verzija'}[I18.LANG]||'Version')+' '+CAW_BUILD;
const fresh=()=>({read:{},quiz:{},seen:[],own:['classic'],paid:{classic:0},hi:0,eq:Object.assign({},DEFAULT_EQ),bonus:0,early:false});
let st=fresh(),cur=null,big=false,tab='today',fromQuiz=false,slot='hat',pick=null,reached=false;
/* audit 2026-12-04: a saved note with the wrong shape (damaged storage) is treated as missing, so the app never crashes on it and the IndexedDB copy can take over */
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),isArr=Array.isArray,isNum=x=>x===undefined||(typeof x==='number'&&isFinite(x));
function sane(v){return isObj(v)&&isObj(v.read)&&Object.values(v.read).every(isArr)&&(v.quiz===undefined||isObj(v.quiz))&&(v.seen===undefined||isArr(v.seen))&&(v.own===undefined||(isArr(v.own)&&v.own.every(x=>typeof x==='string')))&&(v.paid===undefined||isObj(v.paid))&&(v.eq===undefined||isObj(v.eq))&&(v.qa===undefined||isObj(v.qa))&&(v.opened===undefined||isArr(v.opened))&&(v.gifts===undefined||isArr(v.gifts))&&isNum(v.bonus)&&isNum(v.hi)&&isNum(v.t)}
let lsOk=false;try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(sane(v)){st=Object.assign(fresh(),v);lsOk=true}}catch(e){}
if(st.eq){st.eq.hand=null}
/* feathers never vanish (Narek 2026-12-03): remember what each item cost when it was bought, and never let the earned total go down when rules or issues change */
/* prices changed 2026-12-04 (Narek): costumes got pricier. Anything bought before that without a recorded price is counted at the OLD price, so nobody loses feathers */
const OLD_P={'detective':40,'professor':45,'painter':45,'rocker':50,'pirate':40,'poet':35,'photographer':80,'f_happy':15,'f_wink':20,'f_wow':20,'f_angry':20,'f_think':20,'f_sly':25,'f_doubt':25,'f_love':25,'f_star':30};
st.paid=st.paid||{};st.own.forEach(id=>{if(st.paid[id]===undefined){const it=ITEMS.find(i=>i.id===id);st.paid[id]=OLD_P[id]!==undefined?OLD_P[id]:(it?it.p:0)}});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
/* audit 2026-12-04: two tabs / the home-screen app and the browser share one saved note. Before every write we fold in whatever the other one saved (read items, quizzes, items owned and feathers only ever grow, so they are joined, never overwritten).
   It works in place so nothing that holds a piece of the state goes stale. "Start over" stamps st.rst; the side with the later stamp wins as a whole. */
function mergeIn(st,o){if(!sane(o))return;const sr=st.rst||0,or=o.rst||0;
  if(or>sr){Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,fresh(),o);return}if(sr>or)return;
  Object.keys(o.read).forEach(id=>{const a=st.read[id]||(st.read[id]=[]);o.read[id].forEach(k=>{if(!a.includes(k))a.push(k)})});
  Object.keys(o.quiz||{}).forEach(k=>{if(o.quiz[k]&&!st.quiz[k])st.quiz[k]=o.quiz[k]});
  ['seen','own','opened','gifts'].forEach(f=>{if(!o[f])return;const a=st[f]||(st[f]=[]);o[f].forEach(k=>{if(!a.includes(k))a.push(k)})});
  st.paid=st.paid||{};Object.keys(o.paid||{}).forEach(id=>{if(st.paid[id]===undefined)st.paid[id]=o.paid[id]});
  st.hi=Math.max(st.hi||0,o.hi||0);if(o.pushPaid)st.pushPaid=true;st.bonus=Math.max(st.bonus||0,o.bonus||0);
  if(o.qa){st.qa=st.qa||{};Object.keys(o.qa).forEach(id=>{const x=o.qa[id];if(!isObj(x)||!isObj(x.a))return;const m=st.qa[id]||(st.qa[id]={a:{},need:[],p:{}});m.a=m.a||{};Object.keys(x.a).forEach(i=>{if(m.a[i]===undefined)m.a[i]=x.a[i]});if(isObj(x.p)){m.p=m.p||{};Object.keys(x.p).forEach(i=>{if(m.p[i]===undefined)m.p[i]=x.p[i]})}})}
  if(!st.nick&&o.nick)st.nick=o.nick}
function readLS(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function flush(touch){try{mergeIn(st,readLS())}catch(e){}if(touch)st.t=Date.now();const j=JSON.stringify(st);try{localStorage.setItem(KEY,j)}catch(e){}return j}
const save=()=>{idbPut(flush(true))};
/* backup copy in IndexedDB: if the browser drops localStorage, progress and feathers come back from here */
function idb(){return new Promise((ok,no)=>{try{const r=indexedDB.open('caw',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
/* audit 2026-12-04: nothing is written to the backup until it has been read, and if local storage came up empty the backup wins
   (before, the new nickname saved at start-up looked "newer" and the backup was ignored, then overwritten) */
let idbT=0,idbReady=false,idbWant=null,idbPend=null;function idbPut(j){if(dead)return;if(!idbReady){idbWant=j;return}idbPend=j;clearTimeout(idbT);idbT=setTimeout(()=>{const x=idbPend;idbPend=null;if(x)idb().then(d=>{d.transaction('kv','readwrite').objectStore('kv').put(x,KEY)}).catch(()=>{})},300)}
function idbDone(){if(idbReady)return;idbReady=true;if(idbWant){const j=idbWant;idbWant=null;idbPut(j)}}
setTimeout(idbDone,4000);/* if IndexedDB never answers, keep saving as before */
idb().then(d=>{if(dead)return;const q=d.transaction('kv').objectStore('kv').get(KEY);q.onsuccess=()=>{if(dead)return;try{const v=q.result&&JSON.parse(q.result);if(sane(v)&&(!lsOk||(v.t||0)>(st.t||0))){st=Object.assign(fresh(),v);st.eq&&(st.eq.hand=null);idbWant=null;idbReady=true;save();render();if(window.closeWelcomeIfOpen)window.closeWelcomeIfOpen()}}catch(e){}idbDone()};q.onerror=idbDone}).catch(idbDone);
addEventListener('pagehide',()=>{flush(false)});
/* another tab saved: fold its progress in and refresh what is on screen (not while a story or quiz is open) */
function pullOther(){const before=JSON.stringify(st);try{mergeIn(st,readLS())}catch(e){}if(JSON.stringify(st)!==before){const nh=id=>{const e=$(id);return !!e&&!e.hidden};if(!nh('s-read')&&!nh('s-quiz'))render()}}
addEventListener('storage',e=>{if(e.key===KEY)pullOther()});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pullOther()});
const readList=(id)=>st.read[id]||(st.read[id]=[]);
const isRead=k=>(st.read[IS.id]||[]).includes(k);
const nNews=()=>(st.read[IS.id]||[]).filter(k=>k[0]==='n').length;
const isFull=I=>I.news.length>0&&I.news.every(s=>(st.read[I.id]||[]).includes(s.key));

const QUIZ_F=50; /* Narek 2026-12-03: +50 feathers for every Saturday quiz passed */
/* audit 2026-12-04: a quiz counts as passed whenever every question is answered and the score passes, whatever the last answer was.
   This also gives the +50 to kids who passed before the fix but ended on a wrong answer. */
function quizPassed(id){const I=ISSUES.find(x=>x.id===id),S=st.qa&&st.qa[id];if(!I||!S)return false;const Q=quizQs(I);
  return Q.length>0&&Q.every((q,i)=>S.a[i]!==undefined)&&Q.filter((q,i)=>S.a[i]===q.r).length>=Math.ceil(Q.length*0.6)}
function quizHeal(){let n=0;Object.keys(st.qa||{}).forEach(id=>{if(!st.quiz[id]&&quizPassed(id)){st.quiz[id]=true;n++}});return n}
function derive(){
  quizHeal();
  let issues=0,stories=0;const topics=new Set(),countries=new Set();
  ISSUES.forEach(I=>{const r=st.read[I.id]||[];if(isFull(I))issues++;stories+=r.length;
    r.forEach(k=>{const s=itemOf(I,k);if(!s)return;if(NEWS_TOPICS.includes(s.t))topics.add(s.t);if(s.country&&GEO[s.country])countries.add(s.country)})});
  const any=stories>0;
  const B=[
   {id:'first',n:'First Caw',r:'Read your very first story',v:any?1:0,m:1,f:5},
   {id:'nest',n:'Full Nest',r:'Read every news story in one issue',v:Math.min(issues,1),m:1,f:10},
   {id:'bookworm',n:'Bookworm Crow',r:'Read 10 whole issues, you bookworm!',v:Math.min(issues,10),m:10,f:30},
   {id:'raven',n:'Wise Old Raven',r:'Read 25 whole issues and become super wise',v:Math.min(issues,25),m:25,f:60},
   {id:'explorer',n:'Explorer',r:'Read stories from 8 different topics',v:Math.min(topics.size,EXPLORER_N),m:EXPLORER_N,f:15},
   {id:'globe',n:'Globetrotter',r:'Read stories from 10 countries around the world',v:Math.min(countries.size,10),m:10,f:20},
   {id:'hunter',n:'Story Hunter',r:'Hunt down 25 stories, reviews or fun pages',v:Math.min(stories,25),m:25,f:20},
   {id:'quiz',n:'Quiz Crow',r:'Pass a Saturday quiz',v:Object.keys(st.quiz).length?1:0,m:1,f:10}
  ];
  B.forEach(b=>{const x=I18.badge(b.id,b.n,b.r);b.n=x[0];b.r=x[1]});
  B.forEach(b=>b.on=b.v>=b.m);
  const got=B.filter(b=>b.on).length,missed=Object.keys(st.miss||{}).reduce((a,id)=>a+(st.miss[id]||[]).filter(k=>(st.read[id]||[]).includes(k)).length,0);
  const earnedNow=B.filter(b=>b.on).reduce((a,b)=>a+b.f,0)+5*(stories-missed)+QUIZ_F*Object.keys(st.quiz).length+st.bonus;
  let earned=earnedNow;if(earnedNow>(st.hi||0)){st.hi=earnedNow;save()}else earned=st.hi;
  const spent=st.own.reduce((a,id)=>a+(st.paid&&st.paid[id]!==undefined?st.paid[id]:(OLD_P[id]!==undefined?OLD_P[id]:((ITEMS.find(i=>i.id===id)||{}).p||0))),0);
  return {issues,stories,topics,countries,B,got,earned,spent,bal:earned-spent};
}

function bigCrow(){return `<img class="bigcrow" src="img/crow-big${IS&&IS.theme==='christmas'?'-santa':''}.webp" alt="">`}
function crow(size,o,sleep,nobg,flip){const eq=IS&&IS.theme==='christmas'&&!st.eq.hat&&!st.eq.costume?Object.assign({},st.eq,{hat:'santa'}):st.eq;return `<span class="crow" style="width:${size}px;height:${size}px">${crowSVG(eq,{sleep,flip,bg:size>=90&&!nobg})}</span>`}
/* hand-drawn digits (Recraft sprite img/ui/digits.webp) */
const HN=n=>`<span class="hn" aria-hidden="true">${String(n).replace(/\d/g,d=>`<i class="dg" style="--d:${d}"></i>`)}</span><span class="sr">${n}</span>`;
const FI='<img class="fi" src="img/ui/feather.webp" alt="" aria-hidden="true">';
const mins=s=>Math.max(1,Math.round((s.body||[]).join(' ').split(/\s+/).length/100));

/* Saturday quiz: 5 questions from this week's news (spread over the issue), pass with 3. */
function quizQs(I){
  I=I||IS;const N=I.news.filter(s=>s.quiz&&s.quiz.options);if(!N.length)return [];
  const n=Math.min(5,N.length),out=[];
  for(let k=0;k<n;k++){const s=N[Math.floor(k*N.length/n)];out.push({q:s.quiz.q,a:s.quiz.options,r:s.quiz.answer,s:I.news.indexOf(s)})}
  return out;
}
const quizOpen=()=>{const d=new Date(IS.date+'T00:00:00');return isNaN(d)||Date.now()>=d.getTime()||st.early};
const PASS=()=>Math.ceil(quizQs().length*0.6);

function renderFeed(D){
  const n=IS.news.length;
  const CW=IS.cow;$('mcrow').innerHTML=CW?`<span class="crow cwh"><img src="${esc(CW.src)}" alt="${esc(_t('cowH'))}"></span>`:`<span class="crow cwh"><img src="img/${IS.theme==='christmas'?'crow-head-santa':'crow-head'}.webp" alt=""></span>`;
  $('cow').innerHTML=CW?`<img src="${esc(CW.src)}" alt=""><div><small>${esc(_t('cowH'))}</small><b>${esc(_t('cowBy',CW.by||'',CW.age||''))}</b><button class="lnk" id="cowsend">${esc(_t('cowSend'))}</button> · <button class="lnk" id="cowhow">${esc(_t('cowHow'))}</button></div>`:`${crow(96,D,false,true)}<div><small>${esc(_t('cowH'))}</small><p class="cownone">${esc(_t('cowNone'))}</p><button class="lnk" id="cowsend">${esc(_t('cowSend'))}</button> · <button class="lnk" id="cowhow">${esc(_t('cowHow'))}</button></div>`;$('qcrow').innerHTML=crow(64,D);$('ecrow').innerHTML=crow(110,D,true);$('rcrow').innerHTML=`<img class="rlogo" src="img/${IS&&IS.theme==='christmas'?'crow-head-santa':'crow-head'}.webp" alt="">`+'The Caw';
  $('hcnt').textContent=nNews()+'/'+n;
  $('dl-no').textContent=issueLabel(IS);
  $('phone').classList.toggle('xmas',IS.theme==='christmas');
  if(IS.theme==='christmas'&&!$('garland').innerHTML){$('garland').outerHTML=PEN.garland(390,34)}
  $('dl-date').textContent=fmtDate(IS.date);
  $('dl-n').textContent=_t('storiesN',n);
  $('draft').hidden=IS.status!=='draft';$('enonly').hidden=!(I18.LANG!=='en'&&IS.lang==='en');
  $('newsh').textContent=_t('newsh',n);
  const xn=IS.reviews.length+IS.fun.length;
  $('hsub').textContent=_t('hsub',n,xn);
  let xi=0;
  const FP=IS.order.map((k,pos)=>{const s=item(k),c=T[s.t],i=+k.slice(1);
   if(k[0]==='n')return {n:1,lead:i===0,h:`<button class="card${isRead(s.key)?' read':''}${i===0?' lead':''}" data-k="${s.key}">
    <span class="thumb">${s.img?`<img src="${esc(s.img)}" alt="" loading="lazy">`:''}<span class="num" style="background:${c.bg};color:${c.fg}">${i+1}</span></span>
    <span class="body"><span class="row"><span class="chip" style="background:${c.bg};color:${c.fg}">${c.l}</span><span class="place">${esc(I18.country(s.country))}</span></span>
    <h3>${esc(s.headline)}</h3>
    <span class="meta">${esc(s.source&&s.source.name)} · ${mins(s)} ${_t('min')}${isRead(s.key)?'<span class="done">'+_t('readTag')+'</span>':''}</span></span></button>`};
   const kick=c.k||(k[0]==='r'?I18.kick(s.t,(c.l.charAt(0)+c.l.slice(1).toLowerCase())+' pick!'):_t('funKick'));
   const sub=s.t==='on_this_day'?(s.year?_t('inYear',s.year):''):s.t==='prank'&&s.year?[s.year,s.where].filter(Boolean).join(' · '):s.t==='recipe'?[s.time,s.serves?_t('serves',s.serves):''].filter(Boolean).join(' · '):s.t==='joke'?_t('jokesN',(s.jokes||[]).length):s.age?_t('age',s.age):'';
   return {n:0,h:`<button class="xcard${isRead(s.key)?' read':''}${xi++%2?' tl':' tr'}" data-k="${s.key}" style="--xb:${c.bg};--xf:${c.fg}">
    <span class="xk">${esc(kick)}</span>
    <span class="xrow"><span class="xb"><h3>${esc(String(s.headline).replace(/^(Movie|Book|App|Game|Album|Music) pick:\s*|^On this day:\s*/i,'').replace(/^./,c=>c.toUpperCase()))}</h3>${s.dek?`<span class="xd">${esc(s.dek)}</span>`:''}<span class="xm">${esc(sub)}${isRead(s.key)?' <b>'+_t('doneTag')+'</b>':''}</span></span>
    ${s.img?`<span class="xp"><img src="${esc(s.img)}" alt="" loading="lazy"></span>`:''}</span></button>`}});
  let fh='',grp='';const flush=()=>{if(grp){fh+=`<div class="ncols">${grp}</div>`;grp=''}};FP.forEach(p=>{if(p.n&&!p.lead)grp+=p.h;else{flush();fh+=p.h;if(p.lead)fh+='<img class="sitcrow" src="img/crow-sit.webp" alt="">'}});flush();$('feed').innerHTML=fh;

  $('comingw').hidden=!IS.coming.length;
  $('coming').innerHTML=IS.coming.map(e=>{const k=CK[e.kind]||CK.other,d=new Date(e.date+'T12:00:00'),d2=e.end?new Date(e.end+'T12:00:00'):null;
    const day=isNaN(d)?'':d.getDate()+(d2&&!isNaN(d2)&&d2.getDate()!==d.getDate()?'–'+d2.getDate():'');
    return `<div class="ev"><span class="evd" style="background:${k.bg};color:${k.fg}"><small>${isNaN(d)?'':I18.mon3(d.getMonth())}</small><b${day.length>3?' style="font-size:17px"':''}>${day}</b></span><span class="evb"><span class="row"><span class="chip" style="background:${k.bg};color:${k.fg}">${k.l}</span><span class="place">${esc(I18.country(e.country||''))}</span></span><h3>${esc(e.title)}</h3><p>${esc(e.text||'')}</p>${e.link&&e.link.url?`<a href="${esc(e.link.url)}" target="_blank" rel="noopener noreferrer">${esc(_t('moreOn',e.link.name||dom(e.link.url)))}</a>`:''}</span></div>`}).join('');
  const qs=quizQs(),open=quizOpen(),passed=st.quiz[IS.id];
  $('quizcard').classList.toggle('locked',!open);
  $('qprize').innerHTML=FI+'<b>+'+HN(QUIZ_F)+'</b>';$('qprize').classList.toggle('got',!!passed);$('qprize').setAttribute('aria-label',_t('quizPrize',QUIZ_F));
  $('qtext').textContent=passed?_t('quizPassed'):open?_t('quizOpenTxt',qs.length):_t('quizLocked');
  $('extraw').hidden=!IS.extra.length;
  if(IS.extra.length){$('extrah').textContent=_t('extraH');$('extrasub').textContent=passed?_t('extraGot'):_t('extraSub');
   $('extra').innerHTML=passed?IS.extra.map((s,i)=>{const c=T[s.t];return `<button class="xtra${isRead(s.key)?' read':''}" data-k="${s.key}">
    <span class="xtk"><span class="chip" style="background:${c.bg};color:${c.fg}">${c.l}</span> ${esc(_t('extraOf',i+1,IS.extra.length))}${isRead(s.key)?' <b>'+_t('doneTag')+'</b>':''}</span>
    <span class="xtr"><span class="xtb"><h3>${esc(s.headline)}</h3>${s.dek?`<span class="xd">${esc(s.dek)}</span>`:''}<span class="xm">${esc(s.source&&s.source.name||'')} · ${mins(s)} ${_t('min')}</span></span>${s.img?`<span class="xtp"><img src="${esc(s.img)}" alt="" loading="lazy"></span>`:''}</span></button>`}).join('')
   :`<button class="xtra locked" data-go="quiz"><span class="xtk">${esc(_t('extraH'))}</span><span class="xtb"><h3>${esc(_t('extraLocked'))}</h3></span></button>`}
  const full=isFull(IS);
  $('endh').textContent=full?_t('endFull'):_t('endNot');
  $('endp').textContent=(full?_t('endPFull',n):_t('endPNot',n))+' '+nextIssueLine();
  const others=ISSUES.filter(I=>I!==IS);
  $('pastw').hidden=!others.length;
  $('pastsub').textContent=_t('pastSub',ISSUES.length);
  const RD=I=>(st.read[I.id]||[]).filter(k=>k[0]==='n').length;
  const F={all:()=>true,go:I=>RD(I)>0&&RD(I)<I.news.length,new:I=>!opened(I)},cnt={};Object.keys(F).forEach(k=>cnt[k]=ISSUES.filter(F[k]).length);
  if(!F[pastF]||!cnt[pastF])pastF='all';
  $('pfil').innerHTML=[['all','pfAll'],['go','pfGo'],['new','pfNew']].filter(([k])=>k==='all'||cnt[k]).map(([k,t])=>`<button data-pf="${k}" aria-pressed="${pastF===k}">${esc(_t(t))} <b>${cnt[k]}</b></button>`).join('');
  let lastM='';const MF=new Intl.DateTimeFormat(I18.LANG==='sr'?'sr-Latn':I18.LANG,{month:'long',year:'numeric'});
  $('past').innerHTML=ISSUES.filter(F[pastF]).map((I,j)=>{const m=I.date.slice(0,7),mh=m!==lastM?`<span class="cmonth">${esc(MF.format(new Date(I.date+'T12:00:00')))}</span>`:'';lastM=m;return mh+cover(I,j)}).join('');
  {const now=$('past').querySelector('.now');if(now&&!$('past').dataset.sc){$('past').dataset.sc=1;requestAnimationFrame(()=>{$('past').scrollLeft=Math.max(0,now.offsetLeft-18)})}}
}

/* Search past issues (Narek 2026-12-04): runs on this device only, over every issue in the language you picked. Nothing is sent anywhere and queries are not saved. */
const sNorm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/đ/g,'d').normalize('NFD').replace(/[̀-ͯ]/g,'');
const sToks=s=>sNorm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
function sStem(w){if(I18.LANG==='en')return w.length>3&&w.endsWith('s')?w.slice(0,-1):w;return w.length>5?w.slice(0,-2):w}
let SIDX=null;
function sText(v,out){if(v==null)return;if(typeof v==='string'){if(!/^https?:/.test(v))out.push(v)}else if(Array.isArray(v))v.forEach(x=>sText(x,out));else if(typeof v==='object')Object.keys(v).forEach(k=>{if(!/^(key|t|img|kind|photo|source|link|quiz|crow_check|word_helper|order|lang|local|url)$/.test(k))sText(v[k],out)})}
function sBuild(){if(SIDX)return SIDX;SIDX=[];ISSUES.forEach(I=>{[['n',I.news],['r',I.reviews],['f',I.fun]].forEach(([p,arr])=>arr.forEach((s,i)=>{const parts=[];sText(s,parts);const wh=(s.word_helper||[]).map(w=>w&&w.word).filter(Boolean);
  const head=sToks([s.headline,s.dek,s.country,s.title,I18.country&&s.country?I18.country(s.country):''].join(' ')),body=sToks(parts.concat(wh).join(' '));
  SIDX.push({I,k:p+i,s,head,all:head.concat(body)})}))});return SIDX}
function sHit(list,q){const st=sStem(q);return list.some(w=>w.startsWith(st))}
function sSearch(qs){const toks=sToks(qs);if(!toks.length)return [];
  return sBuild().map(e=>{let sc=0;for(const q of toks){if(sHit(e.head,q))sc+=3;else if(sHit(e.all,q))sc+=1;else return null}return sc?{e,sc}:null}).filter(Boolean).sort((a,b)=>b.sc-a.sc||(a.e.I.id<b.e.I.id?1:a.e.I.id>b.e.I.id?-1:0)||a.e.k.localeCompare(b.e.k)).slice(0,40).map(x=>x.e)}
function sMark(text,toks){let h=esc(text);toks.forEach(q=>{const st=esc(sStem(q));if(!st||/[<>&;#]/.test(st))return;const re=new RegExp('(^|[^\\p{L}\\p{N}])('+st.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[\\p{L}\\p{N}]*)','iu');h=h.replace(re,(m,a,b)=>a+'<mark>'+b+'</mark>')});return h}
function renderSearch(){
  const q=$('srch').value,res=$('sres'),on=sToks(q).length>0;$('sclr').hidden=!q;
  $('pastlist').hidden=on;res.hidden=!on;if(!on){res.innerHTML='';return}
  const hits=sSearch(q),toks=sToks(q);
  res.innerHTML=!hits.length?`<p class="snone">${esc(_t('sNone'))}</p>`:`<p class="scount">${esc(_t('sCount',hits.length))}</p>`+hits.map(({I,k,s})=>{const c=T[s.t]||T.other||{l:'',bg:'#4E4B63',fg:'#fff'};
    const head=k[0]==='n'?s.headline:String(s.headline||'').replace(/^(Movie|Book|App|Game|Album|Music) pick:\s*|^On this day:\s*/i,'').replace(/^./,x=>x.toUpperCase());
    return `<button type="button" class="shit" data-sk="${I.id}|${k}"><span class="sth">${s.img?`<img src="${esc(s.img)}" alt="" loading="lazy">`:''}</span><span class="sbd"><span class="row"><span class="chip" style="background:${c.bg};color:${c.fg}">${esc(c.l)}</span></span><h3>${sMark(head,toks)}</h3><span class="sm">${esc(issueLabel(I))} · ${esc(fmtDate(I.date))}</span></span></button>`}).join('')}
function initSearch(){const i=$('srch');i.placeholder=_t('sPh');i.setAttribute('aria-label',_t('sLbl'));$('sclr').textContent=_t('sClear');
  i.addEventListener('input',renderSearch);
  $('sclr').addEventListener('click',()=>{i.value='';renderSearch();i.focus()});
  $('sres').addEventListener('click',e=>{const b=e.target.closest('[data-sk]');if(!b)return;const [id,k]=b.dataset.sk.split('|');
    IS=ISSUES.find(I=>I.id===id)||IS;st.opened=st.opened||[];if(!st.opened.includes(IS.id)){st.opened.push(IS.id);save()}render();fromQuiz=false;open(k)})}
let pastF='all';
const opened=I=>(st.read[I.id]||[]).length>0||I===IS||(st.opened||[]).includes(I.id);
function cover(I,j){const r=(st.read[I.id]||[]).filter(k=>k[0]==='n').length,n=I.news.length,top=I.news[0]||{},tag=I===IS?_t('pastNow'):I===CURRENT?_t('pastThis').replace(/ · $/,''):I.status==='draft'?_t('pastDraft').replace(/ · $/,''):'';
    return `<button class="cover${I===IS?' now':''}${r>=n&&n?' done':''}" data-issue="${I.id}" style="--tilt:${j%2?.8:-.8}deg"><span class="cmast">The Caw</span><span class="cline"><b>${esc(issueLabel(I))}</b><span>${esc(fmtDate(I.date))}</span></span>${top.img?`<span class="cimg"><img src="${esc(top.img)}" alt="" loading="lazy"></span>`:''}<span class="chead">${esc(top.headline||'')}</span><span class="cfoot">${tag?`<i>${esc(tag)}</i>`:''}<span class="cbar"><span style="width:${n?Math.round(100*r/n):0}%"></span></span><small>${r}/${n}</small></span>${!opened(I)?`<span class="cnew">${esc(_t('pfNewTag'))}</span>`:''}${r>=n&&n?`<span class="cstamp">${esc(_t('pastDone'))}</span>`:''}${I.theme==='christmas'?'<span class="ctree">🎄</span>':''}</button>`}
function renderBadges(D){
  $('bcrow').innerHTML=crow(150,D);
  $('bsub').textContent=_t('bsub',nNews(),IS.news.length);syncNick();
  $('wallet').innerHTML=FI+HN(D.bal)+'<span style="font-family:PT Serif,serif;font-size:14px;font-weight:700;color:var(--muted)">'+esc(_t('wallet',D.bal))+'</span>';
  const nb=D.B.filter(b=>!b.on).sort((a,b)=>(b.v/b.m)-(a.v/a.m)||a.m-b.m)[0];
  $('nextb').textContent=nb?_t('nextb',nb.n,nb.r,nb.v,nb.m,nb.f):'';
  $('bcount').textContent=_t('bcount',D.got);
  $('bgrid').innerHTML=D.B.map(b=>`<div class="badge${b.on?'':' off'}">
    <span class="ic bimg"><img src="img/ui/badge-${BN[b.id]}.webp" alt="" loading="lazy"></span>
    <b>${b.n}</b><span>${b.r}</span>
    <span class="got" style="color:var(--muted)">${_t('plusF',b.f)}</span>${b.on?`<span class="got">${_t('gotIt')}</span>`:(b.m>1?`<span class="pb"><i style="width:${b.v/b.m*100}%"></i></span><span>${_t('vOfM',b.v,b.m)}</span>`:'<span>'+_t('notYet')+'</span>')}</div>`).join('');
  const cs=[...D.countries];
  $('gsub').textContent=_t('gsub',cs.length);
  $('map').innerHTML=mapSVG(cs);
  $('clist').innerHTML=cs.map(c=>`<span>${esc(I18.country(c))}</span>`).join('');
}

function renderShop(D){
  $('purse').innerHTML=FI+HN(D.bal);
  $('slots').innerHTML=SLOTS.map(([k,n])=>`<button role="tab" aria-selected="${k===slot}" data-slot="${k}">${esc(I18.slot(k,n))}</button>`).join('');
  $('sgrid').innerHTML=ITEMS.filter(it=>it.slot===slot&&(!it.gone||st.own.includes(it.id))).map(it=>{const own=st.own.includes(it.id),worn=st.eq[it.slot]===it.id,poor=!own&&D.bal<it.p;
    return `<button class="item${pick===it.id?' sel':''}${own?' own':''}${poor?' poor':''}" data-item="${it.id}">${crowSVG(withItem(st.eq,it),{bg:true})}<b>${esc(I18.item(it.id,it.n))}</b><span>${worn?_t('wearing'):own?_t('yours'):FI+HN(it.p)}</span></button>`}).join('');
  const it=ITEMS.find(x=>x.id===pick);
  $('bigcrow').innerHTML=crowSVG(it?withItem(st.eq,it):st.eq,{bg:true});
  const b=$('buy');b.disabled=false;
  if(!it){$('pickn').textContent=_t('yourCrow');$('picks').textContent=_t('tapAny');b.textContent=_t('pickFun');b.disabled=true;return}
  const own=st.own.includes(it.id),worn=st.eq[it.slot]===it.id,base=it.id==='quill'||it.id==='classic';
  $('pickn').textContent=I18.item(it.id,it.n);
  if(own){$('picks').textContent=worn?_t('wearingNow'):_t('already');b.textContent=worn?(base?_t('wearingIt'):_t('takeOff')):_t('wearIt');b.disabled=worn&&base;b.dataset.act=worn?'off':'wear'}
  else if(D.bal>=it.p){$('picks').textContent=_t('costsHave',it.p,D.bal);b.textContent=_t('buyFor',it.p);b.dataset.act='buy'}
  else{$('picks').textContent=_t('costsEarn',it.p);b.textContent=_t('needMore',it.p-D.bal);b.disabled=true}
}

/* quiz answers live in saved state, so leaving and coming back can't reset a wrong answer */
function QS(){st.qa=st.qa||{};return st.qa[IS.id]||(st.qa[IS.id]={a:{},need:[],p:{}})}
function quizYellow(q){
  fromQuiz=true;open('n'+q.s);
  const ps=[...$('rbody').querySelectorAll('.txt p')],ans=String(q.a[q.r]).toLowerCase(),wd=ans.split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>3);
  let best=ps[0],sc=-1;ps.forEach(p=>{const t=p.textContent.toLowerCase();const v=(t.includes(ans)?100:0)+wd.filter(w=>t.includes(w)).length;if(v>sc){sc=v;best=p}});
  requestAnimationFrame(()=>toYellow(best,'quiz'));
}
const mix=n=>{const a=[...Array(n).keys()];for(let k=n-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[a[k],a[r]]=[a[r],a[k]]}return a};
function renderQuiz(){
  const Q=quizQs(),need=PASS();
  if(!quizOpen()){
    $('qbody').innerHTML=`<div class="qres">${crow(90,derive())}<h2 class="serif">${_t('quizClosedH')}</h2><p style="margin:0">${esc(_t('quizClosedP',fmtDate(IS.date),Q.length))}</p><button class="btn" id="qearly">${_t('peek')}</button></div>`;return}
  const S=QS(),qa=S.a;let nw=false;
  Q.forEach((q,i)=>{if(!S.p[i]||S.p[i].length!==q.a.length){S.p[i]=mix(q.a.length);nw=true}});if(nw)save();
  const n=Object.keys(qa).length,ok=Q.filter((q,i)=>qa[i]===q.r).length,left=S.need.length;
  $('qbody').innerHTML=`<p class="sub" style="margin:0">${esc(_t('quizIntro',Q.length,need))}</p>`+
   Q.map((q,i)=>{const an=qa[i]!==undefined,k='n'+q.s,must=S.need.includes(k);
    return `<div class="q"><p>${i+1}. ${esc(q.q)}</p>${S.p[i].map(j=>`<button class="${an&&j===qa[i]?(j===q.r?'ok':'no'):''}" data-qa="${i}:${j}"${an?' disabled':''}>${esc(q.a[j])}</button>`).join('')}${an?(qa[i]===q.r?'<small>'+_t('right')+'</small>':`<small>${_t('notQuite',q.s+1)}</small><button class="btn${must?' y':''} qread" data-qy="${i}">${must?_t('readStory',q.s+1):_t('storyReadAgain',q.s+1)}</button>`):''}</div>`}).join('')+
   (n===Q.length?`<div class="qres">${crow(80,derive())}<h2 class="serif">${_t('score',ok,Q.length)}</h2><p style="margin:0">${ok>=need?_t('passed')+' '+_t('quizPrizeGot',QUIZ_F)+(IS.extra.length?' '+_t('extraUnlocked'):''):left?_t('soClose'):_t('niceReading')}</p>`+
     (ok>=need?'<button class="btn" id="qagain">'+_t('playAgain')+'</button>':`<button class="btn" id="qretry"${left?' disabled':''}>${left?_t('readMoreFirst',left):_t('tryTricky')}</button>`)+'</div>':'');
}

let toastT;
const haptic=k=>{try{window.CawNative&&window.CawNative.haptic(k)}catch(e){}};
function toast(msg,D){haptic('ok');const t=$('toast');t.innerHTML=crow(40,D||derive())+'<span>'+esc(msg)+'</span>';t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600)}

function render(){
  const D=derive();
  const nb=D.B.filter(b=>b.on&&!st.seen.includes(b.id));
  nb.forEach(b=>st.seen.push(b.id));
  st.seen=st.seen.filter(id=>D.B.find(b=>b.id===id&&b.on));
  if(nb.length)toast(_t('newBadge',nb.map(b=>b.n).join(', '),nb.reduce((a,b)=>a+b.f,0)),D);
  save();renderFeed(D);renderBadges(D);renderShop(D);
}

/* Support and collaboration: both open only after a small grown-up check. Set DONATE_URL when the donation page exists. */
const DONATE_URL='';
let aboutGo=null;
function aboutGate(go){const A=I18.about();aboutGo=go;if(go==='push'){aboutDo(go);return}
  holdGate($('agate-'+go),{head:'',okLabel:A.aOk,onOk:()=>aboutDo(go)})}
function aboutDo(go){const A=I18.about();
  if(go==='don'){if(DONATE_URL)window.open(DONATE_URL,'_blank','noopener');else $('agate-don').innerHTML=`<p class="gnote">${esc(A.donSoon).replace('hello@thecaw.app','<a href="mailto:hello@thecaw.app?subject='+encodeURIComponent('Supporting The Caw')+'">hello@thecaw.app</a>')}</p>`}
  else if(go==='push'){pushOn()}
  else location.href='mailto:hello@thecaw.app?subject='+encodeURIComponent('Collaboration with The Caw')}
const ABOUT_PAPERS={en:['“Snip-Snap-Snurre” children’s newspaper, 1995, No. 12','“Golovolomok” children’s magazine, 2001, No. 1','“Golovolomok” children’s magazine, 2001, No. 5','Close'],
 ru:['Детская газета «Снип-Снап-Снурре», 1995, № 12','Детский журнал «Головоломок», 2001, № 1','Детский журнал «Головоломок», 2001, № 5','Закрыть'],
 sr:['Dečje novine „Snip-Snap-Snurre“, 1995, br. 12','Dečji časopis „Golovolomok“, 2001, br. 1','Dečji časopis „Golovolomok“, 2001, br. 5','Zatvori']};
const ABOUT_OLD={en:'From the family album',ru:'Из семейного альбома',sr:'Iz porodičnog albuma'};
const ABOUT_FAM={en:'The family behind The Caw',ru:'Семья, которая делает The Caw',sr:'Porodica koja pravi The Caw'};
const ABOUT_IMGS=['about/snip.jpg','about/gol1.jpg','about/gol5.jpg'];
function aboutGal(){const c=ABOUT_PAPERS[I18.LANG]||ABOUT_PAPERS.en,f=ABOUT_FAM[I18.LANG]||ABOUT_FAM.en,o=ABOUT_OLD[I18.LANG]||ABOUT_OLD.en;return `<figure class="afam"><img src="about/family.jpg" alt="${esc(f)}" loading="lazy" decoding="async"><figcaption>${esc(f)}</figcaption></figure><figure class="afam aold"><img src="about/family-old.jpg" alt="${esc(o)}" loading="lazy" decoding="async"><figcaption>${esc(o)}</figcaption></figure><div class="agal">`+ABOUT_IMGS.map((u,i)=>`<figure><button type="button" data-apaper="${i}" aria-label="${esc(c[i])}"><img src="${u}" alt="${esc(c[i])}" loading="lazy" decoding="async"></button><figcaption>${esc(c[i])}</figcaption></figure>`).join('')+`</div>`}
function aboutZoom(i){const c=ABOUT_PAPERS[I18.LANG]||ABOUT_PAPERS.en,d=document.createElement('div');d.className='albox';d.setAttribute('role','dialog');d.innerHTML=`<img src="${ABOUT_IMGS[i]}" alt="${esc(c[i])}"><p>${esc(c[i])}</p><button type="button">${esc(c[3])}</button>`;d.onclick=()=>d.remove();document.body.appendChild(d)}
const ICO_COIN='<svg viewBox="0 0 56 48" aria-hidden="true"><path d="M10 33v6c0 3.9 8 7 18 7s18-3.1 18-7v-6" fill="#D9A21B" stroke="#14132B" stroke-width="2" stroke-linejoin="round"/><ellipse cx="28" cy="33" rx="18" ry="7" fill="#F2C230" stroke="#14132B" stroke-width="2"/><path d="M10 24v6c0 3.9 8 7 18 7s18-3.1 18-7v-6" fill="#D9A21B" stroke="#14132B" stroke-width="2" stroke-linejoin="round"/><ellipse cx="28" cy="24" rx="18" ry="7" fill="#F2C230" stroke="#14132B" stroke-width="2"/><path d="M10 15v6c0 3.9 8 7 18 7s18-3.1 18-7v-6" fill="#D9A21B" stroke="#14132B" stroke-width="2" stroke-linejoin="round"/><ellipse cx="28" cy="15" rx="18" ry="7" fill="#FFD95A" stroke="#14132B" stroke-width="2"/><ellipse cx="28" cy="15" rx="10" ry="3.6" fill="none" stroke="#B9830F" stroke-width="1.8"/></svg>';
const ICO_MAIL='<svg viewBox="0 0 56 48" aria-hidden="true"><rect x="6" y="10" width="44" height="31" rx="6" fill="#FFF4DC" stroke="#14132B" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 37.5l15-12M47.5 37.5l-15-12" fill="none" stroke="#B9830F" stroke-width="1.8" stroke-linecap="round"/><path d="M8.6 13.4c-.4-1.2.4-2.4 1.7-2.4h35.4c1.3 0 2.1 1.2 1.7 2.4-.3.8-.9 1.5-1.7 2L31.4 25.2a6.4 6.4 0 0 1-6.8 0L10.3 15.4c-.8-.5-1.4-1.2-1.7-2z" fill="#F2C230" stroke="#14132B" stroke-width="2" stroke-linejoin="round"/><circle cx="28" cy="27.5" r="4.4" fill="#C8102E" stroke="#14132B" stroke-width="1.8"/><path d="M26.2 27.2a1.8 1.8 0 0 1 1.8-1.4" fill="none" stroke="#FF8A9A" stroke-width="1.2" stroke-linecap="round"/></svg>';
const icoBell=()=>'<img src="img/ui/bell.webp" alt="" style="width:100%;height:100%;object-fit:contain">';
const ahd=(h,ico,cls)=>`<div class="ahead"><h2>${esc(h)}</h2><span class="aico ${cls||''}" aria-hidden="true">${ico}</span></div>`;
function renderAbout(){const A=I18.about(),mail='<a href="mailto:hello@thecaw.app">hello@thecaw.app</a>',pv=`<a href="privacy.html">${esc(A.privacy)}</a>`;
  $('about').innerHTML=`<div class="ahd">${crow(52,derive(),false,true)}<div><h1>The Caw</h1><p class="asub">${esc(A.sub)}</p></div></div><div class="ab">`+`<section><h2>${esc(A.blocks[0][0])}</h2>${A.blocks.map(([h,p])=>`<p>${esc(p).replace('{mail}',mail).replace('{privacy}',pv)}</p>`).join('')}</section></div>`+
  `<section class="awho"><h2>${A.whoH}</h2><p>${A.whoP}</p>${aboutGal()}</section><section class="asup">${ahd(A.supH,ICO_COIN)}<p>${esc(A.supP)}</p><button class="btn y" data-agate="don">${esc(A.supBtn)}</button><div id="agate-don"></div></section>`+
  (PUSH_URL?`<section id="pushsec" class="psec">${ahd(A.pushH,icoBell(),bellXmas()?'xm':'')}<p>${esc(A.pushP)}</p><p id="pushst" class="meta2"></p><button class="btn y" id="pushbtn" data-agate="push">${esc(A.pushOn)}</button><div id="agate-push"></div></section>`:'')+
  `<section>${ahd(A.colH,ICO_MAIL)}<p>${esc(A.colP)}</p><button class="btn" data-agate="col">${esc(A.colBtn)}</button><div id="agate-col"></div></section><p id="cawver" class="meta2" style="text-align:center;font-size:11px;opacity:.7;margin:18px 0 6px">${esc(cawVerLabel())}</p>`;if(typeof CAW_VER!=='undefined')setTimeout(cawVerShow,0)}
$('about').addEventListener('click',e=>{const A=I18.about();const ap=e.target.closest('[data-apaper]');if(ap){aboutZoom(+ap.dataset.apaper);return}const g=e.target.closest('[data-agate]');if(g){aboutGate(g.dataset.agate);return}
});
/* Narek 2026-12-04: tell readers when the next issue comes. Release weekday lives here. */
const RELEASE_DOW=6;
function nextIssueLine(){const n=new Date();n.setHours(12,0,0,0);const d=(RELEASE_DOW-n.getDay()+7)%7||7;/* on release day the new issue is already out, so count to next week */const x=new Date(n.getTime()+d*864e5);
  const iso=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');return _t('nextIssue',iso,d)}
/* Push (Narek 2026-12-04): a grown-up turns it on behind the hold-the-button check. We send the push service's address to our tiny server and nothing else. */
const PUSH_URL='https://thecaw-push.thecaw.workers.dev';/* set to the Cloudflare Worker URL once it is deployed; the section stays hidden until then */
const VAPID_PUBLIC='BODgQAOMY26uKE_I0_C5D07oxFeK61DRx8XVZwh4iQx6JTe70qyD1qFXPpI9qW5ZAoRVj0y7vuWNeWk8BMRBnrA';
const b64uBytes=s=>{const b=atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4));return Uint8Array.from(b,c=>c.charCodeAt(0))};
async function pushReg(){if(!('serviceWorker' in navigator)||!('PushManager' in window))return null;return navigator.serviceWorker.ready}
async function pushState(){const A=I18.about();const el=$('pushst'),b=$('pushbtn');if(!el||!b)return;
  try{const r=window.CawNative?null:await pushReg();const sub=window.CawNative?await CawNative.weeklyOn():(r&&await r.pushManager.getSubscription());
    if(sub){el.textContent=A.pushIsOn;b.textContent=A.pushOff;b.className='btn';b.removeAttribute('data-agate');b.onclick=pushOff}
    else{el.textContent='';b.textContent=A.pushOn;b.className='btn y';b.setAttribute('data-agate','push');b.onclick=null}}catch(e){}}
async function pushOn(){const A=I18.about(),box=$('agate-push');const say=t=>{if(box)box.innerHTML=`<p class="gnote">${esc(t)}</p>`};
  if(window.CawNative){/* inside the store app: a reminder made on the device itself, no server */
    if(!(await CawNative.weeklyEnable())){say(A.pushDenied);return}
    if(!st.pushPaid){st.pushPaid=true;st.bonus=(st.bonus||0)+5;save();render();toast(A.pushBonusT||A.pushDone)}else toast(A.pushDone);pushState();bellRefresh();return}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!('PushManager' in window)||!('Notification' in window)){say(ios&&!standalone?A.pushHome:A.pushNo);return}
  try{const p=await Notification.requestPermission();if(p!=='granted'){say(A.pushDenied);return}
    const r=await pushReg();let sub=await r.pushManager.getSubscription();
    if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uBytes(VAPID_PUBLIC)});
    /* audit 2026-12-04: remember the wish first; if the server can't be reached now, the app retries the registration the next time it opens */
    try{localStorage.setItem('caw-push-want','1');localStorage.removeItem('caw-push-unsub')}catch(e){}
    const res=await fetch(PUSH_URL+'/sub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subscription:sub.toJSON()})});
    if(!res.ok)throw 0;if(!st.pushPaid){st.pushPaid=true;st.bonus=(st.bonus||0)+5;save();render();toast(A.pushBonusT||A.pushDone)}else toast(A.pushDone);pushState();bellRefresh()}catch(e){say(A.pushErr)}}
/* tells the server to forget an address; true when the server answered ok. If it can't be reached the address is kept on this device (caw-push-unsub) and the call is repeated at the next start. */
async function pushUnsubSend(ep){try{const r=await fetch(PUSH_URL+'/unsub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:ep})});return r.ok}catch(e){return false}}
async function pushRetryUnsub(){try{const ep=localStorage.getItem('caw-push-unsub');if(!ep||!PUSH_URL)return;if(await pushUnsubSend(ep))localStorage.removeItem('caw-push-unsub')}catch(e){}}
async function pushOff(){const A=I18.about();if(window.CawNative){await CawNative.weeklyDisable();toast(A.pushOffDone);pushState();bellRefresh();return}try{const r=await pushReg();const sub=r&&await r.pushManager.getSubscription();
  try{localStorage.removeItem('caw-push-want')}catch(e){}if(sub){const ep=sub.endpoint;const ok=await pushUnsubSend(ep);if(!ok){try{localStorage.setItem('caw-push-unsub',ep)}catch(e){}}await sub.unsubscribe()}
  toast(A.pushOffDone)}catch(e){}pushState();bellRefresh()}
/* If notifications were on but the browser lost the subscription (iOS can drop it), quietly make a new one while permission is still granted; also re-announce an existing one to our server. */
async function pushRestore(){try{if(window.CawNative||!PUSH_URL||localStorage.getItem('caw-push-want')!=='1'||!('Notification' in window)||Notification.permission!=='granted')return;
  const r=await pushReg();if(!r)return;let sub=await r.pushManager.getSubscription();
  if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uBytes(VAPID_PUBLIC)});
  await fetch(PUSH_URL+'/sub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subscription:sub.toJSON()})});bellRefresh()}catch(e){}}
pushRestore();pushRetryUnsub();
/* Bell in the masthead (Narek 2026-12-04): Christmas bell until January 7th, then the plain one. It takes grown-ups to the Notifications card in About, where the hold check stays. */
function bellXmas(){const n=new Date(),m=n.getMonth()+1,d=n.getDate();return m===12||(m===1&&d<=7)}
function bellRefresh(){const b=$('bell');if(!b)return;b.hidden=!PUSH_URL;b.classList.toggle('xm',bellXmas());b.setAttribute('aria-label',I18.about().pushH);
  pushReg().then(r=>r&&r.pushManager.getSubscription()).then(s=>b.classList.toggle('on',!!s)).catch(()=>{})}
/* About fills in after it opens and its photos load lazily, so one scroll stops short. Keep aiming at the card until the page settles, and give up as soon as the reader touches it. */
function bellScroll(){const sc=$('s-about');let stop=false,n=0;const end=()=>{stop=true;['wheel','touchstart','keydown'].forEach(t=>sc.removeEventListener(t,end))};['wheel','touchstart','keydown'].forEach(t=>sc.addEventListener(t,end,{passive:true}));
  const aim=()=>{if(stop)return;const sec=$('pushsec');if(sec){const y=sc.scrollTop+sec.getBoundingClientRect().top-sc.getBoundingClientRect().top-24;if(Math.abs(sc.scrollTop-y)>2)sc.scrollTo({top:Math.max(0,y)})}if(++n<14)setTimeout(aim,150);else end()};aim()}
{const b=$('bell');if(b)b.addEventListener('click',e=>{e.stopPropagation();b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring');show('about');
  const sec=$('pushsec');if(sec){sec.classList.remove('flash');void sec.offsetWidth;sec.classList.add('flash')}bellScroll();if($('pushbtn')&&$('pushbtn').getAttribute('data-agate')==='push')aboutGate('push')});bellRefresh()}
/* the service worker reads the language from here to word the notification; opening the app clears the icon badge */
try{caches.open('caw-prefs').then(c=>c.put('./__lang',new Response(I18.LANG))).catch(()=>{})}catch(e){}
try{if(navigator.clearAppBadge)navigator.clearAppBadge().catch(()=>{})}catch(e){}
let sub='crow';
function setSub(v){sub=v;const sh=v==='shop';$('badgebox').hidden=sh;$('shopbox').hidden=!sh;$('purse').hidden=!sh;document.querySelectorAll('#bseg [data-sub]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.sub===v)));$('s-badges').classList.remove('shopmini');if(sh){pick=null;renderShop(derive())}}
function show(id){
  if(id==='shop'){id='badges';setSub('shop')}else if(id==='badges')setSub('crow');
  /* story/quiz get a history entry, so the phone's own back gesture returns to the feed */
  const was=!$('s-read').hidden||!$('s-quiz').hidden;if((id==='read'||id==='quiz')&&!was){try{if(!(history.state&&history.state.caw))history.pushState({caw:1},'')}catch(e){}}
  ['today','read','quiz','badges','radio','about'].forEach(k=>{const e=$('s-'+k);if(e)e.hidden=k!==id});
  $('phone').classList.toggle('full',id==='read'||id==='quiz');
  if(id==='quiz')renderQuiz();if(id==='about'){renderAbout();pushState()}if(id==='radio'&&window.CawRadio)CawRadio.render($('radio'),I18.LANG);
  if(id!=='read'&&id!=='quiz'){tab=id;['today','badges','radio','about'].forEach(k=>{const t=$('t-'+k);if(!t)return;if(k===id)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')})}
  $('s-'+id).scrollTop=0;
  saveView();
}
/* remember where the reader is, so if the phone unloads the page we reopen the same story at the same spot */
const VKEY='caw-view';let svT=0;
function saveView(){try{const r=!$('s-read').hidden;localStorage.setItem(VKEY,JSON.stringify({v:r?'read':tab,k:r?cur:null,is:IS&&IS.id,tab,y:r?$('s-read').scrollTop:0,t:Date.now()}))}catch(e){}}
$('s-badges').addEventListener('scroll',()=>{$('s-badges').classList.toggle('shopmini',sub==='shop'&&$('s-badges').scrollTop>60)},{passive:true});
$('s-read').addEventListener('scroll',()=>{clearTimeout(svT);svT=setTimeout(saveView,300)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveView()});addEventListener('pagehide',saveView);

function photoBlock(s){
  const p=s.photo||{};if(!s.img)return '';
  if(p.kind==='product_art'){const cr=_t('image')+[p.author,p.license].filter(Boolean).map(x=>String(x).replace(/\.$/,'')).join('. ')+'.';
    return `<figure class="hero"><img src="${esc(s.img)}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)} ${esc(cr)}${p.page?` <a href="${esc(p.page)}" target="_blank" rel="noopener noreferrer">${_t('officialPage')}</a>`:''}</figcaption></figure>`}
  const credit=[p.author&&p.author!=='Unknown'?_t('photo')+p.author:'',p.license].filter(Boolean).join(', ');
  return `<figure class="hero"><img src="${esc(s.img)}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)} ${p.page?`<a href="${esc(p.page)}" target="_blank" rel="noopener noreferrer">${esc(credit)}</a>`:esc(credit)}</figcaption></figure>`;
}
let WORDS=[];
function hideTip(){const t=$('tip');if(t)t.hidden=true;document.querySelectorAll('.wh[aria-expanded="true"]').forEach(b=>b.setAttribute('aria-expanded','false'))}
function open(k){
  cur=k;yl=null;clearInterval(ylT);const s=item(k),c=T[s.t],src=s.source||{},isN=k[0]==='n'||k[0]==='x',i=+k.slice(1);
  const words=(s.word_helper||[]).filter(w=>w&&w.word),used=new Set();
  const mark=t=>{let h=esc(t);words.forEach((w,j)=>{if(used.has(j))return;
    const re=I18.wordRe(esc(w.word),x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    if(re.test(h)){used.add(j);h=h.replace(re,(m,a,b)=>a+`<button class="wh" data-wh="${j}" aria-expanded="false">${b}</button>`)}});return h};
  const bodyHTML=(s.body||[]).map(t=>`<p>${mark(t)}</p>`).join('');
  const rest=words.filter((w,j)=>!used.has(j));
  const wh=rest.map(w=>`<p><b>${esc(w.word)}</b>: ${esc(w.meaning)}</p>`).join('');
  WORDS=words;
  $('rbody').classList.toggle('funr',k[0]!=='n'&&k[0]!=='x');
  if(k[0]==='f'){$('rbody').innerHTML=photoBlock(s)+funBody(s,c,mark,words,used)+videoBlock(s);show('read');reached=false;$('sheet').hidden=true;requestAnimationFrame(()=>{if(atEnd())reached=true;nextState()});return}
  $('rbody').innerHTML=photoBlock(s)+`<div class="row"><span class="chip" style="background:${c.bg};color:${c.fg}">${c.l}</span><span class="place">${esc(I18.country(s.country))} · ${k[0]==='x'?_t('extraOf',i+1,IS.extra.length):isN?_t('storyOf',i+1,IS.news.length):_t('review')}</span></div>
   <h1 class="serif">${esc(s.headline)}</h1>
   ${s.dek?`<p class="by" style="font-size:16px;color:var(--ink);font-weight:600">${esc(s.dek)}</p>`:''}
   ${!isN&&(s.age||s.verdict)?`<p class="meta2">${s.age?esc(_t('age',s.age)):''}${s.age&&s.verdict?' · ':''}${esc(s.verdict||'')}</p>`:''}
   ${src.name?`<p class="by">${_t('retold',esc(src.name))}</p>`:''}
   ${words.length&&used.size?'<p class="whint">'+_t('stuck')+'</p>':''}<div class="txt">${bodyHTML}</div><div class="tip" id="tip" hidden role="tooltip"></div>
   ${wh?`<div class="word whelp"><small>${_t('wordHelper')}</small>${wh}</div>`:''}${videoBlock(s)}
   ${src.url?`<div class="orig"><small>${_t('whereFound')}</small><span class="t">${esc(src.title||src.name)}</span><span class="place">${esc(src.name)}</span>
   <a class="open" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${_t('seeOriginal')} <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14132B" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>
   <span class="place">${esc(_t('opensOn',dom(src.url)))}</span></div>`:''}`;
  show('read');
  reached=false;$('sheet').hidden=true;requestAnimationFrame(()=>{if(atEnd())reached=true;nextState()});
}
/* Narek 2026-12-03: stories about creators get a video from the creator's official channel. Nothing loads from YouTube until the reader taps play;
   youtube-nocookie.com, related videos off, and when the video ends we swap the player for our own card so YouTube's end screen never shows. */
const YTID=/^[A-Za-z0-9_-]{11}$/;
function videoBlock(s){const v=s.video;if(!v||!YTID.test(v.youtube_id||''))return '';
  return `<div class="vid" data-yt="${v.youtube_id}" data-start="${+v.start||0}"><small>${_t('vidH')}</small><span class="t">${esc(v['title_'+I18.LANG]||v.title||'')}</span>
  <button class="vplay" type="button"><svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#E8344F" stroke="#14132B" stroke-width="2.4"/><path d="M18 14.5 L30.5 22 L18 29.5 Z" fill="#fff" stroke="#14132B" stroke-width="2" stroke-linejoin="round"/></svg><span>${_t('vidPlay')}</span></button>
  <span class="place">${esc(_t('vidFrom',v.channel||'YouTube'))}</span></div>`}
function vidStart(box){const id=box.dataset.yt;if(!YTID.test(id))return;const st=+box.dataset.start||0;
  const u=`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&autoplay=1&iv_load_policy=3&enablejsapi=1${st?'&start='+st:''}${/^https?:/.test(location.origin)?'&origin='+encodeURIComponent(location.origin):''}`;
  const w=document.createElement('div');w.className='vframe';const f=document.createElement('iframe');f.src=u;f.title=box.querySelector('.t').textContent||'Video';
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  f.addEventListener('load',()=>{try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}});
  w.appendChild(f);const b=box.querySelector('.vplay');b.replaceWith(w);box._f=f}
function vidEnded(box){const w=box.querySelector('.vframe');if(!w)return;const b=document.createElement('button');b.className='vplay';b.type='button';
  b.innerHTML=`<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#FFC400" stroke="#14132B" stroke-width="2.4"/><path d="M14 22a8 8 0 1 0 2.4-5.7M14 13v5h5" fill="none" stroke="#14132B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${_t('vidAgain')}</span>`;w.replaceWith(b)}
window.addEventListener('message',e=>{if(!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin))return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}
  const st=d&&(d.event==='onStateChange'?d.info:d.event==='infoDelivery'&&d.info&&d.info.playerState);if(st!==0)return;
  document.querySelectorAll('.vid').forEach(b=>{if(b._f&&b._f.contentWindow===e.source)vidEnded(b)})});
document.addEventListener('click',e=>{const b=e.target.closest('.vid .vplay');if(b)vidStart(b.closest('.vid'))});
function funBody(s,c,mark,words,used){
  const L=a=>(a||[]).filter(Boolean);
  let h=`<div class="row"><span class="chip" style="background:${c.bg};color:${c.fg}">${c.l}</span>${s.age?`<span class="place">${esc(_t('age',s.age))}</span>`:''}</div>
   <p class="xk2" style="color:${c.bg==='var(--gold)'||c.bg==='var(--k-lime)'?'var(--ink)':c.bg}">${esc(c.k||'')}</p><h1 class="serif">${esc(String(s.headline).replace(/^On this day:\s*/i,'').replace(/^./,c=>c.toUpperCase()))}</h1>${s.dek?`<p class="by" style="font-size:16px;color:var(--ink);font-weight:600">${esc(s.dek)}</p>`:''}`;
  if(s.t==='recipe'){
    h+=`<div class="facts">${s.time?`<span>⏱ ${esc(s.time)}</span>`:''}${s.serves?`<span>🍽 ${esc(_t('servesF',s.serves))}</span>`:''}</div>`;
    if(s.grown_up)h+=`<div class="gu"><b>${_t('grabGrownup')}</b><span>${esc(s.grown_up===true?_t('askGrownup'):s.grown_up)}</span></div>`;
    if(L(s.allergens).length)h+=`<p class="meta2">${_t('contains')}${L(s.allergens).map(esc).join(', ')}</p>`;
    h+=`<h2 class="fh">${_t('youNeed')}</h2><ul class="ing">${L(s.ingredients).map((x,j)=>`<li><button class="tick" aria-pressed="false">${esc(x)}</button></li>`).join('')}</ul>
     <h2 class="fh">${_t('letsCook')}</h2><ol class="steps">${L(s.steps).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
    if(L(s.body).length)h+=`<div class="txt">${L(s.body).map(t=>`<p>${esc(t)}</p>`).join('')}</div>`;
  }else if(s.t==='joke'){
    h+=`<div class="jokes">${L(s.jokes).map(j=>`<div class="joke"><p>${esc(j.q)}</p><button class="btn y reveal">${_t('tellMe')}</button><p class="ans" hidden>${esc(j.a)}</p></div>`).join('')}</div>`;
    if(L(s.body).length)h+=`<div class="txt">${L(s.body).map(t=>`<p>${esc(t)}</p>`).join('')}</div>`;
  }else if(s.t==='prank'&&(s.rule||L(s.you_need).length)){
    if(s.rule)h+=`<div class="gu"><b>${_t('goldenRule')}</b><span>${esc(s.rule)}</span></div>`;
    if(L(s.you_need).length)h+=`<h2 class="fh">${_t('youNeed')}</h2><ul class="ing">${L(s.you_need).map(x=>`<li><button class="tick" aria-pressed="false">${esc(x)}</button></li>`).join('')}</ul>`;
    h+=`<h2 class="fh">${_t('howTo')}</h2><div class="txt">${L(s.body).map(t=>`<p>${esc(t)}</p>`).join('')}</div>`;
  }else{
    if(s.t==='prank'&&(s.year||s.where))h+=`<div class="facts">${s.year?`<span>📅 ${esc(s.year)}</span>`:''}${s.where?`<span>📍 ${esc(s.where)}</span>`:''}</div>`;
    if(s.t==='on_this_day'&&(s.year||s.date))h+=`<div class="facts"><span>📅 ${esc([s.date&&/^\d{4}-\d\d-\d\d$/.test(s.date)?fmtDate(s.date):s.date,s.year&&!(String(s.date||'').includes(s.year))?s.year:''].filter(Boolean).join(', '))}</span></div>`;
    const bh=L(s.body).map(t=>`<p>${mark(t)}</p>`).join('');
    h+=`${words.length&&used.size?'<p class="whint">'+_t('stuck')+'</p>':''}<div class="txt">${bh}</div><div class="tip" id="tip" hidden role="tooltip"></div>`;
    const rest=words.filter((w,j)=>!used.has(j));if(rest.length)h+=`<div class="word whelp"><small>${_t('wordHelper')}</small>${rest.map(w=>`<p><b>${esc(w.word)}</b>: ${esc(w.meaning)}</p>`).join('')}</div>`;
  }
  const src=s.source||{};
  h+=s.origin?`<p class="by"><b>${_t('whereFrom')}</b> ${esc(s.origin)}</p>`:`<p class="by">${_t('writtenBy')}</p>`;
  if(src.url)h+=`<p class="place">${esc(_t('fromSrc',src.name||dom(src.url)))}<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${_t('seeOrig2')}</a></p>`;
  return h;
}
function back(){if($('s-read').hidden&&$('s-quiz').hidden)return;render();if(fromQuiz){fromQuiz=false;show('quiz');return}show(tab)}
const nextKey=()=>{if(cur&&cur[0]==='x'){const s=IS.extra[+cur.slice(1)+1];return s?s.key:null}const j=IS.order.indexOf(cur);return j>=0&&j<IS.order.length-1?IS.order[j+1]:null};
function goOn(){
  if(fromQuiz){back();return}
  const nk=nextKey();
  if(nk)open(nk);
  else{back();if(tab==='today'&&cur[0]!=='x')requestAnimationFrame(()=>$('end').scrollIntoView({block:'center'}))}
}
function atEnd(){const r=$('s-read');return r.scrollTop+r.clientHeight>=r.scrollHeight-60}
/* Wrong answer = straight back to the yellow part. The button stays locked until the yellow
   paragraph has actually been on screen long enough to read it; scrolling away pauses the clock. */
let yl=null,ylT=null;
function ylVisible(){const p=yl&&yl.p;if(!p||!p.isConnected)return false;const r=p.getBoundingClientRect(),v=$('s-read').getBoundingClientRect();return r.top<v.bottom-90&&r.bottom>v.top+60}
function toYellow(p,why){
  clearInterval(ylT);$('sheet').hidden=true;
  document.querySelectorAll('#rbody .txt p').forEach(x=>x.classList.remove('hl'));
  if(!p){yl=null;nextState();return}
  p.classList.add('hl');p.scrollIntoView({block:'center',behavior:'smooth'});
  const words=p.textContent.split(/\s+/).length;
  yl={p,need:Math.min(12000,Math.max(4000,words*150)),seen:0,why};
  toast(why==='quiz'?_t('yellowQuiz'):_t('yellowCheck'));
  ylT=setInterval(()=>{if(!yl){clearInterval(ylT);return}
    if(document.visibilityState==='visible'&&!$('s-read').hidden&&ylVisible())yl.seen+=250;
    if(yl.seen>=yl.need){const w=yl.why;yl=null;clearInterval(ylT);
      if(w==='quiz'&&st.qa&&st.qa[IS.id]){const N=st.qa[IS.id].need,x=N.indexOf(cur);if(x>=0){N.splice(x,1);save()}}
      reached=true}
    nextState()},250);
  nextState();
}
function nextState(){
  const b=$('next'),nk=nextKey(),hasCheck=item(cur).crow_check;
  if(yl){b.disabled=true;b.textContent=ylVisible()?_t('readingYellow'):_t('scrollBack');return}
  if(fromQuiz&&(isRead(cur)||reached)){b.disabled=false;b.textContent=_t('backQuiz');return}
  if(isRead(cur)||reached){b.disabled=false;b.textContent=!isRead(cur)?(document.querySelector('#rbody .hl')?_t('gotItAsk'):_t('iRead')):nk?_t('next'):_t('allDone');return}
  b.disabled=true;b.textContent=_t('scrollEnd');
}
$('s-today').addEventListener('scroll',e=>{const m=$('s-today').querySelector('.mast');if(m)m.classList.toggle('stuck',e.target.scrollTop>40)},{passive:true});
$('s-read').addEventListener('scroll',()=>{if(!reached&&atEnd()){reached=true;nextState()}},{passive:true});
const missList=()=>{st.miss=st.miss||{};return st.miss[IS.id]||(st.miss[IS.id]=[])};
function markRead(){const l=readList(IS.id);if(!l.includes(cur))l.push(cur)}
function ask(){
  const c=item(cur).crow_check,sh=$('sheet');
  // options come in a new order every time, so a wrong answer can't be skipped by trying the next button
  const ord=c.options.map((a,j)=>j).sort(()=>Math.random()-.5);
  sh.innerHTML=`<div class="shc">${crow(56)}<div><small>${_t('crowCheck')}</small><p id="ckq">${esc(c.q)}</p></div></div>
   ${ord.map(j=>`<button class="ck" data-ck="${j}">${esc(c.options[j])}</button>`).join('')}
   <span class="ckhint">${_t('ckhint')}</span>`;
  sh.hidden=false;
}
$('sheet').addEventListener('click',e=>{
  const b=e.target.closest('[data-ck]');if(!b)return;
  const c=item(cur).crow_check,para=()=>$('rbody').querySelectorAll('.txt p')[c.para||0];
  if(b.disabled)return;
  const j=+b.dataset.ck;
  document.querySelectorAll('#rbody .txt p').forEach(p=>p.classList.remove('hl'));
  $('sheet').querySelectorAll('.ck').forEach(x=>x.disabled=true);
  const missed=missList().includes(cur);
  if(j===c.answer){haptic('ok');b.classList.add('ok');markRead();setTimeout(()=>{$('sheet').hidden=true;toast(missed?_t('foundIt'):_t('yes5'));goOn()},650)}
  else{
    // wrong: no second guess and no feathers for this one, straight back to the yellow part
    haptic('no');b.classList.add('no');if(!missed){missList().push(cur);save()}
    setTimeout(()=>toYellow(para(),'check'),450)}
});
$('next').onclick=()=>{
  if(yl)return;
  if(!isRead(cur)){if(item(cur).crow_check)ask();else{markRead();toast(_t('plus5'));goOn()}return}
  goOn();
};

document.addEventListener('click',e=>{
  const lg=e.target.closest('[data-lang]');if(lg){if(lg.dataset.lang!==I18.LANG)I18.set(lg.dataset.lang);return}
  const qb=e.target.closest('[data-qa]');
  if(qb){const Q=quizQs(),S=QS(),qa=S.a;const [i,j]=qb.dataset.qa.split(':').map(Number);if(qa[i]!==undefined||!Q[i])return;qa[i]=j;haptic(j===Q[i].r?'ok':'no');const won=quizHeal()>0;if(j!==Q[i].r){const k='n'+Q[i].s;if(!S.need.includes(k))S.need.push(k);save();if(won)render();renderQuiz();setTimeout(()=>quizYellow(Q[i]),500);return}save();if(won)render();renderQuiz();return}
  if(e.target.closest('#qagain')){st.qa[IS.id]={a:{},need:[],p:{}};save();renderQuiz();$('s-quiz').scrollTop=0;return}
  const qy=e.target.closest('[data-qy]');if(qy){quizYellow(quizQs()[+qy.dataset.qy]);return}
  const rt=e.target.closest('#qretry');if(rt){const Q=quizQs(),S=QS();if(S.need.length)return;Q.forEach((q,i)=>{if(S.a[i]!==undefined&&S.a[i]!==q.r){delete S.a[i];delete S.p[i]}});save();renderQuiz();$('s-quiz').scrollTop=0;return}
  if(e.target.closest('#qearly')){st.early=true;save();renderQuiz();render();return}
  if(e.target.closest('[data-back]')){goBack();return}
  const iss=e.target.closest('[data-issue]');if(iss){IS=ISSUES.find(I=>I.id===iss.dataset.issue)||ISSUES[0];st.opened=st.opened||[];if(!st.opened.includes(IS.id)){st.opened.push(IS.id);save()}render();show('today');const rd=st.read[IS.id]||[],nx=IS.order.find(k=>k[0]==='n'&&!rd.includes(k));requestAnimationFrame(()=>{const el=rd.length&&nx&&$('feed').querySelector(`[data-k="${nx}"]`);if(el)el.scrollIntoView({block:'center'});else $('s-today').scrollTo({top:0})});return}
  const pf=e.target.closest('[data-pf]');if(pf){pastF=pf.dataset.pf;$('past').scrollLeft=0;render();return}
  const sb=e.target.closest('[data-sub]');if(sb){setSub(sb.dataset.sub);$('s-badges').scrollTop=0;return}
  const sl=e.target.closest('[data-slot]');if(sl){slot=sl.dataset.slot;pick=null;renderShop(derive());return}
  const itb=e.target.closest('[data-item]');if(itb){pick=itb.dataset.item;renderShop(derive());return}
  if(e.target.closest('[data-demo="bonus"]')){st.bonus+=50;render();toast(_t('bonusT'));return}
  const b=e.target.closest('[data-k],[data-go]');if(!b)return;
  if(b.dataset.k!==undefined){fromQuiz=!!b.dataset.fq;open(b.dataset.k)}else show(b.dataset.go)
});
$('done').onclick=()=>goBack();
/* back to the feed: Done, the crow/title in the story bar, a swipe to the right, or the phone's back gesture */
function goBack(){let h=false;try{h=!!(history.state&&history.state.caw)}catch(e){}if(h&&!fromQuiz){history.back();return}back()}
addEventListener('popstate',()=>{if(!$('s-read').hidden||!$('s-quiz').hidden)back()});
['s-read','s-quiz'].forEach(id=>{const el=$(id);let x0=null,y0=0,t0=0;
  el.addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length!==1||t.clientX>innerWidth*.6||e.target.closest('.sheet,input,textarea')){x0=null;return}x0=t.clientX;y0=t.clientY;t0=Date.now()},{passive:true});
  el.addEventListener('touchend',e=>{if(x0===null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=Math.abs(t.clientY-y0);x0=null;
    if(dx>80&&dx>dy*2&&Date.now()-t0<700)goBack()},{passive:true})});
/* Letters to The Caw: the kid writes, a grown-up passes a small gate and sends it from their own mail app (COPPA) */
/* Caw nickname (Narek 2026-12-03): kids sign with a nickname built from safe words + a number, never a real name; kept on the device */
const NICK_A=['Brave','Bright','Clever','Cosmic','Curious','Dashing','Fizzy','Gentle','Giggly','Golden','Happy','Jolly','Lucky','Mighty','Misty','Nimble','Plucky','Quick','Quiet','Shiny','Silly','Snowy','Sparkly','Speedy','Starry','Sunny','Swift','Tiny','Witty','Zippy'];
const NICK_B=['Acorn','Badger','Beak','Comet','Cloud','Feather','Fern','Gecko','Kite','Koala','Lantern','Maple','Meteor','Moon','Nest','Otter','Owl','Panda','Pebble','Pepper','Puffin','Raven','Rocket','Sparrow','Star','Tiger','Turtle','Walrus','Whale','Wren'];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function newNick(){return rnd(NICK_A)+rnd(NICK_B)+(10+Math.floor(Math.random()*90))}
function myNick(){if(!st.nick){st.nick=newNick();save()}return st.nick}
function renderLetter(){
  const L=st.letter||(st.letter={kind:'idea',name:'',age:'',text:''});
  const ages=[6,7,8,9,10,11,12,13].map(a=>`<option${String(L.age)===String(a)?' selected':''}>${a}</option>`).join('');
  $('letter').innerHTML=`<h2 class="serif">${esc(_t('lH'))}</h2><p>${esc(_t('lSub'))}</p>
   <label>${esc(_t('lKind'))}<select id="lkind">${['idea','answer','crow','hi'].map(k=>`<option value="${k}"${L.kind===k?' selected':''}>${esc(_t(k==='idea'?'lIdea':k==='answer'?'lAnswer':k==='crow'?'lCrow':'lHi'))}</option>`).join('')}</select></label>${L.kind==='crow'?`<p class="lcrow">${esc(_t('lCrowHint'))}</p>`:''}
   <div class="lrow"><div class="lbl">${esc(_t('lName'))}<span class="nick"><b id="lnick">${esc(myNick())}</b><button type="button" class="lnk" id="renick">${esc(_t('lNick'))}</button></span></div><label>${esc(_t('lAge'))}<select id="lage"><option value=""></option>${ages}</select></label></div>
   <label>${esc(_t('lText'))}<textarea id="ltext" maxlength="1500" placeholder="${esc(_t('lPh'))}">${esc(L.text)}</textarea></label>
   <p class="lsafe">${esc(_t('lNickHint'))} ${esc(_t('lSafe'))}</p>
   ${L.sent&&(L.text||'').trim()?`<p class="lsafe"><b>${esc(_t('lSentQ'))}</b> <button type="button" class="lnk" id="lclear">${esc(_t('lClear'))}</button></p>`:''}
   <button class="btn y lgo" id="lask">${esc(_t('lAsk'))}</button><div id="gate"></div>`;
}
/* Grown-up check (Narek 2026-12-04): press and hold a button for 3 seconds instead of a math question. A ring fills while holding, letting go early resets it. Mouse, finger and keyboard (hold Space or Enter). When the ring is full the button turns into the real action button, so mail and notification prompts still start from a fresh tap. */
const HOLD_MS=3000;
function holdGate(box,o){
  box.innerHTML=`<div class="gate"><b>${esc(o.head)}</b><span>${esc(_t('hQ'))}</span><button type="button" class="holdbtn" aria-label="${esc(_t('hQ'))}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle class="trk" cx="40" cy="40" r="34"/><circle class="arc" cx="40" cy="40" r="34"/></svg><i>${esc(_t('hBtn'))}</i></button><small>${esc(_t('hKeys'))}</small>${o.note?`<small>${esc(o.note)}</small>`:''}<span class="sr" role="status" aria-live="polite" style="position:absolute;left:-9999px"></span><div class="grow"><button type="button" class="btn" data-hno>${esc(_t('gNo'))}</button></div></div>`;
  const g=box.firstElementChild,hb=g.querySelector('.holdbtn'),arc=g.querySelector('.arc'),lab=hb.querySelector('i'),st8=g.querySelector('.sr');
  let t0=0,raf=0,src=null,done=false;
  const draw=f=>{arc.style.strokeDashoffset=(213.6*(1-f)).toFixed(1)};
  const stop=()=>{if(done||!src)return;src=null;cancelAnimationFrame(raf);hb.classList.remove('on');arc.style.transition='stroke-dashoffset .25s';draw(0);lab.textContent=_t('hBtn');st8.textContent=_t('hEarly')};
  const win=()=>{haptic('ok');done=true;cancelAnimationFrame(raf);hb.remove();g.querySelectorAll('small').forEach(x=>{if(x.textContent===_t('hKeys'))x.remove()});g.querySelector('span:not(.sr)').textContent=_t('hDone');
    const ok=document.createElement('button');ok.type='button';ok.className='btn y';ok.textContent=o.okLabel;g.insertBefore(ok,g.querySelector('.grow'));ok.focus();ok.onclick=()=>{box.innerHTML='';o.onOk()}};
  const tick=()=>{const f=Math.min(1,(performance.now()-t0)/HOLD_MS);draw(f);if(f>=1){win();return}raf=requestAnimationFrame(tick)};
  const start=k=>{if(done||src)return;haptic('tap');src=k;t0=performance.now();arc.style.transition='none';hb.classList.add('on');lab.textContent=_t('hKeep');st8.textContent=_t('hKeep');raf=requestAnimationFrame(tick)};
  hb.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();try{hb.setPointerCapture(e.pointerId)}catch(_){}start('p')});
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>hb.addEventListener(n,()=>{if(src==='p')stop()}));
  hb.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)start('k')}});
  hb.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(src==='k')stop()}});
  hb.addEventListener('blur',()=>{if(src==='k')stop()});
  hb.addEventListener('contextmenu',e=>e.preventDefault());hb.addEventListener('click',e=>e.preventDefault());
  g.querySelector('[data-hno]').onclick=()=>{cancelAnimationFrame(raf);box.innerHTML=''};
  hb.focus({preventScroll:true});g.scrollIntoView({block:'center',behavior:'smooth'});
}
function openGate(){
  holdGate($('gate'),{head:_t('gH'),note:_t('gNote'),okLabel:_t('gOk'),onOk:sendLetter});
}
function sendLetter(){
  const L=st.letter,kinds={idea:'Story idea',answer:'Quiz answer',crow:'My crow drawing',hi:'Hello'};
  const body=`${L.kind==='crow'?'[Grown-up: please attach a photo of the crow drawing. Just the drawing, no faces.]\n\n':''}${L.text.trim()}\n\n---\nFrom: ${myNick()} (Caw nickname), age ${L.age||'?'}\nKind: ${kinds[L.kind]||L.kind}\nIssue: ${IS?issueLabel(IS):''}\nApp language: ${I18.LANG}\nSent by a parent or guardian from The Caw app.`;
  location.href='mailto:hello@thecaw.app?subject='+encodeURIComponent('Letter to The Caw: '+(kinds[L.kind]||'')+' from '+myNick())+'&body='+encodeURIComponent(body);
  st.letter=Object.assign({},L,{sent:true});save();renderLetter();toast(_t('lThanks'))}
$('letter').addEventListener('input',e=>{const L=st.letter,k0=L.kind;L.kind=$('lkind').value;L.age=$('lage').value;L.text=$('ltext').value;L.sent=false;save();if(e.target.id==='lkind'&&k0!==L.kind)renderLetter()});
$('letter').addEventListener('click',e=>{
  if(e.target.closest('#lask')){if(st.letter.kind!=='crow'&&!(st.letter.text||'').trim()){toast(_t('lEmpty'));$('ltext').focus();return}openGate();return}
  if(e.target.closest('#renick')){st.nick=newNick();save();syncNick();return}
  if(e.target.closest('#lclear')){st.letter={kind:'idea',age:st.letter.age,text:''};save();renderLetter();return}
});
$('toletter').textContent=_t('lEnd');
document.addEventListener('click',e=>{if(e.target.closest('#cowsend')){st.letter=Object.assign(st.letter||{},{kind:'crow'});save();renderLetter();$('toletter').onclick()}});
function renderContest(){$('contest').innerHTML=`<h2 class="serif">${esc(_t('cH'))}</h2><p style="margin:0">${esc(_t('cSub'))}</p><ol><li>${esc(_t('cS1'))}</li><li>${esc(_t('cS2'))}</li><li>${esc(_t('cS3'))}</li></ol><h3 class="serif">${esc(_t('cRulesH'))}</h3><ul><li>${esc(_t('cR1'))}</li><li>${esc(_t('cR2'))}</li><li>${esc(_t('cR3'))}</li></ul><button class="btn y" id="cbtn">${esc(_t('cowSend'))}</button>`}
renderContest();
document.addEventListener('click',e=>{if(e.target.closest('#cowhow')){show('badges');requestAnimationFrame(()=>$('contest').scrollIntoView({block:'start',behavior:'smooth'}))}if(e.target.closest('#cbtn')){st.letter=Object.assign(st.letter||{},{kind:'crow'});save();renderLetter();$('letter').scrollIntoView({block:'start',behavior:'smooth'})}});
$('toletter').onclick=()=>{show('badges');requestAnimationFrame(()=>$('letter').scrollIntoView({block:'start',behavior:'smooth'}))};
renderLetter();initSearch();
{const ph=$('phone'),fit=()=>ph.classList.toggle('wide',ph.clientWidth>=700);fit();addEventListener('resize',fit)}
/* tap the crow (or the title) in the header to jump back to the top */
{const el=$('rcrow');el.style.cursor='pointer';el.setAttribute('role','button');el.setAttribute('aria-label',_t('toFeed'));el.addEventListener('click',()=>goBack())}
[['mcrow','s-today']].forEach(([b,sc])=>{const el=$(b);if(!el)return;el.style.cursor='pointer';el.setAttribute('role','button');el.setAttribute('aria-label',_t('toTop'));el.addEventListener('click',()=>$(sc).scrollTo({top:0,behavior:'smooth'}))});
{const c=document.querySelector('#s-today .mast .ctr');if(c){c.style.cursor='pointer';c.addEventListener('click',()=>$('s-today').scrollTo({top:0,behavior:'smooth'}))}}
$('rbody').addEventListener('click',e=>{
  const rv=e.target.closest('.reveal');if(rv){rv.hidden=true;rv.nextElementSibling.hidden=false;return}
  const tk=e.target.closest('.tick');if(tk){tk.setAttribute('aria-pressed',tk.getAttribute('aria-pressed')==='true'?'false':'true');return}
  const b=e.target.closest('.wh[data-wh]');
  if(!b){if(!e.target.closest('#tip'))hideTip();return}
  const open1=b.getAttribute('aria-expanded')==='true';hideTip();if(open1)return;
  const w=WORDS[+b.dataset.wh],t=$('tip'),R=$('rbody');
  t.innerHTML=`<b>${esc(w.word)}</b><span>${esc(w.meaning)}</span>`;t.hidden=false;b.setAttribute('aria-expanded','true');
  const rb=R.getBoundingClientRect(),bb=b.getBoundingClientRect();
  const W=Math.min(300,rb.width-24);t.style.width=W+'px';
  let left=bb.left-rb.left+bb.width/2-W/2;left=Math.max(12,Math.min(left,rb.width-W-12));
  t.style.left=left+'px';t.style.top=(bb.bottom-rb.top+8)+'px';
  t.style.setProperty('--ax',(bb.left-rb.left+bb.width/2-left)+'px');
});
$('s-read').addEventListener('scroll',hideTip,{passive:true});
$('buy').onclick=()=>{const it=ITEMS.find(x=>x.id===pick);if(!it)return;const a=$('buy').dataset.act;
  if(a==='buy'){if(derive().bal<it.p)return;st.own.push(it.id);st.paid=st.paid||{};st.paid[it.id]=it.p;st.eq=withItem(st.eq,it);render();toast(_t('lookingGood',I18.item(it.id,it.n)))}
  else if(a==='wear'){st.eq=withItem(st.eq,it);render()}
  else if(a==='off'){st.eq[it.slot]=DEFAULT_EQ[it.slot];pick=null;render();toast(_t('tookOff',I18.item(it.id,it.n)))}save()};/* audit 2026-12-04: save a purchase right away, iOS may close the app without pagehide *//* Narek 2026-12-04: after taking off, the big crow showed the item still on (it previews the picked item), so drop the pick */
$('aa').onclick=()=>{big=!big;$('phone').classList.toggle('big',big)};
$('d-read').onclick=()=>{st.read[IS.id]=IS.news.map(s=>s.key).concat(IS.reviews.map(s=>s.key));render();toast(_t('markedT'))};
/* audit 2026-12-04: Start over needs a second tap within 5 seconds */
{let armT=0;$('d-reset').onclick=()=>{const b=$('d-reset');if(!armT){b.textContent=_t('startSure');armT=setTimeout(()=>{armT=0;b.textContent=_t('startOver')},5000);return}
  clearTimeout(armT);armT=0;b.textContent=_t('startOver');st=fresh();st.rst=Date.now();save();render();show('badges')}}


/* Welcome screen: shown once, on the very first launch. It never touches progress. A kid who already has progress (or a backup that comes back from IndexedDB) never sees it. */
const WKEY='caw-welcomed';
function hasProgress(){return Object.keys(st.read||{}).some(k=>(st.read[k]||[]).length)||(st.bonus||0)>0||(st.own||[]).length>1||Object.keys(st.quiz||{}).length>0}
function needWelcome(){let w=false;try{w=!!localStorage.getItem(WKEY)}catch(e){}return !w&&!st.welcomed&&!hasProgress()}
function nickParts(){const m=/^([A-Z][a-z]+)([A-Z][a-z]+)(\d+)$/.exec(myNick());if(m&&NICK_A.includes(m[1])&&NICK_B.includes(m[2]))return [m[1],m[2],m[3]];st.nick=newNick();save();return nickParts()}
function setNick(a,b,n){st.nick=a+b+n;save();syncNick()}
/* one place that repaints the nickname everywhere it shows: letter form and My crow (the welcome screen used to leave the old one until restart) */
function syncNick(){const l=$('lnick');if(l)l.textContent=myNick();const b=$('bnick');if(b)b.textContent=myNick()}
function renderWelcome(){
  const [a,b,n]=nickParts();
  $('welcome').innerHTML=`<div class="wel"><div class="wmast"><img src="img/ui/masthead.webp" alt="The Caw"></div><span class="wcrow">${bigCrow()}</span>
   <h1>${esc(_t('wH'))}</h1><p class="wtxt">${esc(_t('wTxt'))}</p>
   <div class="wbox"><b>${esc(_t('wLang'))}</b><div class="wlangs" role="group" aria-label="${esc(_t('wLang'))}">${I18.LANGS.map(([k,nm])=>`<button type="button" data-lang="${k}" lang="${k==='sr'?'sr-Latn':k}" aria-pressed="${k===I18.LANG}">${nm}</button>`).join('')}</div></div>
   <div class="wbox"><b>${esc(_t('wNick'))}</b><div class="wnick" dir="ltr"><button type="button" class="wchip n" id="wna" aria-label="${esc(a)}">${esc(a)}</button><button type="button" class="wchip n" id="wnb" aria-label="${esc(b)}">${esc(b)}</button><span class="wnum">${esc(n)}</span></div>
    <button type="button" class="wchip" id="wnr">${esc(_t('wShuf'))}</button><p class="wsmall">${esc(_t('wNickHint'))}</p></div>
   <button type="button" class="wgo" id="wgo">${esc(_t('wGo'))}</button></div>`;
}
function openWelcome(replay){renderWelcome();const w=$('welcome');w.hidden=false;w.scrollTop=0;}
window.closeWelcomeIfOpen=()=>{const w=$('welcome');if(w&&!w.hidden&&(st.welcomed||hasProgress()))closeWelcome(false)};
function closeWelcome(done){const w=$('welcome');if(!w)return;syncNick();w.hidden=true;w.innerHTML='';if(done){st.welcomed=true;try{localStorage.setItem(WKEY,'1')}catch(e){}save();show('today')}}
$('welcome').addEventListener('click',e=>{
  const c=e.target.closest('button');if(!c)return;
  if(c.id==='wgo'){closeWelcome(true);return}
  const [a,b,n]=nickParts();
  if(c.id==='wna'){setNick(NICK_A[(NICK_A.indexOf(a)+1)%NICK_A.length],b,n);renderWelcome();$('wna').focus();return}
  if(c.id==='wnb'){setNick(a,NICK_B[(NICK_B.indexOf(b)+1)%NICK_B.length],n);renderWelcome();$('wnb').focus();return}
  if(c.id==='wnr'){st.nick=newNick();save();syncNick();renderWelcome();$('wnr').focus()}
});
/* Returning readers (Narek 2026-12-04): once per new issue, a "there is news for you" screen on open. New readers get the normal welcome, and it counts as seen. */
const NKEY='caw-news-seen';
function newsSeen(){try{return localStorage.getItem(NKEY)}catch(e){return null}}
function newsMark(){try{localStorage.setItem(NKEY,IS.id)}catch(e){}}
function newsBusy(){const nh=id=>{const e=$(id);return !!e&&!e.hidden};return nh('s-read')||nh('s-quiz')||nh('welcome')||!!(window.CawRadio&&CawRadio.playing&&CawRadio.playing())}
let nwT=0,nwRestored=false;
function closeNews(){clearTimeout(nwT);const w=$('welcome');if(!w.classList.contains('nws'))return;const fresh_=w.dataset.fresh==='1';w.classList.remove('nws');w.hidden=true;w.innerHTML='';
  if(!nwRestored||fresh_){show('today');$('s-today').scrollTo({top:0})}nwRestored=false}
/* Launch screen for returning readers (Narek 2026-12-04): shown on every cold start and after 30+ minutes away, never mid-story/quiz or while the radio plays. New readers get the normal welcome instead. */
function openNews(preview){const LL=['ru','sr'].includes(I18.LANG)?I18.LANG:'en';const w=$('welcome');const isNew=newsSeen()!==IS.id&&!(st.read[IS.id]||[]).length;if(!preview)newsMark();w.classList.add('nws');w.dataset.fresh=isNew?'1':'0';
  w.innerHTML=`<div class="wel nw2"><div class="wmast"><img src="img/ui/masthead.webp" alt="The Caw"></div><div class="nwstage"><img class="nwfly" src="img/start-fly.webp" alt=""><span class="nwland"><img src="img/shop/b/classic.webp" alt="">${IS&&IS.theme==='christmas'?'<img src="img/shop/santa.webp" alt="">':''}</span><span class="nwbub"><img src="img/start-bubble.webp" alt=""><img class="lt" src="img/ui/st-bub-${LL}.webp" alt="${esc(_t('nwCaw'))}"></span></div><h1><img src="img/ui/st-h1-${LL}.webp" alt="${esc(_t('nwH'))}"></h1><button type="button" class="wgo" id="nwgo" aria-label="${esc(_t('nwCont'))}"><img src="img/ui/st-btn-${LL}.webp" alt=""></button></div>`;
  w.hidden=false;w.scrollTop=0;const g=$('nwgo');if(g)g.focus()}
$('welcome').addEventListener('click',e=>{if(e.target.closest('#nwgo'))closeNews()});
let nwHiddenAt=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')nwHiddenAt=Date.now();else if(nwHiddenAt&&Date.now()-nwHiddenAt>30*60*1000&&!needWelcome()&&!newsBusy()){nwHiddenAt=0;nwRestored=false;openNews()}});
/* Home screen install */
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
let deferred=null;
if(!standalone){$('inst').classList.add('on');$('insttext').textContent=ios?_t('instIos'):_t('instAndroid')}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('instbtn').hidden=false});
$('instbtn').onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice;deferred=null;$('instbtn').hidden=true};
/* Auto-update (2026-12-04): version.json is rewritten on every merge to main (see .github/workflows/version.yml). Each launch and each return to the app compares it with the version this page started with; if it changed, the page reloads once, but never while a story or quiz is open or the radio is playing (it tries again at the next return). */
/* version.json is only ever a question to the network ("is there something newer than the build I am?"); it is not cached and has no time-stamped URL (audit 2026-12-04). */
async function cawVer(){try{const r=await fetch('version.json',{cache:'no-store'});if(!r.ok)return null;return await r.json()}catch(e){return null}}
function cawVerShow(){const el=document.getElementById('cawver');if(el)el.textContent=cawVerLabel()}
async function cawCheck(){if(CAW_BUILD==='dev')return;const j=await cawVer();if(!j||!j.v)return;
  if(j.v===CAW_BUILD){try{sessionStorage.removeItem('caw-upd')}catch(e){}return}
  const nh=id=>{const e=$(id);return !!e&&!e.hidden};const busy=nh('s-read')||nh('s-quiz')||nh('welcome')||(window.CawRadio&&CawRadio.playing&&CawRadio.playing());
  if(busy)return;
  /* loop guard: at most two reloads per newer version; a still newer version gets its own two tries (the old guard counted every update, so it blocked all updates after the second) */
  let to='',n=0;try{const m=(sessionStorage.getItem('caw-upd')||'').split('|');to=m[0];n=+m[1]||0}catch(e){}
  if(to===j.v&&n>=2)return;n=to===j.v?n+1:1;
  try{sessionStorage.setItem('caw-upd',j.v+'|'+n);sessionStorage.setItem('caw-skipnews','1');localStorage.removeItem('caw-view')}catch(e){}
  try{const rs=await navigator.serviceWorker.getRegistration();if(rs)await rs.update()}catch(e){}
  location.reload()}
cawCheck();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')cawCheck()});
if('serviceWorker' in navigator&&location.protocol==='https:'&&window.top===window&&!window.CawNative){try{
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update()})}).catch(()=>{});
}catch(e){}}

document.querySelectorAll('[data-t]').forEach(e=>e.textContent=_t(e.dataset.t));document.querySelectorAll('[data-th]').forEach(e=>e.innerHTML=_t(e.dataset.th));
$('aa').setAttribute('aria-label',_t('bigger'));$('langs').setAttribute('aria-label',_t('lang'));
$('langs').innerHTML=I18.LANGS.map(([k,n])=>`<button data-lang="${k}" lang="${k==='sr'?'sr-Latn':k}" aria-pressed="${k===I18.LANG}">${n}</button>`).join('');
/* grown-up test gift: #gift=<code> adds feathers on this device only, once. Only the SHA-256 of the code is here. */
async function giftTry(code){try{if(!code||!crypto.subtle)return false;const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code.trim()));const h=[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('');
  const G={'7ace0fb1b459fa60422bee8eadb1a038c4133ef595e72613e85bc37a1cc3fd6b':100000,'0b091bee6683844221f559e791193e05cdb082f1afe827338295278ad4a1f513':100000};if(!G[h])return false;st.gifts=st.gifts||[];if(st.gifts.includes('g100k')){toast('✓');return true}st.gifts.push('g100k');st.bonus+=G[h];render();toast('+'+G[h].toLocaleString('ru-RU')+' '+({ru:'перьев',sr:'perca'}[I18.LANG]||'feathers'));return true}catch(e){return false}}
function giftHash(){const m=/[#&]gift=([A-Za-z0-9]+)/.exec(location.hash);if(!m)return;try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}giftTry(m[1])}
giftHash();addEventListener('hashchange',giftHash);
if(!IS){document.querySelector('.phone').innerHTML='<p style="padding:24px">'+_t('noIssue')+'</p>'}
else{render();let r=null;try{r=JSON.parse(localStorage.getItem(VKEY))}catch(e){}
  if(r&&Date.now()-r.t<6*36e5){const I=ISSUES.find(x=>x.id===r.is);if(I&&I!==IS){IS=I;render()}
    show(['today','badges','shop','radio','about'].includes(r.tab)?r.tab:'today');
    if(r.v==='read'&&r.k){try{open(r.k);const y=r.y||0;requestAnimationFrame(()=>{$('s-read').scrollTop=y;setTimeout(()=>{$('s-read').scrollTop=y},300)})}catch(e){show('today')}}}
  else show('today');
  let skipN=false;try{skipN=sessionStorage.getItem('caw-skipnews')==='1';sessionStorage.removeItem('caw-skipnews')}catch(e){}
  if(needWelcome()){openWelcome(false);newsMark()}else if(!skipN){nwRestored=!!(r&&Date.now()-r.t<6*36e5);openNews()}}
/* Hidden preview links for grown-ups (Narek 2026-12-04): thecaw.app/#preview=welcome or #preview=news shows that screen once. Nothing is saved or reset: no progress, feathers or seen-flags are touched. */
function previewHash(){const m=/[#&]preview=(welcome|news)/.exec(location.hash);if(!m||!IS)return;try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}
  const w=$('welcome');if(w.classList.contains('nws')){clearTimeout(nwT);w.classList.remove('nws')}
  nwRestored=false;if(m[1]==='welcome')openWelcome(true);else openNews(true)}
previewHash();addEventListener('hashchange',previewHash);
/* Same previews without a link, for the installed app (it has no address bar): tap the version line in About 5 times; it shows the 'news' screen, then the welcome on the next round. */
{let n=0,t=0,round=0;document.addEventListener('click',e=>{if(!e.target.closest('#cawver'))return;const now=Date.now();if(now-t>3000)n=0;t=now;if(++n<5)return;n=0;
  const w=$('welcome');if(w.classList.contains('nws')){clearTimeout(nwT);w.classList.remove('nws')}
  if(round++%2===0)openNews(true);else openWelcome(true)})}
window.CAW_SAVE=()=>{save();saveView()};
}
window.CAW_BOOT=false;
