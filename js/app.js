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
const sw=(w)=>`stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* hats v3: crow-local coordinates, head top y19, head x57..91, eyes top ~y26.
   Every hat wraps the skull: its lower edge bows DOWN in front (we see the front of the opening). */
const HAT=(()=>{ /* 2026-12-03 v3: straight, wider than the head, lower edge wraps the skull; santa included */
const O=OL, S=w=>`stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const HL=(d,w)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w||1.8}" stroke-linecap="round" opacity=".6"/>`;
const SH=(d,c,op)=>`<path d="${d}" fill="${c||'#000'}" opacity="${op||.22}"/>`;
const pom=(x,y,r,c,c2)=>{ /* fluffy pompom: ring of bumps */
  const n=9,b=r*.42;let o='',f='';
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,px=(x+Math.cos(a)*(r-b*.55)).toFixed(2),py=(y+Math.sin(a)*(r-b*.55)).toFixed(2);
    o+=`<circle cx="${px}" cy="${py}" r="${b}" fill="${O}" stroke="${O}" stroke-width="2.4"/>`;f+=`<circle cx="${px}" cy="${py}" r="${b}" fill="${c}"/>`}
  return o+f+`<circle cx="${x}" cy="${y}" r="${(r-b*.4).toFixed(2)}" fill="${c}"/>`+
   `<path d="M${(x+r*.15).toFixed(2)} ${(y+r*.55).toFixed(2)} q${(r*.45).toFixed(2)} -${(r*.1).toFixed(2)} ${(r*.55).toFixed(2)} -${(r*.6).toFixed(2)}" fill="none" stroke="${c2}" stroke-width="1.3" stroke-linecap="round"/>`+
   HL(`M${(x-r*.55).toFixed(2)} ${(y-r*.05).toFixed(2)} q${(r*.15).toFixed(2)} -${(r*.5).toFixed(2)} ${(r*.55).toFixed(2)} -${(r*.6).toFixed(2)}`,1.5)};
return {
 beanie:
  `<path d="M53.5 22 C51.5 4 61.5 0 74.5 0 C87.5 0 97.5 4 95.5 22 Z" fill="#D6245F" ${S(2.4)}/>`+
  SH(`M85 1.8 C93.4 4.6 96.8 12 95.5 22 L86.5 22 C89 15 88.6 7 85 1.8 Z`,'#7A0F35',.45)+
  `<path d="M63 21 Q61.4 9 66.4 2.4 M74.5 21 V.8 M86 21 Q87.6 9 82.6 2.4" fill="none" stroke="#9E1543" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>`+
  HL(`M57.8 15 C58.4 9 61.6 4.6 66.2 2.6`)+
  `<path d="M51 19 Q74.5 25.6 98 19 Q100.2 23.6 98 28 Q74.5 33.6 51 28 Q48.8 23.6 51 19 Z" fill="#FFC400" ${S(2.4)}/>`+
  SH(`M88 22.2 Q93.4 21 98 19 Q100.2 23.6 98 28 Q93.4 29.4 88.4 30.4 Z`,'#B07800',.4)+
  [55,60,65,70,75,80,85,90,94.5].map(x=>{const d=Math.abs(x-74.5)/23.5,t=19+6.6*(1-d*d)*.5*1.3,b=t+8.4;return `<path d="M${x} ${(t+.9).toFixed(1)} V${(b-1).toFixed(1)}" stroke="#D99A00" stroke-width="1.3" stroke-linecap="round"/>`}).join('')+
  pom(74.5,-.4,5.3,'#FFF4DC','#D9C9A6'),
 cap:
  `<path d="M55 23.5 C52 21 40 21.5 31.5 26.5 C32.5 30.4 42 32 52 30.6 C55 30.2 57.4 29.2 58 27.5 Z" fill="#2F3FE0" ${S(2.4)}/>`+
  SH(`M38.6 28.2 C45 30.3 53 30.2 59.5 28`,'none')+`<path d="M33.8 28.3 C41 30.6 50 30.8 57 28.2" fill="none" stroke="#1A237E" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`+
  `<path d="M52.5 25 C50.5 9.5 61 4.5 74.5 4.5 C88 4.5 98.5 9.5 96.5 25 Q74.5 32 52.5 25 Z" fill="#2F3FE0" ${S(2.4)}/>`+
  SH(`M86 6.6 C94 9.8 97.6 16 96.5 25 Q91.6 26.6 87 27.4 C89.4 20 89 12.4 86 6.6 Z`,'#0E1660',.4)+
  `<path d="M74.5 5 Q72.5 17 73.6 28.6 M64.4 7 Q60.6 16 61.8 26.8" fill="none" stroke="#1E2A9E" stroke-width="1.3" stroke-linecap="round"/>`+
  `<circle cx="66.6" cy="17" r="4.2" fill="#FFC400" ${S(1.6)}/><path d="M66.6 14.6 l.75 1.6 1.7.2-1.25 1.15.35 1.7-1.55-.85-1.55.85.35-1.7-1.25-1.15 1.7-.2z" fill="#fff"/>`+
  HL(`M56.8 14 C58 10.2 61 7.8 64.6 6.8`)+
  `<ellipse cx="74.5" cy="4.6" rx="2.8" ry="1.9" fill="#2F3FE0" ${S(1.8)}/>`,
 party:
  `<path d="M55 25.5 L73.4 -7.4 Q74.5 -9 75.6 -7.4 L94 25.5 Q74.5 32 55 25.5 Z" fill="#7B2FE0" ${S(2.4)}/>`+
  `<clipPath id="phc_"><path d="M55 25.5 L73.4 -7.4 Q74.5 -9 75.6 -7.4 L94 25.5 Q74.5 32 55 25.5 Z"/></clipPath><g clip-path="url(#phc_)">`+
  `<path d="M50 23 Q74.5 29.4 99 23 L99 17.4 Q74.5 23.8 50 17.4 Z M50 11.6 Q74.5 18 99 11.6 L99 6.8 Q74.5 13.2 50 6.8 Z M50 0 Q74.5 6.4 99 0 L99 -4.4 Q74.5 2 50 -4.4 Z" fill="#FFC400"/>`+
  `<circle cx="64" cy="22" r="1.5" fill="#FF5C9A"/><circle cx="84" cy="22.4" r="1.5" fill="#21C7A8"/><circle cx="74.5" cy="27" r="1.4" fill="#FF5C9A"/><circle cx="69" cy="14" r="1.4" fill="#21C7A8"/><circle cx="80.5" cy="14.4" r="1.4" fill="#FF5C9A"/>`+
  SH(`M77 -10 L96 26 L85 29.8 Z`,'#2A0A66',.35)+`</g>`+
  `<path d="M55 25.5 L73.4 -7.4 Q74.5 -9 75.6 -7.4 L94 25.5 Q74.5 32 55 25.5 Z" fill="none" ${S(2.4)}/>`+
  HL(`M61.6 20.4 L71.2 4`)+
  pom(74.5,-7.8,4.1,'#FF5C9A','#C2185B'),
 santa:
  `<path d="M55 22 C53 5 63 -7 77.5 -6.5 C89 -6 98 2 101.5 17 C102.6 19.6 102.6 22.2 101.6 24 C97.6 19 94.6 17.4 91 18 C92 19.6 92.4 21 92.5 22 Z" fill="#C8102E" ${S(2.4)}/>`+
  SH(`M86 -4.6 C94 -1 99.6 8 101.5 17 C102.6 19.6 102.6 22.2 101.6 24 C99 20.4 96.2 18.4 93 17.8 C92.6 11.6 90 6.4 86 3 Z`,'#5E0010',.4)+
  HL(`M58.6 13 C59.6 5 64.6 -1.6 71.4 -3.2`,2)+
  `<path d="M50.5 18.5 Q74.5 25.6 98.5 18.5 Q101.6 23.6 98.5 28.6 Q74.5 34.4 50.5 28.6 Q47.4 23.6 50.5 18.5 Z" fill="#FFF8EC" ${S(2.4)}/>`+
  SH(`M88 22 Q93.6 20.8 98.5 18.5 Q101.6 23.6 98.5 28.6 Q93.6 30 88.4 31 Z`,'#B8A47E',.45)+
  `<g fill="#E3D6BC"><circle cx="56" cy="25" r="1.1"/><circle cx="63" cy="27.6" r="1"/><circle cx="70" cy="25.6" r="1.2"/><circle cx="77.5" cy="28.4" r="1"/><circle cx="84" cy="25.6" r="1.1"/><circle cx="60" cy="22.4" r=".9"/><circle cx="76" cy="23.2" r=".9"/><circle cx="91" cy="27" r="1"/></g>`+
  HL(`M54 21.2 Q60 23.4 66 24.2`,1.6)+
  pom(101.6,27,5.6,'#FFF8EC','#D9C9A6'),
 tophat:
  `<path d="M58.5 24 L57 -8 Q74.5 -10.8 92 -8 L90.5 24 Q74.5 28.6 58.5 24 Z" fill="#2A2840" ${S(2.4)}/>`+
  SH(`M84.6 -9.2 Q88.6 -8.7 92 -8 L90.5 24 Q87.6 25 84.8 25.6 Z`,'#000',.35)+
  `<path d="M58 16.5 Q74.5 21 91 16.5 L90.6 23.2 Q74.5 27.8 58.4 23.2 Z" fill="#D6245F" ${S(1.6)}/>`+
  SH(`M84.8 18.4 Q88 17.6 91 16.5 L90.6 23.2 Q87.8 24.2 85 24.8 Z`,'#5E0626',.4)+
  `<path d="M57 -8 Q74.5 -10.8 92 -8 Q74.5 -4.6 57 -8 Z" fill="#4A4766" ${S(1.8)}/>`+
  HL(`M61.6 -3.6 L62.4 14`,2)+
  `<g transform="translate(0 -3)">`+
  `<path d="M43.5 18 C44 21.8 47.6 24.4 54 25.6 Q74.5 30.4 95 25.6 C101.4 24.4 105 21.8 105.5 18 C108.4 21.8 107.6 27.4 100.4 30.4 Q74.5 37.4 48.6 30.4 C41.4 27.4 40.6 21.8 43.5 18 Z" fill="#2A2840" ${S(2.4)}/>`+
  SH(`M90 27 Q95.6 26 99.6 24.4 C103 23 105 21 105.5 18 C108.4 21.8 107.6 27.4 100.4 30.4 Q96 31.8 90.6 32.8 Z`,'#000',.35)+
  HL(`M46.4 24.4 Q51 28.2 62 30`,1.6)+`</g>`,
 grad:
  `<path d="M55 15.5 L54.5 24.5 Q74.5 31.4 94.5 24.5 L94 15.5 Q74.5 20.4 55 15.5 Z" fill="#2A2840" ${S(2.4)}/>`+
  SH(`M86.5 17.8 Q90.6 17 94 15.5 L94.5 24.5 Q91 25.8 87 26.8 Z`,'#000',.35)+
  `<path d="M40 12 L74.5 1.5 L109 12 L74.5 22.5 Z" fill="#2A2840" ${S(2.4)}/>`+
  `<path d="M40 12 L74.5 22.5 L109 12 L109 14.4 L74.5 24.9 L40 14.4 Z" fill="#14132B" ${S(1.6)}/>`+
  HL(`M49 11.2 L74.5 3.6`,2)+
  `<path d="M74.5 12 Q92 12.6 103.6 15 Q105.8 15.6 105.7 18 L105.4 26" fill="none" stroke="${O}" stroke-width="3.8" stroke-linecap="round"/>`+
  `<path d="M74.5 12 Q92 12.6 103.6 15 Q105.8 15.6 105.7 18 L105.4 26" fill="none" stroke="#FFC400" stroke-width="1.8" stroke-linecap="round"/>`+
  `<path d="M102.8 26 Q105.4 24.5 108 26 L109 33.5 Q105.4 35.7 101.8 33.5 Z" fill="#FFC400" ${S(1.8)}/><path d="M103.8 28.1 v4.6 M105.4 28.1 v5.3 M107 28.1 v4.6" stroke="#D99A00" stroke-width="1" stroke-linecap="round"/>`+
  `<ellipse cx="74.5" cy="12" rx="2.8" ry="1.7" fill="#FFC400" ${S(1.6)}/>`,
 wizard:
  `<path d="M58.5 24 C61 12 67 1 76 -5.5 C81 -9 88 -11 96 -12 C91 -7.6 87.6 -1 86.4 6 C85.6 12 86.4 18.6 88.4 24 Z" fill="#2F3FE0" ${S(2.4)}/>`+
  SH(`M96 -12 C91 -7.6 87.6 -1 86.4 6 C85.6 12 86.4 18.6 88.4 24 L82 25.4 C80.4 18 80.8 9 83.6 2.6 C86.4 -3.4 90.6 -8.6 96 -12 Z`,'#0E1660',.4)+
  HL(`M63 17 C65 9 68.6 2.6 73.4 -1.6`,2)+
  `<path d="M70 11 l1.7 3.5 3.8 .55-2.75 2.7.65 3.8-3.4-1.8-3.4 1.8.65-3.8-2.75-2.7 3.8-.55z" fill="#FFC400" ${S(1)}/>`+
  `<path d="M76.8 -1 a3.2 3.2 0 1 0 3.3 4 a2.4 2.4 0 1 1 -3.3 -4z" fill="#FFF4DC" ${S(.9)}/>`+
  `<circle cx="89" cy="-7" r=".9" fill="#FFF4DC"/><circle cx="64" cy="20.4" r=".9" fill="#FFF4DC"/><circle cx="80" cy="18.6" r="1" fill="#FFC400"/>`+
  `<g transform="translate(0 -3.5)">`+
  `<path d="M43.5 20.5 C44 24.2 48 26.2 54.5 26.8 Q74.5 31.4 94.5 26.8 C101 26.2 105 24.2 105.5 20.5 C108.2 24.6 106.6 29.8 99.4 32.2 Q74.5 37.6 49.6 32.2 C42.4 29.8 40.8 24.6 43.5 20.5 Z" fill="#2F3FE0" ${S(2.4)}/>`+
  SH(`M90 28.4 Q95.6 27.6 99.4 26.2 C102.8 24.8 105 22.6 105.5 20.5 C108.2 24.6 106.6 29.8 99.4 32.2 Q95.6 33.2 90.6 34 Z`,'#0E1660',.4)+
  HL(`M46.4 26 Q51 29.6 62 31.2`,1.6)+`</g>`,
 crown:
  `<path d="M53.5 27 L51 10.5 L62 17.5 L68 6 L74.5 14 L81 6 L87 17.5 L98 10.5 L95.5 27 Q74.5 33.6 53.5 27 Z" fill="#FFC400" ${S(2.4)}/>`+
  SH(`M87 17.5 L98 10.5 L95.5 27 Q91.6 28.4 87.6 29.4 Z`,'#9C6400',.4)+
  `<path d="M53.8 22.2 Q74.5 28.8 95.2 22.2" fill="none" stroke="#C98A00" stroke-width="1.4" stroke-linecap="round"/>`+
  HL(`M56.6 24 L55.4 15.6`,1.8)+
  [[51,10.5],[68,6],[81,6],[98,10.5]].map(([x,y])=>`<circle cx="${x}" cy="${y-1}" r="2.4" fill="#FFF4DC" ${S(1.8)}/>`).join('')+
  `<ellipse cx="74.5" cy="25.8" rx="3.2" ry="2.7" fill="#D6245F" ${S(1.5)}/><path d="M73.2 24.7 q.9 -.8 1.9 -.4" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/>`+
  `<ellipse cx="62.6" cy="24.8" rx="2.3" ry="2.1" fill="#2F3FE0" ${S(1.3)}/><ellipse cx="86.4" cy="24.8" rx="2.3" ry="2.1" fill="#0E8A3E" ${S(1.3)}/>`
};
})();
/* hats v4 (volume): gradients, thickness, a soft shadow on the head, the opening seen as an ellipse (3D).
   § is replaced with a unique id per crow, so gradients work even when another copy is hidden. */
