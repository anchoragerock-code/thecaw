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
 var HW={"h-en-radiot":[321,78],"h-ru-radiot":[321,78],"h-sr-radiot":[307,78],"h-ru-what":[456,77],"h-en-what":[437,85],"h-sr-what":[431,111],"h-ru-music":[466,84],"h-en-music":[441,87],"h-sr-music":[415,80],"h-sr-about":[210,72],"h-en-about":[150,46],"h-en-badges":[221,89],"h-en-coming":[288,89],"h-en-cow":[411,77],"h-en-crow":[265,97],"h-en-feathers":[268,81],"h-en-map":[410,95],"h-en-more":[333,74],"h-en-radio":[152,46],"h-en-shop":[81,46],"h-en-shopsec":[292,95],"h-en-today":[240,46],"h-ru-about":[190,46],"h-ru-badges":[230,78],"h-ru-coming":[434,95],"h-ru-cow":[478,99],"h-ru-crow":[336,75],"h-ru-feathers":[193,76],"h-ru-map":[509,104],"h-ru-more":[507,100],"h-ru-radio":[134,46],"h-ru-shop":[156,46],"h-ru-shopsec":[509,98],"h-ru-today":[238,46],"h-sr-about":[210,72],"h-sr-badges":[235,79],"h-sr-coming":[396,79],"h-sr-cow":[390,102],"h-sr-crow":[357,88],"h-sr-feathers":[177,95],"h-sr-map":[480,100],"h-sr-more":[338,95],"h-sr-radio":[166,46],"h-sr-shop":[268,46],"h-sr-shopsec":[487,85],"h-sr-today":[247,46],"hn-en-about":[183,56],"hn-en-badges":[141,56],"hn-en-crow":[233,56],"hn-en-radio":[184,56],"hn-en-shop":[99,56],"hn-en-today":[266,51],"hn-ru-about":[232,56],"hn-ru-badges":[229,56],"hn-ru-crow":[219,56],"hn-ru-radio":[163,56],"hn-ru-shop":[190,56],"hn-ru-today":[269,52],"hn-sr-about":[227,56],"hn-sr-badges":[220,63],"hn-sr-crow":[269,52],"hn-sr-radio":[202,56],"hn-sr-shop":[268,46],"hn-sr-today":[269,50]};
 function heads(root){root=root||document;
  var L=(window.CAW_I18N&&CAW_I18N.LANG)||'en';
  root.querySelectorAll('[data-t]').forEach(function(el){var k=HK[el.dataset.t];if(!k)return;
   var tag=el.tagName,ok=tag==='H1'||tag==='H2'||(el.closest&&el.closest('.nav,#bseg'));if(!ok)return;
   var txt=el.textContent.trim();if(!txt)return;
   var f=(k[1]?'hn-':'h-')+L+'-'+k[0];
   var d=HW[f]||[200,60];
   el.innerHTML='<img class="hw" style="--w:'+d[0]+';--h:'+d[1]+'" width="'+d[0]+'" height="'+d[1]+'" src="'+U+f+'.webp" alt="'+txt.replace(/"/g,'&quot;')+'" draggable="false">';el.classList.add('hwd')})}
 function title(k,txt,tag){var L=(window.CAW_I18N&&CAW_I18N.LANG)||"en",f="h-"+L+"-"+k,d=HW[f];tag=tag||"h2";if(!d)return "<"+tag+">"+txt+"</"+tag+">";return "<"+tag+' class="hwd"><img class="hw" style="--w:'+d[0]+";--h:"+d[1]+'" width="'+d[0]+'" height="'+d[1]+'" src="'+U+f+'.webp" alt="'+String(txt).replace(/"/g,"&quot;")+'" draggable="false"></'+tag+">"}
 window.PEN={title:title,apply:apply,garland:garland,setVars:setVars,heads:heads};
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
