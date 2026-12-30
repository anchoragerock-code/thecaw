/* Hand-drawn UI: every picture here is drawn in Recraft in the crow's pen style (img/ui/*.webp). No code-drawn imitation. */
(function(){
 var U='img/ui/';
 function img(n,c){return '<img class="'+(c||'')+'" src="'+U+n+'.webp" alt="" draggable="false">'}
 function garland(){return '<div class="garland" id="garland" aria-hidden="true"></div>'}
 function setVars(){var s=document.documentElement.style;
  var V='url(../'+U;s.setProperty('--hr-d',V+'rule-2.webp)');s.setProperty('--hr-s',V+'rule-1.webp)');
  s.setProperty('--hr-s2',V+'rule-4.webp)');s.setProperty('--hr-b',V+'rule-3.webp)');s.setProperty('--hr-v',V+'vrule.webp)')}
 function apply(){var b=document.getElementById('bell');
  if(b)b.innerHTML='<span class="bx">'+img('bell','bp')+img('bell-bow','bm')+'</span>';
  [['t-today','ni-today'],['t-badges','ni-crow'],['t-about','ni-about'],['t-radio','ni-radio']].forEach(function(p){
   var el=document.getElementById(p[0]),s=el&&el.querySelector('svg');if(s)s.outerHTML=img(p[1],'ni')})}
/* Hand-lettered headings: the words drawn in Recraft (img/ui/h-<lang>-<key>.webp, hn- = bolder for tiny sizes).
  Real reading text stays a font. The words stay in the page as alt text. */
 var HK={navToday:['today',1],navCrow:['crow',1],navAbout:['about',1],navRadio:['radio',1],navShop:['shop',1],badgesH:['badges',1],
  myCrow:['crow'],feathersH:['feathers'],mapH:['map'],comingH:['coming'],cowH:['cow'],moreIssues:['more'],shopH:['shopsec']};
 var HW={"h-en-about":[171,58],"h-en-badges":[192,67],"h-en-coming":[322,106],"h-en-cow":[459,74],"h-en-crow":[222,68],"h-en-feathers":[237,70],"h-en-map":[468,73],"h-en-more":[311,64],"h-en-radio":[161,55],"h-en-shop":[142,62],"h-en-shopsec":[307,92],"h-en-today":[276,65],"h-ru-about":[190,46],"h-ru-badges":[166,48],"h-ru-coming":[339,71],"h-ru-cow":[344,75],"h-ru-crow":[180,46],"h-ru-feathers":[137,72],"h-ru-map":[396,74],"h-ru-more":[367,74],"h-ru-radio":[134,46],"h-ru-shop":[156,46],"h-ru-shopsec":[391,75],"h-ru-today":[260,69],"h-sr-about":[241,59],"h-sr-badges":[220,63],"h-sr-coming":[310,62],"h-sr-cow":[277,85],"h-sr-crow":[339,86],"h-sr-feathers":[106,87],"h-sr-map":[326,62],"h-sr-more":[248,89],"h-sr-radio":[166,63],"h-sr-shop":[337,64],"h-sr-shopsec":[326,47],"h-sr-today":[341,91],"hn-en-about":[171,58],"hn-en-badges":[192,67],"hn-en-crow":[222,68],"hn-en-radio":[161,55],"hn-en-shop":[142,62],"hn-en-today":[276,65],"hn-ru-about":[232,56],"hn-ru-badges":[166,48],"hn-ru-crow":[219,56],"hn-ru-radio":[163,56],"hn-ru-shop":[190,56],"hn-ru-today":[260,69],"hn-sr-about":[241,59],"hn-sr-badges":[220,63],"hn-sr-crow":[339,86],"hn-sr-radio":[166,63],"hn-sr-shop":[337,64],"hn-sr-today":[341,91]};
 function heads(root){root=root||document;
  var L=(window.CAW_I18N&&CAW_I18N.LANG)||'en';
  root.querySelectorAll('[data-t]').forEach(function(el){var k=HK[el.dataset.t];if(!k)return;
   var tag=el.tagName,ok=tag==='H1'||tag==='H2'||(el.closest&&el.closest('.nav,#bseg'));if(!ok)return;
   var txt=el.textContent.trim();if(!txt)return;
   var f=(k[1]?'hn-':'h-')+L+'-'+k[0];
   var d=HW[f]||[200,60];
   el.innerHTML='<img class="hw" style="--w:'+d[0]+';--h:'+d[1]+'" width="'+d[0]+'" height="'+d[1]+'" src="'+U+f+'.webp" alt="'+txt.replace(/"/g,'&quot;')+'" draggable="false">';el.classList.add('hwd')})}
 window.PEN={apply:apply,garland:garland,setVars:setVars,heads:heads};
 setVars();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();

/* Crow animation: rare, short frame swaps (blink, wing, page turn). Skipped for reduced motion. */
(function(){
 var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
 var SEQ={b:[['b',110]],w:[['m',120],['w',380],['m',120],['a',90],['m',120],['w',380],['m',120]],t:[['t',170],['p',2200],['t',170]]};
 function stem(src){return src.replace(/\.webp(\?.*)?$/,'')}
 function wire(img){
  if(img._pen)return;img._pen=1;var s=stem(img.getAttribute('src')),orig=img.getAttribute('src'),busy=0,n=0;
  function load(k){var i=new Image();i.src=s+'-'+k+'.webp'}
  function play(name){
   if(busy||document.hidden||(RM&&RM.matches)||!img.isConnected)return;busy=1;var q=SEQ[name].slice();
   (function step(){var f=q.shift();if(!f){img.src=orig;busy=0;return}
    img.src=f[0]==='a'?orig:s+'-'+f[0]+'.webp';setTimeout(step,f[1])})()}
  function tick(){if(!img.isConnected)return;n++;var r=Math.random();
   play(n%9===0?'t':n%4===0?'w':'b');setTimeout(tick,3500+Math.random()*3500)}
  ['b','w','m','t','p'].forEach(load);setTimeout(tick,2500+Math.random()*2500)}
 function scan(root){(root.querySelectorAll?root.querySelectorAll('img.bigcrow,img.sitcrow'):[]).forEach(wire)}
 function go(){scan(document);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.matches&&n.matches('img.bigcrow,img.sitcrow'))wire(n);else scan(n)}})})}).observe(document.body,{childList:true,subtree:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