const HAT4=(()=>{
const O=OL,S=w=>`stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>(+n).toFixed(2);
const lg=(id,stops,x2,y2)=>`<linearGradient id="${id}§" x1="0" y1="0" x2="${x2==null?1:x2}" y2="${y2==null?0:y2}">${stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rg=(id,stops,cx,cy,r)=>`<radialGradient id="${id}§" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const U=id=>`url(#${id}§)`;
const BLUR=`<filter id="hb§" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter>`;
/* soft shadow the hat casts on the head, clipped to the head */
const shadow=(cy,rx,ry,dy)=>`<g clip-path="url(#hc§)"><ellipse cx="74.5" cy="${f(cy+dy)}" rx="${rx}" ry="${ry}" fill="#000" opacity=".45" filter="url(#hb§)"/></g>`;
const shine=()=>''; /* Narek 2026-12-03: no highlights */
const fluff=(x,y,r,id)=>{ /* round fluffy pompom with volume */
  const n=10,b=r*.36;let o='',fi='';
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,px=f(x+Math.cos(a)*(r-b*.6)),py=f(y+Math.sin(a)*(r-b*.6));
    o+=`<circle cx="${px}" cy="${py}" r="${f(b)}" fill="${O}" stroke="${O}" stroke-width="2.2"/>`;fi+=`<circle cx="${px}" cy="${py}" r="${f(b)}" fill="${U(id)}"/>`}
  return o+fi+`<circle cx="${x}" cy="${y}" r="${f(r-b*.5)}" fill="${U(id)}"/>`+shine(`M${f(x-r*.5)} ${f(y-r*.15)} q${f(r*.12)} -${f(r*.42)} ${f(r*.5)} -${f(r*.52)}`,1.4,.85)};
const arcF=(cx,cy,rx,ry)=>`M${f(cx-rx)} ${f(cy)} A${rx} ${ry} 0 0 0 ${f(cx+rx)} ${f(cy)}`; /* front (lower) half, left to right */
return {
 tophat:(()=>{const cy=20.2,top=-8.5;return lg('th',[[0,'#5B5878'],[.28,'#403D5C'],[.7,'#26243C'],[1,'#141322']])+lg('thb',[[0,'#4A4766'],[1,'#1B1A2C']],0,1)+lg('thr',[[0,'#F0507F'],[.35,'#D6245F'],[1,'#86113A']])+
  shadow(cy,24,4.6,6.4)+
  `<ellipse cx="74.5" cy="${cy+1.9}" rx="29.5" ry="7.2" fill="#0E0D18" ${S(2.4)}/>`+
  `<ellipse cx="74.5" cy="${cy}" rx="29.5" ry="7" fill="${U('thb')}" ${S(2.2)}/>`+
  shine(`M48.6 ${cy+2.6} Q58 ${cy+6.6} 70 ${cy+7}`,1.5,.45)+
  `<path d="M58.4 ${cy} L57.4 ${top} A17.1 4.3 0 0 1 91.6 ${top} L90.6 ${cy} A16.1 4 0 0 1 58.4 ${cy} Z" fill="${U('th')}" ${S(2.4)}/>`+
  `<path d="M58.25 ${cy-5.6} A16.2 4 0 0 0 90.75 ${cy-5.6} L90.6 ${cy} A16.1 4 0 0 1 58.4 ${cy} Z" fill="${U('thr')}" ${S(1.8)}/>`+
  `<ellipse cx="74.5" cy="${top}" rx="17.1" ry="4.3" fill="#4E4B6B" ${S(2.2)}/>`+
  shine(`M62.2 ${top+5} L62.9 ${cy-7.4}`,2.2,.55)+shine(`M65.6 ${top+5.4} L66 ${cy-8}`,1,.35)})(),
 santa:rg('sr',[[0,'#F04A63'],[.45,'#D0142F'],[1,'#7E0718']],.32,.28,.85)+rg('sw',[[0,'#FFFFFF'],[.6,'#FFF6E4'],[1,'#D9CCAE']],.4,.3,.8)+
  shadow(20,22,4.6,6.2)+
  `<path d="M55 18 C52.6 2 63.6 -8.6 78.2 -8 C90.6 -7.4 98.6 1.6 101.8 12.6 C102.7 15.6 102.6 18.4 101.8 20.4 C99 15.4 95.6 12.8 92 13.2 C93.4 14.6 94.2 16.2 94.6 18 L95 23 L54.6 23 Z" fill="${U('sr')}" ${S(2.4)}/>`+
  `<path d="M86 -4.6 C93.6 -1 99.6 6.6 101.8 12.6 C102.7 15.6 102.6 18.4 101.8 20.4 C99.6 16.6 97 14.2 94 13.2 C93.4 7 90.4 .6 86 -4.6 Z" fill="#5E0010" opacity=".38"/>`+
  `<path d="M88.2 12.6 C90.6 8.6 94.6 7.4 98 8.8" fill="none" stroke="#5E0010" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>`+
  shine(`M59.6 9.6 C61.6 3.6 66.6 -1.6 73 -3.4`,2.2,.6)+
  `<path d="M53.8 16.2 A20.7 5 0 0 0 95.2 16.2 C99 18 99.4 22.6 96 22.4 A21.6 5.6 0 0 1 53 22.4 C49.6 22.6 50 18 53.8 16.2 Z" fill="${U('sw')}" ${S(2.4)}/>`+
  `<g fill="#E6D9BC" opacity=".8"><ellipse cx="60" cy="22.4" rx="2" ry="1"/><ellipse cx="67.6" cy="24.8" rx="2.2" ry="1"/><ellipse cx="76" cy="25.4" rx="2.2" ry="1"/><ellipse cx="84.2" cy="24" rx="2" ry=".9"/><ellipse cx="71.4" cy="21.6" rx="1.6" ry=".8"/><ellipse cx="90" cy="21.4" rx="1.6" ry=".8"/></g>`+
  fluff(101.8,22.2,5.8,'sw'),
 party:(()=>{const cy=19.6,ap=-9.6;const cone=`M59.2 ${cy} L73.3 ${ap+1.6} Q74.5 ${ap-.4} 75.7 ${ap+1.6} L89.8 ${cy} A15.3 4.1 0 0 1 59.2 ${cy} Z`;
  return lg('pc',[[0,'#A86BFF'],[.35,'#7B2FE0'],[1,'#3E0E8A']])+lg('py',[[0,'#FFE680'],[.4,'#FFC400'],[1,'#B57E00']])+rg('pp',[[0,'#FFC2DA'],[.55,'#FF5C9A'],[1,'#B0105A']],.38,.32,.8)+
  shadow(cy,16,3.6,5.2)+`<clipPath id="pk§"><path d="${cone}"/></clipPath>`+
  `<path d="${cone}" fill="${U('pc')}"/>`+
  `<g clip-path="url(#pk§)"><path d="M50 ${cy-2.6} A26 6 0 0 0 100 ${cy-2.6} L100 ${cy-7.6} A26 6 0 0 1 50 ${cy-7.6} Z M50 ${cy-14.4} A26 6 0 0 0 100 ${cy-14.4} L100 ${cy-19} A26 6 0 0 1 50 ${cy-19} Z" fill="${U('py')}"/>`+
  `<circle cx="66" cy="${cy-9.6}" r="1.4" fill="#21C7A8"/><circle cx="82.6" cy="${cy-9.4}" r="1.4" fill="#FF5C9A"/><circle cx="74.2" cy="${cy+1.6}" r="1.4" fill="#FF5C9A"/><circle cx="70.2" cy="${cy-21}" r="1.2" fill="#21C7A8"/><circle cx="78.4" cy="${cy-21.4}" r="1.2" fill="#fff"/><circle cx="64" cy="${cy+.6}" r="1.3" fill="#fff"/><circle cx="85.4" cy="${cy+.4}" r="1.3" fill="#21C7A8"/></g>`+
  `<path d="${cone}" fill="none" ${S(2.4)}/>`+shine(`M63.6 ${cy-3.4} L71.4 ${ap+8}`,1.8,.6)+fluff(74.5,ap+.6,4.3,'pp')})(),
 beanie:(()=>{const t=15.6,b=21.4,rt=20.4,rb=21.4,ry=5.2;
  let ribs='';for(let i=1;i<12;i++){const a=Math.PI*i/12,x=74.5-rt*Math.cos(a),y=t+ry*Math.sin(a)*.98;ribs+=`<path d="M${f(x)} ${f(y-.4)} Q${f(74.5+(x-74.5)*1.12)} ${f(4)} 74.5 -1.6" fill="none" stroke="#8E1240" stroke-width="1.1" opacity=".55"/>`}
  let cr='';for(let i=1;i<14;i++){const a=Math.PI*i/14,x=74.5-rb*Math.cos(a),y1=t+ry*Math.sin(a)+.8,y2=b+ry*Math.sin(a)*1.05-.8;cr+=`<path d="M${f(x)} ${f(y1)} L${f(x)} ${f(y2)}" stroke="#C98A00" stroke-width="${f(.6+.9*Math.sin(a))}" stroke-linecap="round"/>`}
  return rg('bd',[[0,'#FF7AA8'],[.45,'#D6245F'],[1,'#7A0F35']],.34,.3,.85)+lg('bc',[[0,'#FFE680'],[.45,'#FFC400'],[1,'#B07800']])+rg('bp',[[0,'#FFFFFF'],[.6,'#FFF4DC'],[1,'#D6C6A0']],.38,.32,.8)+
  shadow(b,22,4.6,6)+
  `<path d="M54.2 ${t} C52.4 -1 63 -4.2 74.5 -4.2 C86 -4.2 96.6 -1 94.8 ${t} L95 ${t+6} L54 ${t+6} Z" fill="${U('bd')}" ${S(2.4)}/>`+ribs+
  shine(`M58.8 ${t-4} C59.4 5 63.6 .4 69 -1.6`,2,.55)+
  `<path d="M53.6 ${t} A${rt} ${ry} 0 0 0 95.4 ${t} C98.4 ${t+1.6} 98.8 ${b+.6} 95.9 ${b+.4} A${rb} ${ry+.4} 0 0 1 53.1 ${b+.4} C50.2 ${b+.6} 50.6 ${t+1.6} 53.6 ${t} Z" fill="${U('bc')}" ${S(2.4)}/>`+cr+
  fluff(74.5,-4.6,5.6,'bp')})(),
 cap:rg('cd',[[0,'#5E6BFF'],[.5,'#2F3FE0'],[1,'#141E86']],.4,.32,.85)+lg('cv',[[0,'#3443E6'],[1,'#18228F']],0,1)+
  shadow(23,21,4.4,5.4)+
  `<path d="M55.6 23.4 C50 23.4 42.6 25.4 36.6 29.4 C38.4 32.6 47.6 33.6 56.4 31.6 C61 30.6 64 28.8 64 27 Z" fill="${U('cv')}" ${S(2.4)}/>`+
  `<path d="M39.4 30.4 C45.6 32.2 52.4 32 58.6 30.2" fill="none" stroke="#0B1260" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`+
  `<path d="M54.2 23.2 C52.4 7 61.6 .6 73.6 .6 C85.8 .6 95.4 7 94 23.2 A19.9 5.2 0 0 1 54.2 23.2 Z" fill="${U('cd')}" ${S(2.4)}/>`+
  `<path d="M73.6 1 C70.4 10 70.4 19 71.8 28.2 M62.6 4 C58.8 10.6 58.4 18 59.6 26.2 M85 4 C88 10.6 88.4 18 87.4 26.6" fill="none" stroke="#0E1670" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`+
  `<circle cx="65.4" cy="15.4" r="4.2" fill="#FFC400" ${S(1.6)}/><path d="M65.4 12.9 l.8 1.7 1.85.25-1.35 1.25.35 1.85-1.65-.9-1.65.9.35-1.85-1.35-1.25 1.85-.25z" fill="#fff"/>`+
  `<ellipse cx="73.6" cy=".8" rx="3" ry="1.9" fill="#2F3FE0" ${S(1.8)}/>`,
 grad:lg('gb',[[0,'#55526F'],[.5,'#2E2C45'],[1,'#15142A']],1,1)+lg('gs',[[0,'#4A4766'],[.4,'#2A2840'],[1,'#121122']])+
  shadow(21,20,4.2,6)+
  `<path d="M56.4 11 L56 21 A18.5 5 0 0 0 93 21 L92.6 11 Z" fill="${U('gs')}" ${S(2.4)}/>`+
  `<path d="M38.6 9.8 L74.5 -1.4 L110.4 9.8 L74.5 21 Z" fill="${U('gb')}" ${S(2.4)}/>`+
  `<path d="M38.6 9.8 L74.5 21 L110.4 9.8 L110.4 12.6 L74.5 23.8 L38.6 12.6 Z" fill="#0E0D1A" ${S(1.8)}/>`+
  shine(`M47 9.4 L74.5 .9`,2,.5)+
  `<path d="M74.5 9.8 Q93 10.6 104.6 13.4 Q107 14 106.8 16.6 L106.4 25" fill="none" stroke="${O}" stroke-width="3.8" stroke-linecap="round"/><path d="M74.5 9.8 Q93 10.6 104.6 13.4 Q107 14 106.8 16.6 L106.4 25" fill="none" stroke="#FFC400" stroke-width="1.8" stroke-linecap="round"/>`+
  `<path d="M103.8 25 Q106.4 23.4 109 25 L110.2 33 Q106.4 35.4 102.6 33 Z" fill="#FFC400" ${S(1.8)}/><path d="M104.8 27 v4.8 M106.4 27 v5.6 M108 27 v4.8" stroke="#C98A00" stroke-width="1" stroke-linecap="round"/>`+
  `<ellipse cx="74.5" cy="9.8" rx="2.8" ry="1.7" fill="#FFC400" ${S(1.6)}/>`,
 wizard:rg('wc',[[0,'#7D8BFF'],[.45,'#2F3FE0'],[1,'#121C80']],.3,.35,.9)+lg('wb',[[0,'#4656F0'],[1,'#18228F']],0,1)+
  shadow(20.2,24,4.6,6.4)+
  `<ellipse cx="74.5" cy="22" rx="30" ry="7.2" fill="#0D1466" ${S(2.4)}/><ellipse cx="74.5" cy="20.2" rx="30" ry="7" fill="${U('wb')}" ${S(2.2)}/>`+
  shine(`M48.6 22.8 Q58 26.8 70 27.2`,1.5,.45)+
  `<path d="M58.6 20.2 C61 8 67 -1 76 -6 C81 -9 88 -11 97 -12 C91.6 -7.6 88 -1.6 86.8 5 C86 10.4 87.4 15.6 90.4 20.2 A16 4 0 0 1 58.6 20.2 Z" fill="${U('wc')}" ${S(2.4)}/>`+
  `<path d="M97 -12 C91.6 -7.6 88 -1.6 86.8 5 C86 10.4 87.4 15.6 90.4 20.2 L84.6 22.6 C82.4 15 82.6 7.4 85 1.4 C87.6 -4.6 91.6 -9 97 -12 Z" fill="#0A1060" opacity=".35"/>`+
  `<path d="M59 15.4 A16 4 0 0 0 89.8 15.4 L90.4 20.2 A16 4 0 0 1 58.6 20.2 Z" fill="#FFC400" ${S(1.6)}/>`+
  shine(`M63.4 13 C65 6 68.4 .6 73 -3`,2,.6)+
  `<path d="M71 4 l1.7 3.5 3.8 .55-2.75 2.7.65 3.8-3.4-1.8-3.4 1.8.65-3.8-2.75-2.7 3.8-.55z" fill="#FFC400" ${S(1)}/>`+
  `<path d="M79 -5 a3.2 3.2 0 1 0 3.3 4 a2.4 2.4 0 1 1 -3.3 -4z" fill="#FFF4DC" ${S(.9)}/><circle cx="90" cy="-7.4" r=".9" fill="#FFF4DC"/><circle cx="66" cy="12" r=".9" fill="#FFF4DC"/><circle cx="81" cy="10" r="1" fill="#FFC400"/>`,
 crown:lg('cg',[[0,'#FFF0A0'],[.3,'#FFC400'],[.75,'#E09A00'],[1,'#9C6400']])+
  shadow(21,20,4.2,6)+
  `<ellipse cx="74.5" cy="11.6" rx="17.6" ry="4.2" fill="#7A4E00" ${S(2)}/>`+
  `<path d="M56.2 21 L54.6 6 L62.4 12.8 L68 2.4 L74.5 10.4 L81 2.4 L86.6 12.8 L94.4 6 L92.8 21 A18.3 5 0 0 1 56.2 21 Z" fill="${U('cg')}" ${S(2.4)}/>`+
  `<path d="M56.6 17.2 A18 4.6 0 0 0 92.4 17.2" fill="none" stroke="#B57E00" stroke-width="1.4" stroke-linecap="round"/>`+
  shine(`M59.4 19 L58.4 11.6`,1.8,.7)+
  [[54.6,6],[68,2.4],[81,2.4],[94.4,6]].map(([x,y])=>`<circle cx="${x}" cy="${y-1.2}" r="2.4" fill="#FFF4DC" ${S(1.8)}/>`).join('')+
  `<ellipse cx="74.5" cy="21.6" rx="3.2" ry="2.8" fill="#D6245F" ${S(1.5)}/><path d="M73.2 20.5 q.9 -.8 1.9 -.4" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/>`+
  `<ellipse cx="63" cy="20.4" rx="2.2" ry="2" fill="#2F3FE0" ${S(1.3)}/><ellipse cx="86" cy="20.4" rx="2.2" ry="2" fill="#0E8A3E" ${S(1.3)}/>`
};})();

/* v5 (2026-12-03): Narek: too low on the eyes and too massive, so 80% size, sitting on the crown of the head */
for(const q in HAT4)HAT[q]=`<g transform="translate(0 -3) translate(74.5 22) scale(0.8) translate(-74.5 -22)">${HAT4[q]}</g>`;
let HATN=0;
const EYES={
 round:`<circle cx="70" cy="38" r="11" fill="none" ${sw(2.4)}/><circle cx="57" cy="39" r="7.5" fill="none" ${sw(2.4)}/><path d="M59 33 Q62 31 64 34" fill="none" ${sw(2)}/>`,
 sun:`<ellipse cx="70" cy="38" rx="11" ry="9" fill="#14132B" ${sw(2)}/><ellipse cx="57" cy="39" rx="7.5" ry="7" fill="#14132B" ${sw(2)}/><path d="M64 37 H60" ${sw(2.4)}/><path d="M64 34 L70 32" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
 stars:`<path d="M70 26 l3.5 7.5 8 .8-6 5.4 1.7 8-7.2-4.1-7.2 4.1 1.7-8-6-5.4 8-.8z" fill="#FF5C9A" fill-opacity=".85" ${sw(1.8)}/><path d="M57 31 l2.4 5 5.4.6-4 3.6 1.1 5.3-4.9-2.7-4.8 2.7 1.1-5.3-4-3.6 5.4-.6z" fill="#FF5C9A" fill-opacity=".85" ${sw(1.6)}/>`,
 monocle:`<circle cx="70" cy="38" r="11" fill="rgba(191,230,255,.3)" stroke="#C9A100" stroke-width="2.6"/><path d="M80 43 Q84 56 78 66" fill="none" stroke="#C9A100" stroke-width="1.4"/>`
};
const NECK={ /* 2026-12-03 v2: worn at the throat, tucked under the beak (the beak is drawn on top), round shapes only */
 bowtie:`<path d="M80 63 C76 57.5 69 57.5 69 63 C69 68.5 76 68.5 80 63 Z" fill="#D6245F" ${sw(2)}/><path d="M80 63 C84 57.5 91 57.5 91 63 C91 68.5 84 68.5 80 63 Z" fill="#D6245F" ${sw(2)}/><path d="M72.5 61 Q75 63 72.5 65 M87.5 61 Q85 63 87.5 65" fill="none" stroke="#9E1543" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="80" cy="63" rx="3" ry="3.4" fill="#F0507F" ${sw(2)}/>`,
 scarf:`<path d="M84 63 Q88.5 63.5 91 61.5 Q93.5 69 92 77.5 Q88.5 80 84.5 78.5 Q86 70.5 84 63 Z" fill="#0E8A3E" ${sw(2)}/><path d="M58 57.5 Q75 65 92 55.5 Q94.5 60 92.5 64.5 Q75 74.5 57.5 66 Q55.5 61.5 58 57.5 Z" fill="#0E8A3E" ${sw(2)}/><path d="M65 61 Q64.6 64.5 65.2 67.6 M73.5 63.2 Q73.3 66.6 73.7 69.8 M82.5 62 Q82.7 65.2 83.3 68.2" fill="none" stroke="#FFC400" stroke-width="2.2" stroke-linecap="round"/><path d="M86 72.5 Q88.8 72.4 92 71.4" fill="none" stroke="#FFC400" stroke-width="2.2" stroke-linecap="round"/>`,
 medal:`<path d="M68 57 Q72.5 66 78 71.5 M90 56 Q85.5 66 79.5 71.5" fill="none" stroke="#14132B" stroke-width="6" stroke-linecap="round"/><path d="M68 57 Q72.5 66 78 71.5 M90 56 Q85.5 66 79.5 71.5" fill="none" stroke="#2F3FE0" stroke-width="3.4" stroke-linecap="round"/><circle cx="78.8" cy="76" r="6" fill="#FFC400" ${sw(2)}/><circle cx="78.8" cy="76" r="3.6" fill="none" stroke="#E0A800" stroke-width="1.2"/><path d="M77.8 74.1 L79.2 73.3 V78.7" fill="none" stroke="#14132B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`
};
const HAND={
 quill:`<path d="M37 86 C27 72 25 58 30 44 C38 56 42 70 39 86 Z" fill="#E9E0CC" ${sw(1.8)}/><path d="M38 85 C35 72 33 60 30 46" fill="none" ${sw(1.2)}/><path d="M38 86 L33 96" ${sw(2.4)}/>`,
 balloon:`<path d="M38 82 C30 64 36 52 30 38" fill="none" ${sw(1.4)}/><ellipse cx="28" cy="26" rx="11" ry="13" fill="#D6245F" ${sw(2)}/><path d="M24 20 Q26 16 30 16" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`,
 magnifier:`<path d="M38 82 L31 70" stroke="#8C5A2B" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="61" r="10" fill="rgba(191,230,255,.55)" ${sw(2.6)}/><path d="M21 56 Q24 53 28 54" stroke="#fff" stroke-width="2" fill="none"/>`,
 brush:`<path d="M39 86 L27 52" stroke="#C94A00" stroke-width="4.5" stroke-linecap="round"/><path d="M26 50 L24 44 Q24 38 27 36 Q31 40 30 46 L29 50 Z" fill="#2F3FE0" ${sw(1.8)}/><path d="M25 54 L30 52" ${sw(2)}/>`,
 telescope:`<path d="M42 80 L16 54" stroke="#8C5A2B" stroke-width="9" stroke-linecap="round"/><path d="M42 80 L16 54" stroke="#C98A4B" stroke-width="6" stroke-linecap="round"/><path d="M28 66 l4 -4" stroke="#FFC400" stroke-width="3"/><circle cx="15" cy="53" r="4.6" fill="#BFE6FF" ${sw(1.8)}/>`
};
const BRANCH=`<path d="M-2 104 Q60 95 122 101 L122 111 Q60 104 -2 113 Z" fill="#7A4A2A" ${sw(2)}/><path d="M96 101 L108 90 M20 104 L10 94" stroke="#7A4A2A" stroke-width="4" stroke-linecap="round"/>`;
const blob=(cs,f,hi)=>cs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${sw(2.4)}/>`).join('')+cs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r-1.3}" fill="${f}"/>`).join('')+(hi?cs.slice(0,3).map(([x,y,r])=>`<circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.45}" fill="${hi}" opacity=".55"/>`).join(''):'');
const TRUNK=(c)=>`<path d="M50 120 L54 66 Q60 58 66 66 L70 120 Z" fill="${c}" ${sw(2)}/>`;
const CROWN=[[24,40,22],[58,22,26],[94,38,22],[40,62,20],[80,60,20],[12,64,14],[108,62,14]];
const tri=(pts,f)=>pts.map(t=>`<polygon points="${t}" fill="${f}" ${sw(2.4)}/>`).join('')+pts.map(t=>`<polygon points="${t}" fill="${f}"/>`).join('');
const PINE=['60,0 34,36 86,36','60,14 24,58 96,58','60,32 14,84 106,84'];
/* shop backgrounds: a rounded scene behind the crow (only on the big crow pictures) */
const BGF=(fill,inner)=>`<clipPath id="bgc"><rect x="2" y="2" width="116" height="116" rx="20"/></clipPath><g clip-path="url(#bgc)"><rect width="120" height="120" fill="${fill}"/>${inner}</g><rect x="2" y="2" width="116" height="116" rx="20" fill="none" stroke="${OL}" stroke-width="2.4"/>`;
const STARS=(pts,c)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#FFF4DC'}"/>`).join('');
const BG={
 bg_sky:BGF('#BFE6FF',`<circle cx="96" cy="24" r="13" fill="#FFC400" ${sw(2)}/><path d="M10 34 q6-10 16-6 q6-8 14 0 q8 0 8 7 h-38 q-6 0 0-1z" fill="#FFF4DC" ${sw(1.8)}/><path d="M64 56 q5-8 12-4 q6-6 11 1 q7 0 6 6 h-29z" fill="#FFF4DC" ${sw(1.6)}/><path d="M0 104 Q30 92 60 100 T120 98 V120 H0Z" fill="#7CC26A" ${sw(2)}/>`),
 bg_snow:BGF('#9FC3E6',`<circle cx="92" cy="22" r="9" fill="#FFE38A" ${sw(1.8)}/><path d="M0 92 Q36 76 70 88 T120 84 V120 H0Z" fill="#FFF4DC" ${sw(2)}/>`+STARS([[14,14,2],[30,40,1.6],[52,18,2.2],[70,44,1.6],[110,50,2],[22,66,1.8],[100,70,1.6],[46,60,1.4],[80,12,1.6]])),
 bg_sunset:BGF('#F7B24A',`<rect y="40" width="120" height="30" fill="#E8812A"/><rect y="70" width="120" height="50" fill="#D6245F"/><circle cx="60" cy="74" r="22" fill="#FFC400" ${sw(2)}/><path d="M0 92 H120 V120 H0Z" fill="#7B2FE0" ${sw(2)}/><path d="M14 100 h20 M50 106 h24 M88 100 h18" stroke="#FFC400" stroke-width="2.4" stroke-linecap="round"/>`),
 bg_sea:BGF('#2F7BE0',`<path d="M0 18 Q15 12 30 18 T60 18 T90 18 T120 18 V0 H0Z" fill="#7FC8F8" ${sw(1.8)}/><path d="M0 104 Q30 96 60 102 T120 100 V120 H0Z" fill="#E9C98A" ${sw(2)}/><path d="M14 104 Q8 88 16 76 Q22 66 14 56 M104 102 Q112 86 104 74 Q98 64 106 54" fill="none" stroke="#2E8A4E" stroke-width="4" stroke-linecap="round"/>`+[[24,40,3],[30,30,2],[96,36,3.4],[90,26,2],[100,16,1.6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#FFF4DC" stroke-width="1.6"/>`).join('')),
 bg_library:BGF('#C98A4B',[22,58,94].map(y=>`<rect x="0" y="${y}" width="120" height="5" fill="#7A4A2A" ${sw(1.6)}/>`).join('')+[[4,'#D6245F',14],[13,'#2F3FE0',16],[22,'#FFC400',13],[30,'#0E8A3E',17],[40,'#7B2FE0',15],[84,'#E8812A',16],[93,'#2F3FE0',13],[101,'#D6245F',17],[110,'#0E8A3E',14]].map(([x,c,h])=>`<rect x="${x}" y="${22-h}" width="8" height="${h}" fill="${c}" ${sw(1.4)}/><rect x="${x}" y="${58-h}" width="8" height="${h}" fill="${c}" ${sw(1.4)}/><rect x="${x}" y="${94-h+2}" width="8" height="${h-2}" fill="${c}" ${sw(1.4)}/>`).join('')),
 bg_night:BGF('#22306E',`<circle cx="94" cy="24" r="12" fill="#FFE38A" ${sw(2)}/><circle cx="100" cy="20" r="11" fill="#22306E"/>`+STARS([[12,14,1.6],[30,30,2],[50,12,1.4],[70,36,1.8],[18,52,1.4],[110,56,1.6],[60,60,1.2],[84,48,1.4],[40,46,1.2]],'#FFE38A')+`<path d="M0 108 Q30 98 60 104 T120 102 V120 H0Z" fill="#14132B"/>`),
 bg_aurora:BGF('#1E2A44',`<path d="M-4 50 Q20 20 44 40 T92 30 T124 36 L124 52 Q100 46 76 56 T30 58 T-4 66Z" fill="#3FD08A" opacity=".85"/><path d="M-4 30 Q24 8 52 24 T124 14 L124 26 Q96 30 70 36 T20 40 T-4 42Z" fill="#9A6AE8" opacity=".75"/>`+STARS([[10,10,1.4],[60,8,1.2],[100,8,1.4],[30,80,1.2],[90,76,1.2]])+`<path d="M0 100 L18 86 L34 98 L54 82 L74 98 L96 84 L120 96 V120 H0Z" fill="#14132B"/>`),
 bg_space:BGF('#14132B',STARS([[10,12,1.4],[40,8,1.8],[66,20,1.2],[112,10,1.6],[20,50,1.2],[104,62,1.4],[56,70,1.2],[12,92,1.6],[80,100,1.2],[110,104,1.8]],'#FFE38A')+`<circle cx="94" cy="32" r="13" fill="#E8812A" ${sw(2)}/><ellipse cx="94" cy="32" rx="22" ry="5" fill="none" stroke="#FFC400" stroke-width="2.4" transform="rotate(-18 94 32)"/><circle cx="20" cy="28" r="7" fill="#4A5BA8" ${sw(1.8)}/>`)
};
/* Landmark backgrounds v2: painted look: gradient sky, far/near layers, detailed landmark (lattice, bricks), soft light. § = per-crow id */
(()=>{
const g=(id,a,b,c)=>`<linearGradient id="${id}§" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;
const U=id=>`url(#${id}§)`;
const BGG=(defs,inner)=>`<defs>${defs}<clipPath id="bgc§"><rect x="2" y="2" width="116" height="116" rx="20"/></clipPath></defs><g clip-path="url(#bgc§)">${inner}</g><rect x="2" y="2" width="116" height="116" rx="20" fill="none" stroke="${OL}" stroke-width="2.4"/>`;
const cloud=(x,y,k,o)=>`<g opacity="${o||.95}" transform="translate(${x} ${y}) scale(${k})"><path d="M0 6 C-1 2 3 -1 6 1 C7 -3 13 -4 15 0 C18 -2 23 0 22 4 C25 4 26 8 23 9 H1 C-2 9 -2 6 0 6 Z" fill="#FFFDF6"/><path d="M2 8.4 H22" stroke="#DCE8F2" stroke-width="1.4" stroke-linecap="round"/></g>`;
const bird=(x,y,k)=>`<path d="M${x} ${y} q${2*k} -${1.6*k} ${3.4*k} 0 q${1.4*k} -${1.6*k} ${3.4*k} 0" fill="none" stroke="#3B4A63" stroke-width=".9" stroke-linecap="round"/>`;

/* PARIS: Eiffel lattice */
const eiffel=(()=>{
  const L=`M4 100 C9 82 13 64 15.6 46 L17.4 18 H20.6 L22.4 46 C25 64 29 82 34 100 H27.4 C25 90 22.6 84.6 19 84.6 C15.4 84.6 13 90 10.6 100 Z`;
  let lat='';for(let y=50;y<98;y+=4.2){const w=(y-46)/54;const xl=15.6-(15.6-4)*Math.pow(w,1.25),xr=22.4+(34-22.4)*Math.pow(w,1.25);lat+=`M${xl.toFixed(1)} ${y} L${(xl+(xr-xl)*.5).toFixed(1)} ${(y+4.2).toFixed(1)} L${xr.toFixed(1)} ${y} `}
  let lat2='';for(let y=20;y<46;y+=3.4){lat2+=`M17.4 ${y} L20.6 ${(y+3.4).toFixed(1)} M20.6 ${y} L17.4 ${(y+3.4).toFixed(1)} `}
  return `<clipPath id="eic§"><path d="${L}"/></clipPath><path d="${L}" fill="#A86A42"/><g clip-path="url(#eic§)"><path d="${lat}${lat2}" fill="none" stroke="#6B3E22" stroke-width=".7"/><path d="M19 0 V100" stroke="#C98A5C" stroke-width="2.4" opacity=".5"/><rect x="19" y="0" width="20" height="100" fill="#5A321A" opacity=".25"/></g>`+
  `<path d="${L}" fill="none" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>`+
  `<path d="M11.4 66.6 H26.6 M14.4 46 H23.6 M16.6 30 H21.4" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/><path d="M11.4 66.6 H26.6 M14.4 46 H23.6" stroke="#C98A5C" stroke-width="1" stroke-linecap="round"/>`+
  `<path d="M12.6 78 Q19 68.6 25.4 78" fill="none" stroke="#6B3E22" stroke-width="1.2"/><path d="M19 18 V8" stroke="${OL}" stroke-width="1.6" stroke-linecap="round"/><rect x="17.8" y="14.4" width="2.4" height="3.6" fill="#A86A42" stroke="${OL}" stroke-width=".9"/>`})();
const paris=BGG(g('ps','#8FC8F2','#CFE9FA','#FBE3C8')+g('pg','#8FCB6E','#5FA052'),
  `<rect width="120" height="120" fill="${U('ps')}"/>`+cloud(62,14,1.1)+cloud(94,36,.7,.85)+bird(52,30,1)+bird(58,26,.8)+
  `<path d="M36 100 V86 h4 v-6 h5 v4 h6 v-8 h6 v10 h5 v-5 h7 v5 h6 v-9 h5 v7 h6 v-4 h6 v6 h5 v-8 h6 v12 h4 V100 Z" fill="#B9C7D8" opacity=".9"/>`+
  `<path d="M40 88 h2 M48 84 h2 M60 80 h2 M74 84 h2 M88 82 h2 M102 84 h2" stroke="#8C9DB4" stroke-width="1.4"/>`+eiffel+
  `<path d="M0 100 Q30 95 60 99 T120 97 V120 H0Z" fill="${U('pg')}" stroke="${OL}" stroke-width="2"/><path d="M6 104 q4 -2 8 0 M40 108 q4 -2 8 0 M96 104 q4 -2 8 0" fill="none" stroke="#4E8A42" stroke-width="1.2" stroke-linecap="round"/>`);

/* EGYPT: stepped blocks, warm sunset sky, dunes */
const pyr=(x,y,w,h,id)=>{let bl='';const n=Math.round(h/4.4);for(let i=1;i<n;i++){const yy=y+h*i/n,half=w/2*i/n;bl+=`M${(x-half).toFixed(1)} ${yy.toFixed(1)} H${(x+half).toFixed(1)} `;for(let j=-i;j<=i;j+=2){const bx=x+w/2*j/n*.98;bl+=`M${bx.toFixed(1)} ${yy.toFixed(1)} v${(-h/n*.95).toFixed(1)} `}}
  return `<clipPath id="${id}§"><path d="M${x} ${y} L${x+w/2} ${y+h} H${x-w/2} Z"/></clipPath><path d="M${x} ${y} L${x+w/2} ${y+h} H${x-w/2} Z" fill="#EDBE63"/><g clip-path="url(#${id}§)"><path d="M${x} ${y} L${x+w/2} ${y+h} H${x+w*.06} Z" fill="#B8812F" opacity=".75"/><path d="${bl}" fill="none" stroke="#9C6A24" stroke-width=".6" opacity=".7"/></g><path d="M${x} ${y} L${x+w/2} ${y+h} H${x-w/2} Z" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`};
const egypt=BGG(g('es','#F6A04D','#FBD38A','#FFF0C8')+g('ed','#F4CF84','#D9A24E'),
  `<rect width="120" height="120" fill="${U('es')}"/><circle cx="96" cy="28" r="12" fill="#FFE07A" opacity=".55"/><circle cx="96" cy="28" r="8.6" fill="#FFF1B0"/>`+bird(70,22,1)+bird(77,18,.8)+
  pyr(104,62,40,38,'ep2')+pyr(22,36,64,64,'ep1')+
  `<path d="M0 100 Q26 93 52 98 T120 96 V120 H0Z" fill="${U('ed')}" stroke="${OL}" stroke-width="2"/><path d="M8 106 q10 -4 20 0 M70 110 q10 -4 20 0" fill="none" stroke="#B9843C" stroke-width="1.2" stroke-linecap="round"/>`);

/* CHINA: wall over layered misty hills */
const wallPts=[[-4,74],[10,66],[24,73],[38,62],[50,70],[64,66],[80,74],[94,62],[108,69],[124,60]];
const wd='M'+wallPts.map(p=>p.join(' ')).join(' L');
let cren='';for(let k=0;k<wallPts.length-1;k++){const [x1,y1]=wallPts[k],[x2,y2]=wallPts[k+1];for(let t=0;t<1;t+=.2){const x=x1+(x2-x1)*t,y=y1+(y2-y1)*t-3.4;cren+=`<rect x="${(x-1).toFixed(1)}" y="${(y-2.2).toFixed(1)}" width="2.2" height="2.4" fill="#C9A77A" stroke="${OL}" stroke-width=".6"/>`}}
const tower=(x,y)=>`<path d="M${x-5} ${y} V${y-10} H${x+5} V${y} Z" fill="#D9B98A" stroke="${OL}" stroke-width="1.4"/><path d="M${x-5} ${y-10} v-2 h2 v2 h2 v-2 h2 v2 h2 v-2 h2 v2" fill="none" stroke="${OL}" stroke-width="1"/><path d="M${x-1.6} ${y} v-4 a1.6 1.6 0 0 1 3.2 0 v4" fill="#6E4B2A"/><rect x="${x+1}" y="${y-10}" width="4" height="10" fill="#8A6A44" opacity=".35"/>`;
const china=BGG(g('cs','#9CC9E8','#E4F1F6')+g('ch1','#9BBFA6','#7FAE8C')+g('ch2','#5FA05A','#3E7E44'),
  `<rect width="120" height="120" fill="${U('cs')}"/>`+cloud(70,14,1)+bird(30,24,1)+bird(37,20,.8)+
  `<path d="M0 64 Q16 40 34 54 T70 44 T120 46 V120 H0Z" fill="${U('ch1')}" opacity=".85"/>`+
  `<path d="M0 78 Q18 58 40 68 T84 62 T120 58 V120 H0Z" fill="${U('ch2')}" stroke="${OL}" stroke-width="1.8"/>`+
  `<path d="${wd}" fill="none" stroke="${OL}" stroke-width="7.6" stroke-linejoin="round"/><path d="${wd}" fill="none" stroke="#D9B98A" stroke-width="4.8" stroke-linejoin="round"/><path d="${wd}" fill="none" stroke="#B8946A" stroke-width="1" stroke-dasharray="2 2" transform="translate(0 1.4)"/>`+cren+
  tower(10,66)+tower(38,62)+tower(94,62)+
  `<path d="M0 98 Q30 90 60 95 T120 93 V120 H0Z" fill="#3E7E44" stroke="${OL}" stroke-width="2"/>`+
  [[6,92],[22,88],[104,90],[114,86]].map(([x,y])=>`<path d="M${x} ${y} l3 -7 l3 7 z" fill="#2E6A3A" stroke="${OL}" stroke-width=".8"/>`).join(''));

/* NEW YORK: Statue of Liberty with robe folds, skyline, harbour */
const liberty=(()=>{const V='#82C7B0',VD='#5FA890',VL='#A9DCCB',FL='#4E9A84',ST='#D9C8A3',SD='#BCA77E',SK='#A8936A',W=`stroke="${OL}" stroke-width="1.1" stroke-linejoin="round"`;
 const rays=[-150,-130,-110,-90,-70,-50,-30].map(a=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r),px=-s,py=c,b=3.0,t=6.4,w=.85;
  const f=n=>n.toFixed(2);return `<path d="M${f(22+c*b+px*w)} ${f(21.6+s*b+py*w)} L${f(22+c*t)} ${f(21.6+s*t)} L${f(22+c*b-px*w)} ${f(21.6+s*b-py*w)} Z" fill="${VL}" stroke="${OL}" stroke-width=".7" stroke-linejoin="round"/>`}).join('');
 /* pedestal: granite base, shaft with door panel, column loggia, cornice */
 return `<path d="M7 100 L8.4 93.6 H35.6 L37 100 Z" fill="${SD}" ${W}/><path d="M10.4 93.6 V68.6 H33.6 V93.6 Z" fill="${ST}" ${W}/><path d="M28.6 68.6 H33.6 V93.6 H28.6 Z" fill="${SK}" opacity=".45"/>`+
 `<path d="M18.4 90.6 V80 Q22 76 25.6 80 V90.6 Z" fill="${SD}" ${W}/><path d="M10.4 72 H33.6 M10.4 89.4 H33.6" stroke="${SK}" stroke-width=".8"/>`+
 `<path d="M9.4 68.6 H34.6 V66.4 H9.4 Z" fill="${SD}" ${W}/><path d="M11.4 66.4 V60.4 H32.6 V66.4 Z" fill="#7E6C4C" ${W}/>`+
 [12.6,16.1,19.6,23.1,26.6,30.1].map(x=>`<rect x="${x}" y="60.4" width="1.4" height="6" fill="${ST}"/>`).join('')+`<path d="M11.4 60.4 H32.6" stroke="${OL}" stroke-width="1.1"/>`+
 `<path d="M10 60.4 H34 V58.2 H10 Z" fill="${SD}" ${W}/><path d="M13 58.2 V54.2 H31 V58.2 Z" fill="${ST}" ${W}/><path d="M27.6 54.2 H31 V58.2 H27.6 Z" fill="${SK}" opacity=".45"/>`+
 /* tablet arm side drape and robe */
 `<path d="M14.8 54.4 C15.8 46 16.4 38 17.3 30.6 C17.8 29 18.8 27.9 20.2 27.8 H23.8 C25.2 27.9 26.2 29 26.8 30.6 C27.6 38 28.2 46 29.2 54.4 Z" fill="${V}" ${W}/>`+
 `<path d="M24.4 27.8 L26.8 30.6 C27.6 38 28.2 46 29.2 54.4 H25.8 C25.4 46 25.2 38 24.8 31 Z" fill="${VD}" opacity=".55"/>`+
 `<path d="M19 33 C18.7 41 18.4 48 18.4 54.2 M21.6 38 C21.6 44 21.4 49 21.6 54.2 M24.2 39 C24.6 45 24.6 50 25 54.2" fill="none" stroke="${FL}" stroke-width=".7" stroke-linecap="round"/>`+
 `<path d="M17.3 31 C20.4 34.6 23.6 36.6 26.9 37.6 M16.7 43.6 C20 46 23.6 46.6 27.6 45.6" fill="none" stroke="${FL}" stroke-width=".8" stroke-linecap="round"/>`+
 `<path d="M17.2 52.6 Q22 55.4 27.4 52.6" fill="none" stroke="${FL}" stroke-width=".7"/>`+
 /* tablet held in the left arm */
 `<path d="M25.4 45.4 Q27.4 47.6 29.4 45 L29 43.6 Z" fill="${V}" ${W}/><path d="M24.2 33.6 L28.6 32.2 L30.4 44.6 L26 46 Z" fill="${VL}" ${W}/><path d="M25.8 37 L28.8 36 M26.2 39.4 L29.2 38.4 M26.6 41.8 L29.6 40.8" stroke="${FL}" stroke-width=".55"/>`+
 ``+
 /* head, neck and crown */
 `<path d="M20.9 27.9 V24.6 H23.1 V27.9 Z" fill="${VD}" ${W}/>`+rays+
 `<ellipse cx="22" cy="22.6" rx="2.6" ry="3" fill="${V}" ${W}/><path d="M19.3 20.8 Q22 18.9 24.7 20.8" fill="none" stroke="${OL}" stroke-width="1.6" stroke-linecap="round"/><path d="M19.5 20.7 Q22 19.1 24.5 20.7" fill="none" stroke="${VL}" stroke-width=".7" stroke-linecap="round"/>`+
 `<path d="M23 21.4 Q24.2 23 23.2 25" fill="none" stroke="${FL}" stroke-width=".6" stroke-linecap="round"/>`+
 /* raised right arm with draped sleeve, torch and gold flame */
 `<path d="M17.4 31 C16.8 25.6 15.2 20.4 13.6 15.4 L16.2 14.8 C17.6 19.6 19.2 24 20.2 28 Z" fill="${V}" ${W}/><path d="M17.8 29 C17 25 16 21.6 15 18" fill="none" stroke="${FL}" stroke-width=".7" stroke-linecap="round"/>`+
 `<ellipse cx="14.9" cy="14.6" rx="1.6" ry="1.2" fill="${V}" ${W}/>`+
 `<path d="M14 13.8 L14.3 10.6 H15.9 L16.2 13.8 Z" fill="${VD}" ${W}/><path d="M12.6 10.8 H17.6 L16.8 9.2 H13.4 Z" fill="#E0B23A" ${W}/>`+
 `<path d="M15.1 9.2 C12.9 8.2 13.1 6.4 15.1 5.4 C17.1 6.4 17.3 8.2 15.1 9.2 Z" fill="#FFC400" ${W}/><path d="M15.1 8.4 C14.2 7.8 14.3 6.9 15.1 6.4 C15.9 6.9 16 7.8 15.1 8.4 Z" fill="#FFF1B0"/>`})();
const sky=(x,w,h,c)=>{let win='';for(let yy=100-h+3;yy<97;yy+=3.2)for(let xx=x+1.6;xx<x+w-1.6;xx+=2.8)win+=`<rect x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" width="1.2" height="1.6" fill="#FFF3C4" opacity=".75"/>`;return `<rect x="${x}" y="${100-h}" width="${w}" height="${h}" fill="${c}"/>${win}`};
const nyc=BGG(g('ns','#7FB6E6','#CFE6F6','#F9E2C6')+g('nw','#4C86C8','#2E5E9A'),
  `<rect width="120" height="120" fill="${U('ns')}"/>`+cloud(76,14,1)+
  sky(36,9,22,'#9DB0C8')+sky(46,7,32,'#8FA3BE')+sky(54,10,26,'#A8B9CF')+sky(66,6,40,'#8296B2')+`<path d="M69 60 l0 -6 M67.6 60 h2.8" stroke="#8296B2" stroke-width="1.2"/>`+sky(73,9,30,'#9DB0C8')+sky(83,8,36,'#8FA3BE')+sky(92,10,24,'#A8B9CF')+sky(103,8,30,'#8FA3BE')+sky(112,8,20,'#9DB0C8')+
  `<path d="M0 100 H120 V120 H0Z" fill="${U('nw')}" stroke="${OL}" stroke-width="2"/><path d="M40 106 h10 M70 110 h12 M96 105 h10" stroke="#9FD0FF" stroke-width="1.2" stroke-linecap="round"/>`+liberty);

/* LONDON: Elizabeth Tower with gothic detail, Thames */
const bigben=`<path d="M9 100 V36 H29 V100 Z" fill="#DDBE80" stroke="${OL}" stroke-width="1.6"/><rect x="22" y="36" width="7" height="64" fill="#A88A50" opacity=".35"/>`+
  [56,66,76,86].map(y=>`<path d="M11 ${y} h16 M13 ${y} v8 M17 ${y} v8 M21 ${y} v8 M25 ${y} v8" stroke="#9C7C44" stroke-width=".8"/>`).join('')+
  `<path d="M7.6 36 H30.4 L28.6 30.6 H9.4 Z" fill="#C9A35E" stroke="${OL}" stroke-width="1.4"/><rect x="9.4" y="51" width="19.2" height="2.6" fill="#C9A35E" stroke="${OL}" stroke-width="1"/>`+
  `<rect x="10.4" y="37.6" width="17.2" height="13" fill="#E8CF94" stroke="${OL}" stroke-width="1"/><circle cx="19" cy="44.1" r="5.6" fill="#FFF8EC" stroke="${OL}" stroke-width="1.4"/><circle cx="19" cy="44.1" r="4.4" fill="none" stroke="#C9A35E" stroke-width=".6"/><path d="M19 44.1 V40.6 M19 44.1 L21.6 45.4" stroke="${OL}" stroke-width="1.1" stroke-linecap="round"/>`+
  `<path d="M10.6 30.6 V24 H27.4 V30.6" fill="#DDBE80" stroke="${OL}" stroke-width="1.2"/><path d="M13 24 v6.6 M16.6 24 v6.6 M21.4 24 v6.6 M25 24 v6.6" stroke="#9C7C44" stroke-width=".8"/>`+
  `<path d="M10 24 L19 6 L28 24 Z" fill="#41607F" stroke="${OL}" stroke-width="1.4"/><path d="M19 6 L28 24 H22 Z" fill="#2A4058" opacity=".6"/><path d="M14 18 h10 M16 13 h6" stroke="#C9A35E" stroke-width=".8"/><path d="M19 6 V1.6" stroke="${OL}" stroke-width="1.3" stroke-linecap="round"/><circle cx="19" cy="1.6" r=".9" fill="#C9A35E"/>`;
const london=BGG(g('ls','#A9C3DC','#DDE7EF','#F1E7D8')+g('lw','#6E8FA8','#4D6C86'),
  `<rect width="120" height="120" fill="${U('ls')}"/>`+cloud(56,12,1.2)+cloud(92,30,.8,.85)+
  `<path d="M30 100 V82 h6 l3 -6 l3 6 h8 V74 h4 V70 h4 V100 Z M62 100 V80 h10 V86 h8 V78 h6 V100 Z M90 100 V84 h12 l4 -8 l4 8 h10 V100 Z" fill="#C2B49A" opacity=".85"/>`+bigben+
  `<path d="M0 100 H120 V120 H0Z" fill="${U('lw')}" stroke="${OL}" stroke-width="2"/><path d="M36 106 h10 M66 110 h14 M98 105 h10" stroke="#B9D2E6" stroke-width="1.2" stroke-linecap="round"/>`);

/* JAPAN: Fuji with snow and shading, cherry branch, pagoda */
const sak=(x,y,r)=>[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return `<ellipse cx="${(x+Math.cos(a)*r*.6).toFixed(1)}" cy="${(y+Math.sin(a)*r*.6).toFixed(1)}" rx="${(r*.5).toFixed(1)}" ry="${(r*.36).toFixed(1)}" transform="rotate(${(i*72).toFixed(0)} ${(x+Math.cos(a)*r*.6).toFixed(1)} ${(y+Math.sin(a)*r*.6).toFixed(1)})" fill="#FFC2D4"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${(r*.22).toFixed(1)}" fill="#E8476F"/>`;
const japan=BGG(g('js','#FFC7A8','#FFE6D2','#FFF4E6')+g('jm','#7D8FC0','#5A6AA0')+g('jg','#9CCB74','#6FA552'),
  `<rect width="120" height="120" fill="${U('js')}"/><circle cx="98" cy="24" r="11" fill="#E8344F"/>`+bird(70,22,1)+
  `<path d="M-24 100 L20 42 Q27 36 34 42 L84 100 Z" fill="${U('jm')}" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/><path d="M27 39 L34 42 L84 100 H52 Q40 70 27 39 Z" fill="#3E4C80" opacity=".35"/>`+
  `<path d="M12 52 L20 42 Q27 36 34 42 L44 54 Q39 51 36 56 Q33 50 29 56 Q25 50 21 55 Q17 50 12 52 Z" fill="#FFFFFF" stroke="${OL}" stroke-width="1.3"/><path d="M29 41 L36 47 L44 54 Q39 51 36 56 Q35 50 31 46 Z" fill="#D6DEEE"/>`+
  `<path d="M0 98 Q30 92 60 96 T120 94 V120 H0Z" fill="${U('jg')}" stroke="${OL}" stroke-width="2"/>`+
  `<path d="M120 50 Q104 54 96 66 M108 54 Q106 60 110 64" fill="none" stroke="#5A3A2A" stroke-width="2.2" stroke-linecap="round"/>`+sak(100,62,6)+sak(110,56,5)+sak(116,64,5.4)+sak(94,70,4.6)+
  `<g fill="#FFC2D4" opacity=".9"><ellipse cx="44" cy="30" rx="1.4" ry=".9"/><ellipse cx="60" cy="40" rx="1.2" ry=".8"/><ellipse cx="8" cy="30" rx="1.4" ry=".9"/></g>`);

/* ROME: Colosseum tiers with arches and a broken top */
const tier=(y,h,n,c)=>{let a='';for(let i=0;i<n;i++){const x=1.6+i*(46/n);a+=`<path d="M${x.toFixed(1)} ${y+h-1} v-${(h*.55).toFixed(1)} a${(46/n*.34).toFixed(2)} ${(46/n*.34).toFixed(2)} 0 0 1 ${(46/n*.68).toFixed(2)} 0 v${(h*.55).toFixed(1)} z" fill="${c}"/>`}return a};
const colo=`<path d="M0 100 V54 Q10 50 22 49 L30 52 L38 50 Q44 51 48 53 V100 Z" fill="#E7BC84" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/><rect x="36" y="50" width="12" height="50" fill="#B98A52" opacity=".35"/>`+
  `<path d="M0 66 Q22 61 48 64 M0 78 Q22 73 48 76 M0 90 Q22 86 48 88" fill="none" stroke="${OL}" stroke-width="1.2"/>`+tier(54,12,6,'#8A5A30')+tier(66,12,6,'#7A4A24')+tier(78,12,6,'#6B3E1C')+tier(90,10,6,'#5A321A');
const rome=BGG(g('rs','#8FC4EE','#D6ECF8','#FBEBD2')+g('rg','#D8C49A','#B9A274'),
  `<rect width="120" height="120" fill="${U('rs')}"/>`+cloud(70,16,1.1)+bird(56,28,1)+
  `<path d="M60 100 V88 l4 -4 l4 4 V100 M96 100 V82 h3 V74 h2 V82 h3 V100" fill="#B8A88A" opacity=".8"/>`+
  `<path d="M104 100 c-1 -10 0 -22 2 -30 c-4 -2 -6 -6 -4 -10 c2 -6 10 -6 12 0 c2 4 0 8 -4 10 c2 8 3 20 2 30z" fill="#4E7A3A" opacity=".9"/>`+colo+
  `<path d="M0 100 Q40 95 70 99 T120 97 V120 H0Z" fill="${U('rg')}" stroke="${OL}" stroke-width="2"/>`);

/* SYDNEY: opera shells with tiles, harbour bridge arch */
const shell=(x,y,w,h,s)=>`<path d="M${x} ${y} Q${x+w*.1} ${y-h*.8} ${x+w} ${y-h} Q${x+w*.62} ${y-h*.4} ${x+w*.8} ${y} Z" fill="#FFFDF6" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/><path d="M${x+w*.2} ${y} Q${x+w*.32} ${y-h*.6} ${x+w*.86} ${y-h*.9} M${x+w*.45} ${y} Q${x+w*.5} ${y-h*.5} ${x+w*.9} ${y-h*.8}" fill="none" stroke="#D8D2C4" stroke-width=".7"/><path d="M${x+w*.62} ${y-h*.4} Q${x+w*.7} ${y-h*.2} ${x+w*.8} ${y} L${x+w*.66} ${y} Z" fill="#CFC8B6"/>`;
const sydney=BGG(g('ss','#78B7EA','#C7E4F7','#FCE6CC')+g('sw','#3F8FD8','#2766A8'),
  `<rect width="120" height="120" fill="${U('ss')}"/>`+cloud(60,14,1.1)+bird(40,24,1)+
  `<path d="M64 94 Q92 48 124 94" fill="none" stroke="${OL}" stroke-width="5.4"/><path d="M64 94 Q92 48 124 94" fill="none" stroke="#8C97A8" stroke-width="3.4"/><path d="M68 90 Q92 58 120 90" fill="none" stroke="#8C97A8" stroke-width="1.4"/>`+
  [72,78,84,90,96,102,108,114].map(x=>`<path d="M${x} ${Math.max(71,94-((x-94)*(x-94))*-.0)+0} V94" stroke="#7A8596" stroke-width=".8"/>`).join('')+`<path d="M60 86 H124" stroke="${OL}" stroke-width="2.4"/><path d="M60 86 H124" stroke="#8C97A8" stroke-width="1.2"/>`+
  `<path d="M0 94 H120 V120 H0Z" fill="${U('sw')}" stroke="${OL}" stroke-width="2"/>`+
  `<path d="M0 90 H46 V95 H0 Z" fill="#D8C8A8" stroke="${OL}" stroke-width="1.3"/>`+shell(2,90,18,30)+shell(15,90,18,26)+shell(28,90,14,20)+
  `<path d="M2 102 q6 -2 12 0 M30 108 q8 -2 16 0 M80 104 q8 -2 16 0" fill="none" stroke="#9FD0FF" stroke-width="1.2" stroke-linecap="round"/>`);

/* ARMENIA: Ararat (Masis and Sis) with Khor Virap in front; smooth slopes, Armenian drum-and-cone church */
const khor=(()=>{const st='#E2BE92',sd='#B98E62';
  let bricks='';for(let y=88;y<98;y+=3)bricks+=`M0 ${y} H38 `;for(let y=76;y<88;y+=3)bricks+=`M9 ${y} H29 `;
  return `<g>`+
  `<path d="M0 86 H38 V100 H0 Z" fill="${st}" stroke="${OL}" stroke-width="1.4"/>`+
  `<path d="M0 86 v-2 h3 v2 h3 v-2 h3 v2 h3 v-2 h3 v2 M26 86 v-2 h3 v2 h3 v-2 h3 v2 h3 v-2" fill="none" stroke="${OL}" stroke-width="1"/>`+
  `<path d="M31 100 V80 Q35 77 39 80 V100 Z" fill="${st}" stroke="${OL}" stroke-width="1.3"/><path d="M35 100 V78.2 Q37.4 78.4 39 80 V100 Z" fill="${sd}" opacity=".5"/>`+
  `<path d="M9 88 V74 H29 V88 Z" fill="${st}" stroke="${OL}" stroke-width="1.4"/><path d="M22 74 H29 V88 H22 Z" fill="${sd}" opacity=".55"/>`+
  `<path d="M7.6 74.4 L19 68.6 L30.4 74.4 Z" fill="#C99B6C" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/><path d="M19 68.6 L30.4 74.4 H22 Z" fill="${sd}" opacity=".6"/>`+
  `<path d="M14.6 69.6 V60.4 H23.4 V69.6" fill="${st}" stroke="${OL}" stroke-width="1.3"/><path d="M20.4 60.4 H23.4 V69.6 H20.4 Z" fill="${sd}" opacity=".55"/>`+
  `<path d="M16.6 67.4 v-3.6 a.9 .9 0 0 1 1.8 0 v3.6 M20 67.4 v-3.6 a.9 .9 0 0 1 1.8 0 v3.6" fill="#5A3A22"/>`+
  `<path d="M13.6 60.6 L19 50.6 L24.4 60.6 Z" fill="#C99B6C" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/><path d="M19 50.6 L24.4 60.6 H20.4 Z" fill="${sd}" opacity=".6"/>`+
  `<path d="M19 50.6 V45.4 M17.2 47.2 H20.8" stroke="${OL}" stroke-width="1.1" stroke-linecap="round"/>`+
  `<path d="M16.4 88 v-6 a2.6 2.6 0 0 1 5.2 0 v6 Z" fill="#6B4226" stroke="${OL}" stroke-width=".9"/><path d="M11.6 80 v-2.6 a.9 .9 0 0 1 1.8 0 V80 M24.6 80 v-2.6 a.9 .9 0 0 1 1.8 0 V80" fill="#5A3A22"/>`+
  `<path d="${bricks}" stroke="${sd}" stroke-width=".5" opacity=".7"/></g>`})();
const ararat=BGG(g('as','#F6B37E','#FBD9B4','#FDF0DC')+g('am','#AE93C0','#7A669A')+g('ag','#B9C77A','#8FA556'),
  `<rect width="120" height="120" fill="${U('as')}"/>`+cloud(78,14,1)+bird(58,24,1)+bird(64,20,.8)+
  `<path d="M82 98 C94 84 103 70 108.6 62.4 C110.4 60 113.6 60 115.4 62.4 C121 70 130 84 142 98 Z" fill="${U('am')}" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>`+
  `<path d="M104.4 68 C106 65.6 107.4 63.8 108.6 62.4 C110.4 60 113.6 60 115.4 62.4 C116.8 64 118.2 66 119.6 68.2 C117.8 67 116.2 68.6 114.6 67.6 C113 68.8 111 67.2 109.4 68.4 C107.8 67.2 106 68.8 104.4 68 Z" fill="#FFFFFF" stroke="${OL}" stroke-width="1"/>`+
  `<path d="M-34 98 C-6 78 8 54 18.4 40.4 C21.6 36.4 28.4 36.4 31.6 40.4 C44 54 64 78 92 98 Z" fill="${U('am')}" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`+
  `<path d="M28 37.6 C30 38.4 31 39.4 31.6 40.4 C44 54 64 78 92 98 H62 C50 76 40 56 28 37.6 Z" fill="#4E3F70" opacity=".28"/>`+
  `<path d="M8.4 53 C11.6 48.6 15 44.4 18.4 40.4 C21.6 36.4 28.4 36.4 31.6 40.4 C35.4 44.6 39 48.8 42.4 53 C39.6 51.4 37.4 54.2 34.6 52.4 C32 54.6 29 51.6 26.4 53.6 C23.6 51.6 20.6 54.4 18 52.4 C15 54.2 11.6 51.4 8.4 53 Z" fill="#FFFFFF" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`+
  `<path d="M28.6 37.8 C30.2 38.6 31 39.4 31.6 40.4 C35.4 44.6 39 48.8 42.4 53 C39.6 51.4 37.4 54.2 34.6 52.4 C34 47 31.6 42 28.6 37.8 Z" fill="#DCD6EA"/>`+
  `<path d="M0 98 Q30 91 60 95 T120 93 V120 H0Z" fill="${U('ag')}" stroke="${OL}" stroke-width="2"/>`+khor);
/* BELGRADE (Narek 2026-12-03, no St. Sava temple): Kalemegdan wall, the Pobednik on his column, Sahat kula clock tower, Gardos tower across the confluence of the Sava and the Danube */
const belgrade=(()=>{const W=`stroke="${OL}" stroke-width="1.1" stroke-linejoin="round"`,w=n=>`stroke="${OL}" stroke-width="${n}" stroke-linejoin="round"`,ST='#E6D3AE',SD='#C4AC82',SL='#F3E6CB',MO='#B39A6E';
 /* stone wall: staggered blocks, coping, merlons, gate, grass at the foot */
 let blocks='';for(let r=0;r<5;r++){const y=76+r*3.8;blocks+=`<path d="M-2 ${y} H${(45.2+r*.85).toFixed(1)}" stroke="${MO}" stroke-width=".55"/>`;for(let x=(r%2?1.5:4.5);x<44+r;x+=6)blocks+=`<path d="M${x} ${y} v3.8" stroke="${MO}" stroke-width=".55"/>`}
 const wall=`<path d="M-2 95 V74.6 H44.8 L49.6 95 Z" fill="${ST}" ${W}/>`+blocks+`<path d="M39.6 74.6 H44.8 L49.6 95 H42.2 Z" fill="${SD}" opacity=".75"/>`+
  `<path d="M-2 74.6 H44.8 V76.4 H-2 Z" fill="${SD}" ${w(1)}/>`+
  [0,5,10,15,20,25,30,35,40].map(x=>`<path d="M${x} 74.6 V71 H${x+3} V74.6" fill="${ST}" ${w(1)}/><path d="M${x+2.1} 71.4 V74.4" stroke="${SD}" stroke-width=".7"/>`).join('')+
  `<path d="M4.6 95 V87.4 Q8.6 82.4 12.6 87.4 V95 Z" fill="${SD}" ${W}/><path d="M6 95 V88 Q8.6 84.6 11.2 88 V95 Z" fill="#5E4A33"/><path d="M3.6 87.6 Q8.6 81 13.6 87.6" fill="none" stroke="${OL}" stroke-width="1"/>`+
  `<path d="M-2 95 Q10 92.8 24 94 T50 94.6 V96 H-2 Z" fill="#7DB35A" ${w(.9)}/>`;
 /* the Victor on his Doric column */
 const fig=`<g transform="translate(14 26.6) scale(1.5)" fill="url(#bz§)" ${w(.42)}>`+
  `<path d="M-1.9 -4.8 L-2.3 .3" stroke="#E4E9EC" stroke-width=".55" stroke-linecap="round"/><path d="M-2.6 -4.6 H-1.3" stroke="${OL}" stroke-width=".4" stroke-linecap="round"/>`+
  `<path d="M-1.6 0 L-1.2 -2.6 L-1.1 -5.2 H1.1 L1.3 -2.6 L1.7 0 H.6 L.35 -2.9 L0 -4.4 L-.35 -2.9 L-.6 0 Z"/>`+
  `<path d="M-1.2 -5 L-1.5 -8.2 Q-1.6 -8.9 -.8 -9 H.8 Q1.6 -8.9 1.5 -8.2 L1.2 -5 Z"/>`+
  `<path d="M-1.4 -8.6 L-2.2 -6.2 L-2.1 -4.7 L-1.5 -4.8 L-1.4 -6.1 L-.9 -7.8 Z"/><path d="M1.3 -8.7 L2.6 -7.4 L3.9 -7.7 L3.8 -8.2 L2.8 -8.1 L1.7 -9.1 Z"/>`+
  `<path d="M-.4 -9 V-9.7 H.4 V-9 Z"/><circle cx="0" cy="-10.6" r="1.05"/>`+
  `<path d="M4.1 -9.1 Q3.1 -10.6 2.5 -11.6 Q3.9 -11 4.5 -9.6 Z M4.5 -9.4 Q5.4 -11 6.6 -11.4 Q6 -10 4.8 -8.9 Z"/><ellipse cx="4.35" cy="-8.75" rx=".55" ry=".85"/><circle cx="4.45" cy="-9.75" r=".42"/><path d="M4.8 -9.8 l.35 .15 l-.3 .2" fill="#E0B23A" stroke-width=".2"/>`+
  `<path d="M-.6 -8.4 Q0 -7.6 .5 -6" fill="none" stroke="#8DB8A6" stroke-width=".3"/></g>`;
 const col=`<path d="M8.4 74.6 V64.6 H19.6 V74.6 Z" fill="${SL}" ${W}/><path d="M16.8 64.6 H19.6 V74.6 H16.8 Z" fill="${SD}" opacity=".55"/><rect x="10.6" y="67" width="6.8" height="5" rx=".6" fill="${SD}" ${w(.7)}/>`+
  `<path d="M7.8 64.6 H20.2 V62.6 H7.8 Z M9.6 62.6 H18.4 V60.8 H9.6 Z" fill="${ST}" ${w(1)}/>`+
  `<path d="M11.8 60.8 L12.1 31.4 H15.9 L16.2 60.8 Z" fill="${SL}" ${W}/><path d="M13.3 31.8 L13.2 60.4 M14.7 31.8 L14.8 60.4" stroke="${MO}" stroke-width=".5"/><path d="M15.2 31.4 H15.9 L16.2 60.8 H15.3 Z" fill="${SD}" opacity=".6"/>`+
  `<path d="M11.6 31.4 Q14 29.4 16.4 31.4 Z" fill="${ST}" ${w(.9)}/><path d="M10.9 29.8 H17.1 V28.4 H10.9 Z" fill="${SL}" ${w(.9)}/><path d="M12.2 28.4 H15.8 V26.6 H12.2 Z" fill="${SD}" ${w(.9)}/>`+fig;
 /* Sahat kula: stone tower, clock storey, baroque dome and lantern */
 const q=[53,57,61,65,69].map(y=>`<rect x="28.6" y="${y}" width="1.6" height="2" fill="${SL}"/><rect x="35.8" y="${y+2}" width="1.6" height="2" fill="${SD}"/>`).join('');
 const kula=`<path d="M28.4 74.6 V51 H37.6 V74.6 Z" fill="#EEE0C2" ${W}/>`+q+`<path d="M35.2 51 H37.6 V74.6 H35.2 Z" fill="${SD}" opacity=".5"/>`+
  `<path d="M31.4 72 V65.4 Q33 63 34.6 65.4 V72 Z M31.8 59.6 V56 Q33 54.4 34.2 56 V59.6 Z" fill="#6B5539" ${w(.9)}/>`+
  `<path d="M27.6 51 H38.4 V49.4 H27.6 Z" fill="${SD}" ${w(1)}/><path d="M29 49.4 V43.6 H37 V49.4 Z" fill="#F4EAD2" ${w(1)}/><circle cx="33" cy="46.5" r="2.2" fill="#FFFDF4" ${w(.9)}/><path d="M33 46.5 V45 M33 46.5 L34 47" stroke="${OL}" stroke-width=".55" stroke-linecap="round"/>`+
  `<path d="M28.4 43.6 H37.6 V42.4 H28.4 Z" fill="${SD}" ${w(.9)}/><path d="M28.9 42.4 C28.9 39 30.8 37.4 33 36.6 C35.2 37.4 37.1 39 37.1 42.4 Z" fill="url(#bd§)" ${w(1)}/><path d="M33 36.6 C35.2 37.4 37.1 39 37.1 42.4 H35.4 C35.3 39.6 34.4 37.8 33 36.6 Z" fill="#2F5A48" opacity=".45"/>`+
  `<path d="M31.9 36.8 V34.2 H34.1 V36.8 Z" fill="#F4EAD2" ${w(.8)}/><path d="M31.5 34.2 Q33 32 34.5 34.2 Z" fill="#5E8C74" ${w(.8)}/><path d="M33 32.6 V30" stroke="${OL}" stroke-width=".8" stroke-linecap="round"/><circle cx="33" cy="29.6" r=".85" fill="#E8B83A" stroke="${OL}" stroke-width=".55"/>`;
 const trees=`<path d="M41 75 V70" stroke="#5A3E2A" stroke-width="1.2"/><circle cx="43.4" cy="68.6" r="4.4" fill="#6FA552" ${w(1)}/><circle cx="49.6" cy="71.4" r="4.6" fill="#5E9446" ${w(1)}/><circle cx="42.4" cy="67.4" r="1.6" fill="#8CC46A"/><circle cx="48.6" cy="70" r="1.6" fill="#7AB35A"/>`;
 const gardos=`<path d="M84 96 Q100 87.6 124 89.6 V100 H84 Z" fill="#8FB36A" ${W}/><path d="M101 91 V75.6 H107 V91 Z" fill="#C9744C" ${W}/><path d="M105.2 75.6 H107 V91 H105.2 Z" fill="#9A4A34" opacity=".5"/><path d="M100.4 75.6 L104 67.6 L107.6 75.6 Z" fill="#9A4A34" ${W}/><path d="M102.8 79.4 v2.6 h2.4 v-2.6 q-1.2 -1.4 -2.4 0z M102.8 84.6 v2.6 h2.4 v-2.6 q-1.2 -1.4 -2.4 0z" fill="#6B3426"/><path d="M104 67.6 V64.8" stroke="${OL}" stroke-width=".8" stroke-linecap="round"/>`+
  `<path d="M89.6 92.4 h5.4 v3 h-5.4z M110 91.2 h6.4 v4 h-6.4z" fill="#F0D7B6" stroke="${OL}" stroke-width=".7"/><path d="M89.2 92.4 l3.1 -2.4 l3.1 2.4 M109.6 91.2 l3.6 -2.6 l3.6 2.6" fill="#C9744C" stroke="${OL}" stroke-width=".7" stroke-linejoin="round"/>`;
 return BGG(g('bs','#8FB5E4','#E6CDD6','#FFE4C4')+g('bw','#5B9BD6','#2F6AA6')+g('bv','#80BBAA','#4F8E82')+g('bz','#5E8F7A','#2E5446')+g('bd','#7FAE94','#4E7E66'),
  `<rect width="120" height="120" fill="${U('bs')}"/><circle cx="76" cy="80" r="12" fill="#FFE2A0" opacity=".6"/><circle cx="76" cy="80" r="8" fill="#FFD27A"/>`+cloud(54,14,1.1)+cloud(92,32,.8,.85)+bird(60,40,1)+bird(70,34,.8)+gardos+
  `<path d="M-2 95 H124 V122 H-2 Z" fill="${U('bw')}" stroke="${OL}" stroke-width="2"/><path d="M-2 96.6 Q26 98.6 60 108 L60 122 H-2 Z" fill="${U('bv')}" opacity=".85"/><path d="M60 108 Q30 99.6 -2 96.6" fill="none" stroke="#CDEAF5" stroke-width="1" stroke-linecap="round"/>`+
  `<path d="M70 103 h12 M94 100 h10 M16 106 h10 M30 112 h12" stroke="#CDEAF5" stroke-width="1.2" stroke-linecap="round"/>`+trees+wall+kula+col)})();

window.BG2={bg_paris:paris,bg_egypt:egypt,bg_china:china,bg_nyc:nyc,bg_london:london,bg_japan:japan,bg_rome:rome,bg_sydney:sydney,bg_ararat:ararat,bg_belgrade:belgrade};
})();
Object.assign(BG,BG2);

/* costumes: famous characters as crows, told by a few clues rather than a portrait */
const COSTUME={
 photographer:{cap:1,svg:`<path d="M58 24 Q57 8 74.5 7 Q92 8 91 24 Z" fill="#6B6F7A" ${sw(2.2)}/><path d="M66 9.6 Q74.5 14 83 9.6" fill="none" stroke="#454852" stroke-width="1.6" stroke-linecap="round"/><path d="M84 9 Q90 12 90.6 22 L85 22 Q86 14 84 9 Z" fill="#454852" opacity=".5"/>`+
  `<path d="M57.8 18.6 Q74.5 15.6 91.2 18.6 L91 24 Q74.5 21 58 24 Z" fill="#26242E" ${sw(1.6)}/>`+
  `<g transform="rotate(-10 67 15)"><rect x="60.4" y="10.6" width="15" height="7.4" rx="1" fill="#FFF8EC" ${sw(1.2)}/><text x="61.6" y="15.8" font-family="Nunito,sans-serif" font-weight="800" font-size="3.5" fill="#D6245F">PRESS</text></g>`+
  `<path d="M46 24.6 Q74.5 18.6 103 24.6 Q105.4 27.8 101 29 Q74.5 24.2 48 29 Q43.6 27.8 46 24.6 Z" fill="#6B6F7A" ${sw(2.2)}/>`+
  ``,low:`<path d="M60 57 Q62 64 66 67 M90 56 Q89 63 85 67" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M60 57 Q62 64 66 67 M90 56 Q89 63 85 67" fill="none" stroke="#D6245F" stroke-width="2.4" stroke-linecap="round"/>`+
  `<rect x="63" y="66" width="25" height="15" rx="3" fill="#2E2C36" ${sw(2)}/><rect x="63" y="66" width="25" height="4" rx="1.5" fill="#55525F"/><rect x="66" y="62.6" width="7" height="4" rx="1" fill="#2E2C36" ${sw(1.6)}/><rect x="80" y="63.6" width="5" height="3" rx="1" fill="#FFF4DC" ${sw(1.2)}/>`+
  `<circle cx="75.5" cy="74" r="6.2" fill="#55525F" ${sw(1.8)}/><circle cx="75.5" cy="74" r="3.8" fill="#1B2A55" ${sw(1.2)}/><circle cx="74.2" cy="72.6" r="1.2" fill="#9FD0FF"/><circle cx="84.6" cy="70" r="1" fill="#E8344F"/>`+
  `<path d="M88 58 l1.2 3 3.2 .3-2.4 2 .8 3.1-2.8-1.7-2.8 1.7.8-3.1-2.4-2 3.2-.3z" fill="#FFE680" ${sw(1)}/>`},
 detective:{cap:1,svg:`<path d="M53 31 Q52 13 73 11 Q94 13 93 31 Z" fill="#B98A52" ${sw(2.2)}/><path d="M61 14 L62 30 M72 11 L72 30 M83 13 L82 30 M54 22 Q73 18 92 22" stroke="#7A4A2A" stroke-width="1.5" fill="none"/><path d="M54 29 Q46 30 43 35 Q52 36 59 32 Z" fill="#B98A52" ${sw(2)}/><path d="M91 29 Q99 29 102 34 Q94 35 87 32 Z" fill="#B98A52" ${sw(2)}/><path d="M72 11 q-6-5-9-1 q3 4 9 1 q6-5 9-1 q-3 4-9 1z" fill="#7A4A2A" ${sw(1.4)}/><circle cx="35" cy="57" r="2.6" fill="#E8E2D4" ${sw(1)}/><circle cx="31" cy="50" r="3.4" fill="#E8E2D4" ${sw(1)}/>`,low:`<path d="M50 60 Q46 65 41 67" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 60 Q46 65 41 67" stroke="#5A3A2A" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M32 63 h10 v6 q0 5-5 5 q-5 0-5-5z" fill="#7A4A2A" ${sw(1.8)}/>`},
 professor:{cap:1,svg:()=>blob([[55,27,6],[60,18,6.5],[70,13,7],[81,13,6.5],[90,19,6],[94,28,5],[51,34,4.5]],'#F2EEE4')+`<rect x="95" y="24" width="22" height="15" rx="3" fill="#1E5A3A" ${sw(2)}/><text x="106" y="34.5" text-anchor="middle" font-family="Gochi Hand,cursive" font-size="7" fill="#FFF4DC">E=mc²</text>`},
 painter:{cap:1,svg:`<path d="M55 25 Q58 11 76 11 Q94 12 91 24 Q73 19 55 25Z" fill="#C8102E" ${sw(2)}/><path d="M76 11 l1-4" ${sw(2.4)}/><path d="M97 38 Q105 30 113 36 Q115 44 111 50 Q109 58 105 54 Q101 50 99 46 Z" fill="#FFE38A" ${sw(2)}/><path d="M105 40 v5 l3 2" fill="none" ${sw(1.4)}/>`,low:`<path d="M65 49 Q54 50 48 45 Q44 39 49 35 M66 49 Q76 52 82 46 Q86 40 82 36" fill="none" stroke="#FFF4DC" stroke-width="5.4" stroke-linecap="round"/><path d="M65 49 Q54 50 48 45 Q44 39 49 35 M66 49 Q76 52 82 46 Q86 40 82 36" fill="none" stroke="${OL}" stroke-width="2.8" stroke-linecap="round"/>`},
 rocker:{cap:1,svg:`<g transform="translate(0 .5)">${HAT.crown}</g><path d="M98 76 L107 34" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M98 76 L107 34" stroke="#C9C6DA" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="108" cy="30" rx="5.5" ry="6.5" fill="#4E4B63" ${sw(2)}/><path d="M104 28 h8 M104 32 h8" stroke="#C9C6DA" stroke-width="1"/>`},
 pirate:{cap:1,svg:`<path d="M48 29 Q55 12 73 15 Q91 12 98 29 Q85 22 73 26 Q61 22 48 29Z" fill="#14132B" ${sw(2)}/><path d="M52 27 Q62 21 73 24 Q84 21 94 27" fill="none" stroke="#FFC400" stroke-width="1.6"/><circle cx="73" cy="19" r="2.6" fill="#FFF4DC"/><path d="M58 30 L90 26" ${sw(1.6)}/><ellipse cx="64.5" cy="35" rx="7.4" ry="8.4" fill="#14132B" ${sw(1.6)}/>`},
 poet:{cap:0,svg:()=>`<g transform="translate(103 46) rotate(24) scale(.72) translate(-38 -90)">${HAND.quill}</g>`,low:()=>NECK.bowtie.replace(/#D6245F/g,'#6A2A7A').replace(/#F0507F/g,'#8E4AA0').replace(/#9E1543/g,'#4A1A55')}
};
const TREE={
 oak:TRUNK('#7A4A2A')+blob(CROWN,'#4E9A4A','#7CC26A')+BRANCH,
 pine:TRUNK('#6A3E22')+tri(PINE,'#2F6B45')+BRANCH,
 birch:`<path d="M52 120 L55 60 Q60 52 65 60 L68 120 Z" fill="#F4F1E8" ${sw(2)}/><path d="M55 76 h5 M60 88 h6 M54 100 h5" stroke="${OL}" stroke-width="2.4"/>`+blob(CROWN,'#B9D35A','#E2EE8A')+BRANCH,
 maple:TRUNK('#6A3E22')+blob(CROWN,'#E8812A','#F7B24A')+`<path d="M30 30 l3 3 M88 30 l-3 3 M46 54 l2 3 M74 52 l-2 3" stroke="#C0392B" stroke-width="3" stroke-linecap="round"/>`+BRANCH,
 apple:TRUNK('#7A4A2A')+blob(CROWN,'#4E9A4A','#7CC26A')+[[22,48],[44,30],[90,30],[100,54],[34,70],[86,70],[16,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.2" fill="#D6245F" ${sw(1.4)}/>`).join('')+BRANCH,
 cherry:TRUNK('#5A3A2A')+blob(CROWN,'#F4A6C0','#FFD3E2')+[[20,34],[50,16],[72,14],[98,30],[30,60],[92,58],[108,66],[14,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/>`).join('')+BRANCH,
 palm:`<path d="M58 120 Q52 80 62 30 L68 30 Q60 80 66 120 Z" fill="#A9773E" ${sw(2)}/><path d="M57 100 h8 M56 84 h8 M57 68 h7 M59 52 h6" stroke="${OL}" stroke-width="1.4"/>`+['M64 28 Q40 10 8 26 Q36 22 62 32','M64 28 Q36 30 16 58 Q38 40 62 32','M66 28 Q86 8 116 22 Q90 20 68 32','M66 28 Q94 30 110 58 Q88 40 68 32','M64 28 Q62 6 74 -2 Q68 14 66 30'].map(d=>`<path d="${d}" fill="#3E9A4A" ${sw(2)}/>`).join('')+`<circle cx="60" cy="34" r="3.6" fill="#8C5A2B" ${sw(1.4)}/><circle cx="68" cy="35" r="3.6" fill="#8C5A2B" ${sw(1.4)}/>`+BRANCH,
 snowfir:TRUNK('#6A3E22')+tri(PINE,'#2F6B45')+['34,36 86,36 80,30 70,34 60,28 50,34 40,30','24,58 96,58 88,51 76,56 64,50 52,56 38,50','14,84 106,84 96,76 82,82 68,74 54,82 38,74 24,80'].map(t=>`<polygon points="${t}" fill="#fff" ${sw(1.6)}/>`).join('')+[[14,20],[100,14],[106,40],[8,46],[30,10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff" ${sw(1)}/>`).join('')+BRANCH
};
const LENS=(k,cx,cy,r)=>{
  if(k==='circle')return `M${cx-r} ${cy} a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  if(k==='square'){const w=r*1.05,h=r*.9,q=r*.38;return `M${cx-w+q} ${cy-h} H${cx+w-q} Q${cx+w} ${cy-h} ${cx+w} ${cy-h+q} V${cy+h-q} Q${cx+w} ${cy+h} ${cx+w-q} ${cy+h} H${cx-w+q} Q${cx-w} ${cy+h} ${cx-w} ${cy+h-q} V${cy-h+q} Q${cx-w} ${cy-h} ${cx-w+q} ${cy-h}Z`}
  if(k==='heart')return `M${cx} ${cy+r*.95} C${cx-r*1.5} ${cy+r*.05} ${cx-r*.95} ${cy-r*1.2} ${cx} ${cy-r*.4} C${cx+r*.95} ${cy-r*1.2} ${cx+r*1.5} ${cy+r*.05} ${cx} ${cy+r*.95}Z`;
  if(k==='star'){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.55:r*1.08;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)+' '}return d+'Z'}
  if(k==='aviator')return `M${cx-r} ${cy-r*.55} Q${cx} ${cy-r*.95} ${cx+r} ${cy-r*.55} Q${cx+r*1.05} ${cy+r*.85} ${cx+r*.1} ${cy+r*.95} Q${cx-r*1.1} ${cy+r*.9} ${cx-r} ${cy-r*.55}Z`;
};
/* Faces (2026-12-03): shop slot "face", changes only the eyes. Eyes sit at (64.4,34.6) small and (79.8,33.8) big. */
const FCR='#FFF8EC';
const fArc=(d,w)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w+2.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${FCR}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fEye=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${FCR}" stroke="${OL}" stroke-width="1.8"/>`;
const fStar=(x,y,r,c)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(2)+' '+(y+Math.sin(a)*q).toFixed(2)}return `<path d="${p}Z" fill="${c}" stroke="${OL}" stroke-width=".9" stroke-linejoin="round"/>`};
const fHeart=(x,y,s,c)=>`<path d="M${x} ${y+s*.9} C${x-s*1.3} ${y} ${x-s*1.1} ${y-s} ${x} ${y-s*.35} C${x+s*1.1} ${y-s} ${x+s*1.3} ${y} ${x} ${y+s*.9} Z" fill="${c}" stroke="${OL}" stroke-width=".9" stroke-linejoin="round"/>`;
const BLUSH=`<ellipse cx="86" cy="45.6" rx="4.4" ry="2.6" fill="#FF6F8E" opacity=".75"/><ellipse cx="60" cy="43.8" rx="2.4" ry="1.6" fill="#FF6F8E" opacity=".6"/>`;
const FACE={
 f_happy:()=>fArc('M59.8 36.4 Q64.4 29.6 69 36.4',2.4)+fArc('M73.6 35.8 Q79.8 27.6 86 35.8',2.8)+BLUSH,
 f_wink:()=>fEye(64.4,34.6,5.8,7)+`<ellipse cx="65.4" cy="35.4" rx="3.4" ry="4" fill="${OL}"/><circle cx="66.6" cy="33.9" r="1.4" fill="#fff"/>`+fArc('M73.6 34.6 Q79.8 29.4 86 34.6',2.8)+BLUSH+fStar(92,27,3,'#FFC400'),
 f_wow:()=>fEye(64,33.6,6.6,8.2)+fEye(79.8,32.6,8.2,9.6)+`<circle cx="64.4" cy="34.2" r="2.1" fill="${OL}"/><circle cx="80.2" cy="33.4" r="2.6" fill="${OL}"/><circle cx="65.1" cy="33.4" r=".8" fill="#fff"/><circle cx="81.1" cy="32.5" r="1" fill="#fff"/>`+fArc('M59.6 22.6 Q63.6 20.4 67.6 22',1.3)+fArc('M74.6 20.8 Q79.8 18 85.4 20.4',1.4),
 f_love:()=>fEye(64.4,34.6,5.8,7)+fEye(79.8,33.8,7.2,8.1)+fHeart(64.9,35.4,3.4,'#FF3D7F')+fHeart(80.3,34.6,4.4,'#FF3D7F')+`<circle cx="63.6" cy="33.6" r=".8" fill="#fff"/><circle cx="78.6" cy="32.4" r="1" fill="#fff"/>`+BLUSH,
 f_star:()=>fEye(64.4,34.6,5.8,7)+fEye(79.8,33.8,7.2,8.1)+fStar(65,35.4,4.2,'#FFC400')+fStar(80.4,34.8,5.4,'#FFC400')+`<circle cx="66.2" cy="33.4" r=".8" fill="#fff"/><circle cx="82" cy="32.4" r="1" fill="#fff"/>`,
 f_sly:(C)=>fEye(64.4,34.6,5.8,7)+fEye(79.8,33.8,7.2,8.1)+`<ellipse cx="62.4" cy="36.6" rx="3" ry="3.4" fill="${OL}"/><ellipse cx="77.6" cy="36" rx="3.6" ry="4" fill="${OL}"/><circle cx="63.4" cy="35.4" r="1" fill="#fff"/><circle cx="78.8" cy="34.6" r="1.2" fill="#fff"/>`+
   `<path d="M57.6 33.4 Q64.4 30.2 71.4 32.4 L71.4 26 L57.6 26 Z" fill="${C}"/><path d="M57.8 33.4 Q64.4 30.4 71 32.6" fill="none" stroke="${OL}" stroke-width="2.2" stroke-linecap="round"/>`+
   `<path d="M71.6 31.4 Q79.8 28.6 88 31.8 L88 24.6 L71.6 24.6 Z" fill="${C}"/><path d="M71.8 31.6 Q79.8 28.8 87.8 32" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>`,
 f_angry:(C)=>fEye(64.4,34.6,5.8,7)+fEye(79.8,33.8,7.2,8.1)+`<ellipse cx="66" cy="36" rx="3.2" ry="3.8" fill="${OL}"/><ellipse cx="79" cy="35.4" rx="3.9" ry="4.4" fill="${OL}"/><circle cx="67" cy="34.8" r="1.1" fill="#fff"/><circle cx="80.2" cy="34" r="1.3" fill="#fff"/>`+
   `<path d="M57 26.4 L71.4 32.4 L71.4 24 L57 24 Z" fill="${C}"/><path d="M72 31.6 L88.6 25.4 L88.6 23 L72 23 Z" fill="${C}"/>`+fArc('M58.2 27 L70.4 31.8',2)+fArc('M73.2 30.8 L87.2 25.4',2.2),
 f_think:()=>fEye(64.4,34.6,5.8,7)+fEye(79.8,33.8,7.2,8.1)+`<ellipse cx="66.6" cy="31.6" rx="2.9" ry="3.3" fill="${OL}"/><ellipse cx="82.6" cy="30.2" rx="3.6" ry="4" fill="${OL}"/><circle cx="67.4" cy="30.6" r="1" fill="#fff"/><circle cx="83.6" cy="29.2" r="1.2" fill="#fff"/>`+
   fArc('M59.4 25 Q64 24 68.6 25',1.3)+fArc('M74.6 22 Q80.4 17.4 86.4 20.8',1.4)+`<circle cx="94" cy="21" r="1.4" fill="${FCR}" stroke="${OL}" stroke-width="1"/><circle cx="97.6" cy="16" r="2" fill="${FCR}" stroke="${OL}" stroke-width="1"/><circle cx="102.4" cy="10" r="2.7" fill="${FCR}" stroke="${OL}" stroke-width="1"/>`,
 f_doubt:(C)=>fEye(64.4,34.6,5.8,7)+fEye(79.8,33.8,7.2,8.1)+`<ellipse cx="62.6" cy="37" rx="2.9" ry="3.2" fill="${OL}"/><ellipse cx="78" cy="35" rx="3.9" ry="4.4" fill="${OL}"/><circle cx="63.4" cy="36" r=".9" fill="#fff"/><circle cx="79.2" cy="33.6" r="1.3" fill="#fff"/>`+
   `<path d="M57.4 33.6 L71.4 33.6 L71.4 26 L57.4 26 Z" fill="${C}"/><path d="M58 33.6 H70.8" fill="none" stroke="${OL}" stroke-width="2.2" stroke-linecap="round"/>`+fArc('M59 30.4 L69.6 30.2',1.3)+fArc('M74 22.4 Q80.6 16.6 87 21.6',1.4)
};
const GL={
 g_round:{k:'circle',f:'#8C4A1E',l:['#FFFFFF','#FFFFFF'],w:3.2},
 g_square:{k:'square',f:'#14132B',l:['#FFFFFF','#FFFFFF'],w:4.2},
 g_heart:{k:'heart',f:'#D6245F',l:['#FFE3EC','#FFE3EC'],w:3},
 g_star:{k:'star',f:'#E0A800',l:['#FFF6CC','#FFF6CC'],w:2.8},
 g_aviator:{k:'aviator',f:'#C9A100',l:['#1E2A44','#1E2A44'],w:2.4,dark:1},
 g_3d:{k:'square',f:'#F4F1E8',l:['#2F7BE0','#E8344E'],w:3.4,tint:1}
};
function glasses(id){
  const g=GL[id],F=[54,40,9.5],B=[71,38,13.5];
  const lens=([cx,cy,r],c)=>`<path d="${LENS(g.k,cx,cy,r)}" fill="${c}" stroke="${OL}" stroke-width="${g.w+2.4}" stroke-linejoin="round"/><path d="${LENS(g.k,cx,cy,r)}" fill="${c}" stroke="${g.f}" stroke-width="${g.w}" stroke-linejoin="round"/>`;
  const pup=g.dark?`<path d="M64 31 Q68 28 73 29" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/><path d="M50 36 Q52 34 55 34" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".75"/>`
   :`<circle cx="56" cy="38.5" r="2.8" fill="${OL}" opacity="${g.tint?.75:1}"/><circle cx="73" cy="35.5" r="4.4" fill="${OL}" opacity="${g.tint?.75:1}"/><circle cx="74.6" cy="33.9" r="1.5" fill="#fff"/><circle cx="56.9" cy="37.4" r=".9" fill="#fff"/>`;
  return `<path d="M61 38.5 Q62.5 36 ${B[0]-B[2]+1} 37" fill="none" stroke="${OL}" stroke-width="${g.w+2.4}" stroke-linecap="round"/><path d="M61 38.5 Q62.5 36 ${B[0]-B[2]+1} 37" fill="none" stroke="${g.f}" stroke-width="${g.w}" stroke-linecap="round"/>${lens(F,g.l[0])}${lens(B,g.l[1])}${pup}<path d="M${B[0]-6} ${B[1]-7} q3 -3 7 -2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`;
}
const NC={"head": "M74 19 C77.00 19.17 81.33 20.17 84 22 C86.67 23.83 88.83 27.00 90 30 C91.17 33.00 91.33 36.83 91 40 C90.67 43.17 87.67 46.00 88 49 C88.33 52.00 91.67 54.50 93 58 C94.33 61.50 96.00 66.00 96 70 C96.00 74.00 95.00 78.67 93 82 C91.00 85.33 87.50 88.33 84 90 C80.50 91.67 75.83 92.50 72 92 C68.17 91.50 63.67 89.50 61 87 C58.33 84.50 56.50 80.67 56 77 C55.50 73.33 57.17 68.50 58 65 C58.83 61.50 61.00 58.83 61 56 C61.00 53.17 58.83 51.00 58 48 C57.17 45.00 55.67 41.50 56 38 C56.33 34.50 58.33 29.83 60 27 C61.67 24.17 63.67 22.33 66 21 C68.33 19.67 71.00 18.83 74 19Z", "tail": "M86 80 C88.17 78.83 93.67 81.67 97 83 C100.33 84.33 104.33 86.58 106 88 C107.67 89.42 107.50 90.83 107 91.5 C106.50 92.17 103.25 91.33 103 92 C102.75 92.67 105.67 94.67 105.5 95.5 C105.33 96.33 104.08 97.17 102 97 C99.92 96.83 96.00 95.67 93 94.5 C90.00 93.33 85.17 92.42 84 90 C82.83 87.58 83.83 81.17 86 80Z", "wingR": "M86 63 C85.67 59.67 90.25 53.83 92 50 C93.75 46.17 95.42 42.75 96.5 40 C97.58 37.25 97.67 34.92 98.5 33.5 C99.33 32.08 100.58 31.12 101.5 31.5 C102.42 31.88 103.25 35.88 104 35.8 C104.75 35.72 105.08 31.80 106 31 C106.92 30.20 108.77 30.03 109.5 31 C110.23 31.97 109.72 35.93 110.4 36.8 C111.08 37.67 112.77 35.63 113.6 36.2 C114.43 36.77 115.58 37.73 115.4 40.2 C115.22 42.67 114.23 47.45 112.5 51 C110.77 54.55 108.08 58.33 105 61.5 C101.92 64.67 97.17 69.75 94 70 C90.83 70.25 86.33 66.33 86 63Z", "belly": "M63 66 C62.00 66.33 60.17 71.17 60 74 C59.83 76.83 60.33 80.67 62 83 C63.67 85.33 69.00 88.50 70 88 C71.00 87.50 68.67 82.67 68 80 C67.33 77.33 66.83 74.33 66 72 C65.17 69.67 64.00 65.67 63 66Z", "beakU": "M72 39.5 C69.80 38.90 65.50 39.25 62 40 C58.50 40.75 54.33 42.17 51 44 C47.67 45.83 44.67 48.17 42 51 C39.33 53.83 35.00 61.00 35 61 C35.00 61.00 41.50 58.00 45 57 C48.50 56.00 52.50 55.83 56 55 C59.50 54.17 63.17 53.20 66 52 C68.83 50.80 71.47 49.20 73 47.8 C74.53 46.40 75.37 44.98 75.2 43.6 C75.03 42.22 74.20 40.10 72 39.5Z", "beakL": "M37 61 C37.17 62.17 42.67 63.58 46 64 C49.33 64.42 53.67 64.25 57 63.5 C60.33 62.75 63.42 61.08 66 59.5 C68.58 57.92 70.77 55.82 72.5 54 C74.23 52.18 75.55 50.03 76.4 48.6 C77.25 47.17 77.73 45.97 77.6 45.4 C77.47 44.83 76.37 44.80 75.6 45.2 C74.83 45.60 74.60 46.67 73 47.8 C71.40 48.93 68.83 50.80 66 52 C63.17 53.20 59.50 54.17 56 55 C52.50 55.83 48.17 56.00 45 57 C41.83 58.00 36.83 59.83 37 61Z", "curl": "M74 21 C73.83 19.67 72.50 15.42 73 13 C73.50 10.58 75.17 7.67 77 6.5 C78.83 5.33 82.17 5.42 84 6 C85.83 6.58 87.67 8.50 88 10 C88.33 11.50 87.17 14.08 86 15 C84.83 15.92 82.00 16.08 81 15.5 C80.00 14.92 80.17 12.17 80 11.5", "hcone": "M62 25 C57.50 23.33 61.33 17.17 63 14 C64.67 10.83 68.33 7.50 72 6 C75.67 4.50 81.17 4.33 85 5 C88.83 5.67 92.33 7.75 95 10 C97.67 12.25 99.67 15.67 101 18.5 C102.33 21.33 103.00 27.00 103 27 C103.00 27.00 98.17 22.50 96 22 C93.83 21.50 95.67 23.50 90 24 C84.33 24.50 66.50 26.67 62 25Z", "hbrim": "M58.5 24.5 C61.42 23.25 69.42 20.75 75 20.5 C80.58 20.25 89.00 21.83 92 23 C95.00 24.17 93.00 26.17 93 27.5 C93.00 28.83 95.00 31.08 92 31 C89.00 30.92 80.42 26.92 75 27 C69.58 27.08 62.42 31.33 59.5 31.5 C56.58 31.67 57.67 29.17 57.5 28 C57.33 26.83 55.58 25.75 58.5 24.5Z", "hpom": "M103 28 m-5.4 0 a5.4 5.4 0 1 0 10.8 0 a5.4 5.4 0 1 0 -10.8 0", "farW": "M61 62 C59.90 60.57 56.00 63.73 54 65.4 C52.00 67.07 50.07 69.57 49 72 C47.93 74.43 47.50 77.50 47.6 80 C47.70 82.50 48.77 86.13 49.6 87 C50.43 87.87 51.77 84.77 52.6 85.2 C53.43 85.63 53.80 89.70 54.6 89.6 C55.40 89.50 56.40 87.20 57.4 84.6 C58.40 82.00 60.00 77.77 60.6 74 C61.20 70.23 62.10 63.43 61 62Z", "stack": "<ellipse cx=\"58\" cy=\"120\" rx=\"51\" ry=\"2\" fill=\"#EBD8AE\"/><path d=\"M12 97 L17.6 90.4 Q59 89.4 100.4 90.6 Q104.6 93.6 102 97 Q57 97.6 12 97 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M12 97 Q57 97.5 100 97 C103.4 97 103.4 101.4 100 101.4 Q57 101.80000000000001 12 101.4 L12.8 99.2 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M107 101 Q58 101.5 11 101 C7.6 101 7.6 105.2 11 105.2 Q58 105.60000000000001 107 105.2 L106.2 103.1 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M14 104.8 Q58.5 105.3 101 104.8 C104.4 104.8 104.4 108.8 101 108.8 Q58.5 109.2 14 108.8 L14.8 106.8 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M108 108.4 Q59 108.9 12 108.4 C8.6 108.4 8.6 112.4 12 112.4 Q59 112.80000000000001 108 112.4 L107.2 110.4 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M13 112 Q59 112.5 103 112 C106.4 112 106.4 116 103 116 Q59 116.4 13 116 L13.8 114 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M106 115.6 Q57 116.1 10 115.6 C6.6 115.6 6.6 119.4 10 119.4 Q57 119.80000000000001 106 119.4 L105.2 117.5 Z\" fill=\"#14100F\" stroke=\"#14100F\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M106 115.6 Q57 116.1 10 115.6 C6.6 115.6 6.6 119.4 10 119.4 Q57 119.80000000000001 106 119.4 L105.2 117.5 Z\" fill=\"#E6D6B2\"/><path d=\"M13 112 Q59 112.5 103 112 C106.4 112 106.4 116 103 116 Q59 116.4 13 116 L13.8 114 Z\" fill=\"#F1E1BC\"/><path d=\"M108 108.4 Q59 108.9 12 108.4 C8.6 108.4 8.6 112.4 12 112.4 Q59 112.80000000000001 108 112.4 L107.2 110.4 Z\" fill=\"#DCD3C1\"/><path d=\"M14 104.8 Q58.5 105.3 101 104.8 C104.4 104.8 104.4 108.8 101 108.8 Q58.5 109.2 14 108.8 L14.8 106.8 Z\" fill=\"#F6E7C6\"/><path d=\"M107 101 Q58 101.5 11 101 C7.6 101 7.6 105.2 11 105.2 Q58 105.60000000000001 107 105.2 L106.2 103.1 Z\" fill=\"#EADBB8\"/><path d=\"M12 97 Q57 97.5 100 97 C103.4 97 103.4 101.4 100 101.4 Q57 101.80000000000001 12 101.4 L12.8 99.2 Z\" fill=\"#FBEFD3\"/><path d=\"M12 97 L17.6 90.4 Q59 89.4 100.4 90.6 Q104.6 93.6 102 97 Q57 97.6 12 97 Z\" fill=\"#FBEFD3\"/><path d=\"M12 97 Q57 97.5 100 97 C103.4 97 103.4 101.4 100 101.4 Q57 101.80000000000001 12 101.4 L12.8 99.2 Z\" fill=\"none\" stroke=\"#14100F\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M107 101 Q58 101.5 11 101 C7.6 101 7.6 105.2 11 105.2 Q58 105.60000000000001 107 105.2 L106.2 103.1 Z\" fill=\"none\" stroke=\"#14100F\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M14 104.8 Q58.5 105.3 101 104.8 C104.4 104.8 104.4 108.8 101 108.8 Q58.5 109.2 14 108.8 L14.8 106.8 Z\" fill=\"none\" stroke=\"#14100F\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M108 108.4 Q59 108.9 12 108.4 C8.6 108.4 8.6 112.4 12 112.4 Q59 112.80000000000001 108 112.4 L107.2 110.4 Z\" fill=\"none\" stroke=\"#14100F\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M13 112 Q59 112.5 103 112 C106.4 112 106.4 116 103 116 Q59 116.4 13 116 L13.8 114 Z\" fill=\"none\" stroke=\"#14100F\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M106 115.6 Q57 116.1 10 115.6 C6.6 115.6 6.6 119.4 10 119.4 Q57 119.80000000000001 106 119.4 L105.2 117.5 Z\" fill=\"none\" stroke=\"#14100F\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M12.9 98.47 q4 .3 7 0 M12.9 99.93 q4 .3 7 0 M106.1 102.40 q-4 .3 -7 0 M106.1 103.80 q-4 .3 -7 0 M14.9 106.13 q4 .3 7 0 M14.9 107.47 q4 .3 7 0 M107.1 109.73 q-4 .3 -7 0 M107.1 111.07 q-4 .3 -7 0 M13.9 113.33 q4 .3 7 0 M13.9 114.67 q4 .3 7 0 M105.1 116.87 q-4 .3 -7 0 M105.1 118.13 q-4 .3 -7 0\" fill=\"none\" stroke=\"#BCA77C\" stroke-width=\".9\" stroke-linecap=\"round\"/><g transform=\"matrix(1 0 -0.88 1 17.6 90.4)\"><text x=\"3.4\" y=\"4.9\" font-family=\"UnifrakturMaguntia,serif\" font-size=\"5\" fill=\"#14100F\">The Caw</text><path d=\"M3.4 5.8 H25\" stroke=\"#14100F\" stroke-width=\".6\" stroke-linecap=\"round\"/></g>"};
const NCPAD=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c||OL}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const NCLEGS='M67 85 Q61 91 55.5 95.2 M79 85 Q82 90 84 95.2 M55.5 95.2 Q51.5 94.6 49.4 96.6 M55.5 95.2 Q53 96 52.4 99 M55.5 95.2 Q59 95.2 60.4 97.6 M84 95.2 Q80 94.6 78 96.6 M84 95.2 Q85.6 96.4 85.6 99 M84 95.2 Q88 95 89.6 97.4';
function unflipText(x,f){return f?x.replace(/<text x="([\d.]+)"/g,(m,X)=>`<text transform="matrix(-1 0 0 1 ${2*X} 0)" x="${X}"`):x}
function crowSVG(eq,o){
  eq=Object.assign({},DEFAULT_EQ,eq||{});o=o||{};eq.hand=null;
  const COS=COSTUME[eq.costume];if(COS){eq.hat=COS.cap?'_c':null;eq.eyes=null;eq.neck=null;eq.face=null}
  const [C,L]=COLORS[eq.color]||COLORS.classic;
  const snow=eq.color==='snow',sleep=o.sleep,H=eq.hat;
  const under=[NC.farW,NC.tail,NC.wingR,NC.head].map(d=>`<path d="${d}" fill="${OL}" stroke="${OL}" stroke-width="5.2" stroke-linejoin="round"/>`).join('')+(H?'':NCPAD(NC.curl,8));
  const body=`<path d="${NC.farW}" fill="${C}"/><path d="${NC.farW}" fill="${L}" opacity="${snow?.6:.45}"/><path d="${NC.tail}" fill="${C}"/><path d="${NC.wingR}" fill="${C}"/>${H?'':NCPAD(NC.curl,2.8,C)}<path d="${NC.head}" fill="${C}"/><path d="${NC.belly}" fill="${L}" opacity="${snow?.9:.35}"/>`+NCPAD('M59.6 61 C56.4 66.6 55.6 74 57.2 80 C58.4 84.4 60.2 86.8 62 87.8',1.4);
  const eyes=(!sleep&&GL[eq.eyes])?`<g transform="matrix(.906 0 0 .906 15.5 -1.64)">${glasses(eq.eyes)}</g>`
   :sleep?NCPAD('M59.4 35 Q64.4 39 69.4 35',2.2,'#FFF8EC')+NCPAD('M73.6 34.2 Q79.8 38.8 86 34.2',2.4,'#FFF8EC')
   :FACE[eq.face]?FACE[eq.face](C)
   :`<ellipse cx="64.4" cy="34.6" rx="5.8" ry="7" fill="#FFF8EC" stroke="${OL}" stroke-width="1.8"/><ellipse cx="79.8" cy="33.8" rx="7.2" ry="8.1" fill="#FFF8EC" stroke="${OL}" stroke-width="1.8"/><ellipse cx="65" cy="35.6" rx="3.4" ry="4" fill="${OL}"/><ellipse cx="80.2" cy="35" rx="4.1" ry="4.7" fill="${OL}"/><circle cx="66.2" cy="34.1" r="1.4" fill="#fff"/><circle cx="81.7" cy="33.3" r="1.7" fill="#fff"/>`;
  const beak=`<path d="${NC.beakL}" fill="#E3920A" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/><path d="${NC.beakU}" fill="#F7BE16" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/><circle cx="58.6" cy="46" r=".9" fill="${OL}"/><ellipse cx="86" cy="46" rx="3.6" ry="2.3" fill="#FF6F8E" opacity="${snow?.6:.5}"/>`;
  const hid='h'+(++HATN);const hat=HAT[H]?`<g transform="translate(0 ${GL[eq.eyes]&&!sleep?-1.5:0.5})">${HAT[H]}</g>`:'';
  const hdefs=`<defs><clipPath id="hc${hid}"><path d="${NC.head}"/></clipPath><filter id="hb${hid}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter></defs>`;
  const neck=NECK[eq.neck]||'';
  const hand=HAND[eq.hand]?`<g transform="translate(15 -2)">${HAND[eq.hand]}</g>`:'';
  const behind=eq.hand==='balloon'||eq.hand==='telescope';
  return (`<svg viewBox="0 0 120 120" aria-hidden="true">${H||COS?hdefs:''}${o.bg&&BG[eq.bg]?BG[eq.bg]:''}${TREE[eq.tree]||''}${o.flip?`<g transform="translate(7.8 12.3) scale(.87)">${NC.stack}</g><g transform="translate(120 0) scale(-1 1)">`:''}<g transform="translate(7.8 12.3) scale(.87)">${o.flip?'':NC.stack}${behind?hand:''}<path d="${NCLEGS}" fill="none" stroke="${OL}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${NCLEGS}" fill="none" stroke="#E8A33A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${under}${body}${neck}${COS&&COS.low?(typeof COS.low==='function'?COS.low():COS.low):''}${eyes}${beak}${behind?'':hand}${hat}${COS?unflipText(typeof COS.svg==='function'?COS.svg():COS.svg,o.flip):''}</g>${o.flip?'</g>':''}</svg>`).replace(/§/g,hid);
}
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
const FEATHER='<svg width="22" height="30" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 2C5 8 4 18 9 26l3 4 3-4c5-8 4-18-3-24z" fill="#2F3FE0" stroke="#14132B" stroke-width="1.6"/><path d="M12 6v24M12 12l-4-3M12 17l-5-3M12 12l4-3M12 17l5-3" stroke="#14132B" stroke-width="1.2" fill="none"/></svg>';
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
const FI='<svg class="fi" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 2C5 8 4 18 9 26l3 4 3-4c5-8 4-18-3-24z" fill="#2F3FE0" stroke="#14132B" stroke-width="1.8"/><path d="M12 6v24M12 12l-4-3M12 17l-5-3M12 12l4-3M12 17l5-3" stroke="#14132B" stroke-width="1.3" fill="none"/></svg>';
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
  if(IS.theme==='christmas'&&!$('garland').innerHTML){let g='<path d="M0 4 Q48 22 97 4 Q146 22 195 4 Q244 22 292 4 Q341 22 390 4" fill="none" stroke="#1E6B3A" stroke-width="3"/>';const C=['#C8102E','#D9A21B','#1E6B3A','#2F3FE0'];for(let k=0;k<16;k++){const x=12+k*24.4,t=(x%97.5)/97.5,y=4+36*t*(1-t);g+=`<rect x="${x-2.6}" y="${y-1.2}" width="5.2" height="4.6" rx="1" fill="#3E3C55" stroke="#14132B" stroke-width="1"/><ellipse cx="${x}" cy="${y+8.4}" rx="4" ry="5.5" fill="${C[k%4]}" stroke="#14132B" stroke-width="1.2"/>`}$('garland').innerHTML=g}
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
  $('qprize').innerHTML=FI+'<b>+'+QUIZ_F+'</b>';$('qprize').classList.toggle('got',!!passed);$('qprize').setAttribute('aria-label',_t('quizPrize',QUIZ_F));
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
  $('wallet').innerHTML=FI+D.bal+'<span style="font-family:Nunito,sans-serif;font-size:14px;font-weight:700;color:var(--muted)">'+esc(_t('wallet',D.bal))+'</span>';
  const nb=D.B.filter(b=>!b.on).sort((a,b)=>(b.v/b.m)-(a.v/a.m)||a.m-b.m)[0];
  $('nextb').textContent=nb?_t('nextb',nb.n,nb.r,nb.v,nb.m,nb.f):'';
  $('bcount').textContent=_t('bcount',D.got);
  $('bgrid').innerHTML=D.B.map(b=>`<div class="badge${b.on?'':' off'}">
    <span class="ic" style="background:${b.on?'#FFC400':'var(--card)'}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[b.id]}</svg></span>
    <b>${b.n}</b><span>${b.r}</span>
    <span class="got" style="color:var(--muted)">${_t('plusF',b.f)}</span>${b.on?`<span class="got">${_t('gotIt')}</span>`:(b.m>1?`<span class="pb"><i style="width:${b.v/b.m*100}%"></i></span><span>${_t('vOfM',b.v,b.m)}</span>`:'<span>'+_t('notYet')+'</span>')}</div>`).join('');
  const cs=[...D.countries];
  $('gsub').textContent=_t('gsub',cs.length);
  $('map').innerHTML=mapSVG(cs);
  $('clist').innerHTML=cs.map(c=>`<span>${esc(I18.country(c))}</span>`).join('');
}

function renderShop(D){
  $('purse').innerHTML=FI+D.bal;
  $('slots').innerHTML=SLOTS.map(([k,n])=>`<button role="tab" aria-selected="${k===slot}" data-slot="${k}">${esc(I18.slot(k,n))}</button>`).join('');
  $('sgrid').innerHTML=ITEMS.filter(it=>it.slot===slot&&(!it.gone||st.own.includes(it.id))).map(it=>{const own=st.own.includes(it.id),worn=st.eq[it.slot]===it.id,poor=!own&&D.bal<it.p;
    return `<button class="item${pick===it.id?' sel':''}${own?' own':''}${poor?' poor':''}" data-item="${it.id}">${crowSVG(withItem(st.eq,it),{bg:true})}<b>${esc(I18.item(it.id,it.n))}</b><span>${worn?_t('wearing'):own?_t('yours'):FI+it.p}</span></button>`}).join('');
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
const icoBell=()=>{const b=$('bell'),sv=b&&b.querySelector('svg');return sv?sv.outerHTML:''};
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
  $('welcome').innerHTML=`<div class="wel"><div class="wmast">The Caw</div><span class="wcrow">${bigCrow()}</span>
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
function openNews(preview){const w=$('welcome');const isNew=newsSeen()!==IS.id&&!(st.read[IS.id]||[]).length;if(!preview)newsMark();w.classList.add('nws');w.dataset.fresh=isNew?'1':'0';
  w.innerHTML=`<div class="wel"><div class="wmast">The Caw</div><span class="wcrow">${bigCrow()}</span><span class="nwcaw">${esc(_t('nwCaw'))}</span><h1>${esc(_t('nwH'))}</h1><p class="wtxt">${esc(_t(isNew?'nwTxt':'nwTxt2'))}</p><button type="button" class="wgo" id="nwgo">${esc(_t('nwCont'))}</button></div>`;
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
