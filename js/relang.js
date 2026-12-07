/* Narek 2026-12-04: switching language must not reload the page (the radio has to keep playing).
   We keep a clean copy of the app's markup, track the window/document listeners the app adds while it boots,
   and on a language change load the new strings, swap in the clean markup and boot the app again. Audio lives in radio.js and is untouched. */
window.CAW_PRISTINE=document.getElementById('phone').outerHTML;
(function(){const L=window.CAW_L=[];
 const wa=window.addEventListener.bind(window),wr=window.removeEventListener.bind(window),da=document.addEventListener.bind(document),dr=document.removeEventListener.bind(document);
 window.addEventListener=function(t,f,o){if(window.CAW_BOOT)L.push([wr,t,f,o]);return wa(t,f,o)};
 document.addEventListener=function(t,f,o){if(window.CAW_BOOT)L.push([dr,t,f,o]);return da(t,f,o)};
 let busy=false;
 window.CAW_RELANG=function(l){if(busy)return;busy=true;
  try{if(window.CAW_SAVE)window.CAW_SAVE()}catch(e){}
  try{if(window.CAW_TEARDOWN)window.CAW_TEARDOWN()}catch(e){}
  try{const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u.pathname+u.search+u.hash)}}catch(e){}
  const s=document.createElement('script');s.src='i18n.js';
  s.onerror=()=>location.reload();
  s.onload=()=>{try{
    L.splice(0).forEach(([rm,t,f,o])=>{try{rm(t,f,o)}catch(e){}});
    const ph=document.getElementById('phone'),tmp=document.createElement('div');tmp.innerHTML=window.CAW_PRISTINE;ph.replaceWith(tmp.firstElementChild);
    // the app's code now lives in js/app.js: fetch its text (served from the service worker's copy when offline) and run it again
    fetch('js/app.js').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{
     const a=document.createElement('script');a.textContent=t;document.body.appendChild(a);a.remove();
     if(window.CawRadio&&window.CawRadio.setLang)window.CawRadio.setLang(window.CAW_I18N.LANG);
    }).catch(()=>location.reload()).then(()=>{busy=false});
   }catch(e){location.reload();busy=false}};
  document.body.appendChild(s);s.remove();
 };
})();
