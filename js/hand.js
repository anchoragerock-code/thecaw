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
 window.PEN={apply:apply,garland:garland,setVars:setVars};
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
