/* The Caw native shell (App Store / Google Play, Capacitor). Does nothing in a normal browser: window.CawNative exists only inside the app.
   What it adds: (1) every link that leaves the app opens only after the grown-up check (Apple 1.3, Google Families),
   (2) a weekly "new issue" reminder made on the device itself (no server, no tokens, nothing collected),
   (3) small vibrations for answers, rewards and the grown-up check. Plugins are read from Capacitor.Plugins, so no bundler is needed. */
(function(){
  var C=window.Capacitor;
  if(!C||!(C.isNativePlatform&&C.isNativePlatform()))return;
  var P=C.Plugins||{};
  var calm=function(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
  var N=window.CawNative={};
  N.isNative=true;

  /* ---- vibrations: tap (a finger lands), ok (right answer, reward), no (wrong answer) ---- */
  N.haptic=function(k){try{
    if(calm()||!P.Haptics)return;
    if(k==='ok')P.Haptics.notification({type:'SUCCESS'});
    else if(k==='no')P.Haptics.notification({type:'WARNING'});
    else P.Haptics.impact({style:'LIGHT'});
  }catch(e){}};

  /* ---- fresh issues without a new app version ----
     The app ships with the issues that existed when it was built. At every start it asks thecaw.app for the current data.js; if the list of issues
     (week + status) differs, the new file is saved on the phone and the app restarts once with it. Photos that are not in the app are loaded from thecaw.app.
     The saved copy is applied on the next starts before the app code runs; if it is ever older than what the app ships with, the shipped copy wins. */
  var SITE='https://thecaw.app/',DKEY='caw-remote-data';
  function sig(list){try{return (list||[]).map(function(i){return i.issue+':'+i.status}).join(',')}catch(e){return ''}}
  function sigText(t){var m=[],r=/"issue":"([^"]+)"[^{}]{0,400}?"status":"([a-z]+)"/g,x;while((x=r.exec(t)))m.push(x[1]+':'+x[2]);return m.join(',')}
  function runText(t){var el=document.createElement('script');el.textContent=t;document.head.appendChild(el);el.remove()}
  var shipped=sig(window.CAW_ISSUES),applied=shipped;
  try{var c=localStorage.getItem(DKEY);
    if(c){var cs=sigText(c);var newer=cs.split(',').filter(Boolean).pop(),old=shipped.split(',').filter(Boolean).pop();
      if(cs&&newer&&(!old||newer.split(':')[0]>=old.split(':')[0])){runText(c);applied=sig(window.CAW_ISSUES)}}}catch(e){}
  N.refreshIssues=function(){
    if(!window.fetch)return;
    var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){ctl&&ctl.abort()},15000);
    fetch(SITE+'data.js?'+Date.now(),{cache:'no-store',signal:ctl&&ctl.signal}).then(function(r){return r.ok?r.text():''}).then(function(t){
      clearTimeout(to);
      if(!t||t.indexOf('window.CAW_ISSUES')!==0)return;
      var rs=sigText(t);if(!rs||rs===applied)return;
      try{localStorage.setItem(DKEY,t)}catch(e){return}
      try{if(sessionStorage.getItem('caw-dref')===rs)return;sessionStorage.setItem('caw-dref',rs)}catch(e){}
      location.reload()}).catch(function(){})};
  /* a photo that is not inside the app is taken from the site */
  document.addEventListener('error',function(e){var im=e.target;
    if(!im||im.tagName!=='IMG'||im.dataset.cawTried)return;
    var u;try{u=new URL(im.src)}catch(_){return}
    if(u.host==='thecaw.app'||!/^\/issues\//.test(u.pathname))return;
    im.dataset.cawTried='1';im.src=SITE+u.pathname.slice(1)},true);
  if(document.readyState==='complete')N.refreshIssues();else window.addEventListener('load',N.refreshIssues);

  /* ---- weekly reminder: every Saturday 9:00 on the device's clock ---- */
  var KEY='caw-weekly',ID=7001;
  var TXT={en:['A new Caw is out!','This week\'s issue is ready to read.'],
           ru:['Вышел новый выпуск!','Свежий выпуск The Caw уже ждёт тебя.'],
           sr:['Izašao je novi broj!','Novi broj The Caw te već čeka.']};
  function words(){var l='en';try{l=(window.I18&&I18.LANG)||'en'}catch(e){}return TXT[l]||TXT.en}
  async function schedule(){var w=words();
    await P.LocalNotifications.cancel({notifications:[{id:ID}]});
    await P.LocalNotifications.schedule({notifications:[{id:ID,title:w[0],body:w[1],schedule:{on:{weekday:7,hour:9,minute:0},allowWhileIdle:true}}]})}
  N.weeklyOn=async function(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
  N.weeklyEnable=async function(){try{
    if(!P.LocalNotifications)return false;
    var r=await P.LocalNotifications.requestPermissions();
    if(!r||r.display!=='granted')return false;
    await schedule();localStorage.setItem(KEY,'1');return true}catch(e){return false}};
  N.weeklyDisable=async function(){try{await P.LocalNotifications.cancel({notifications:[{id:ID}]});localStorage.removeItem(KEY)}catch(e){}};
  /* at every start: if the reminder is on, write it again so the words follow the chosen language */
  N.weeklyRefresh=async function(){try{if(await N.weeklyOn())await schedule()}catch(e){}};

  /* ---- links that leave the app wait for the grown-up check ---- */
  function box(){var b=document.getElementById('cawout');if(b)return b;
    b=document.createElement('div');b.id='cawout';b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');
    b.style.cssText='position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(20,19,43,.55);padding:20px';
    b.innerHTML='<div style="background:var(--paper,#FFF7E3);border-radius:22px;max-width:380px;width:100%;padding:18px"><div id="cawout-g"></div><button type="button" class="btn" id="cawout-x" style="margin-top:10px"></button></div>';
    document.body.appendChild(b);
    b.querySelector('#cawout-x').onclick=function(){b.style.display='none';b.querySelector('#cawout-g').innerHTML=''};return b}
  function open(url){try{(P.Browser?P.Browser.open({url:url}):window.open(url,'_blank','noopener'))}catch(e){}}
  function outside(a){var h=a.getAttribute('href')||'';if(!/^https?:\/\//i.test(h))return false;
    try{var u=new URL(h,location.href);return u.host!==location.host&&u.host!=='thecaw.app'}catch(e){return false}}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||!outside(a))return;
    e.preventDefault();e.stopPropagation();
    var b=box(),g=b.querySelector('#cawout-g'),x=b.querySelector('#cawout-x'),url=a.href;
    var A={};try{A=I18.about()}catch(_){}
    x.textContent=(typeof _t==='function'&&_t('close'))||'OK';
    b.style.display='flex';
    window.holdGate(g,{head:'',okLabel:A.aOk||'OK',onOk:function(){b.style.display='none';open(url)}})
  },true);

  document.addEventListener('DOMContentLoaded',function(){N.weeklyRefresh()});
  if(document.readyState!=='loading')N.weeklyRefresh();
})();
