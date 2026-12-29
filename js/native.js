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
