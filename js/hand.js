/* Hand-drawn graphics (Narek 2026-12-30): the same loose pen line as the crow. Everything is built as SVG paths (no wobble filter, so text stays crisp).
   Rules, icons, the bell and the garland are generated here from small seeds; lines are stretched, never tiled, so no repeating pattern shows on a tablet. */
(function(){
var INK='#243B35';
function rnd(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function f(n){return Math.round(n*10)/10}
/* smooth closed or open curve through points (Catmull-Rom to cubic) */
function curve(p,closed){var d='M'+f(p[0][0])+' '+f(p[0][1]),n=p.length,i,a,b,c,e;
 for(i=0;i<(closed?n:n-1);i++){a=p[(i-1+n)%n];b=p[i];c=p[(i+1)%n];e=p[(i+2)%n];if(!closed){a=p[Math.max(i-1,0)];e=p[Math.min(i+2,n-1)]}
  d+='C'+f(b[0]+(c[0]-a[0])/6)+' '+f(b[1]+(c[1]-a[1])/6)+' '+f(c[0]-(e[0]-b[0])/6)+' '+f(c[1]-(e[1]-b[1])/6)+' '+f(c[0])+' '+f(c[1])}
 return d+(closed?'Z':'')}
function jit(pts,r,j){return pts.map(function(q){return[q[0]+(r()-.5)*2*j,q[1]+(r()-.5)*2*j]})}
/* a pen line: two passes, the second a little off and thinner, so it reads as sketched */
function pen(pts,seed,sw,o){o=o||{};var r=rnd(seed),j=o.j==null?.55:o.j,c=o.stroke||INK,fill=o.fill||'none',cl=!!o.closed,s='';
 s+='<path d="'+curve(jit(pts,r,j),cl)+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>';
 if(!o.single)s+='<path d="'+curve(jit(pts,r,j*1.3),cl)+'" fill="none" stroke="'+c+'" stroke-width="'+f(sw*.55)+'" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>';
 return s}
/* a ruled line as a filled ribbon: thickness drifts, the centre wanders, the ends taper */
function ribbon(w,y,th,seed,wob){var r=rnd(seed),n=Math.max(8,Math.round(w/18)),top=[],bot=[],i,x,t,cy,ph=r()*6,end;
 for(i=0;i<=n;i++){x=w*i/n;end=Math.min(1,Math.min(i,n-i)/2.2);t=th*(.72+.5*Math.sin(i*.7+ph)*.5+.25*r())*(.35+.65*end);cy=y+(wob||.9)*Math.sin(i*.45+ph)+(r()-.5)*.5;top.push([x,cy-t/2]);bot.push([x,cy+t/2])}
 return'<path d="'+curve(top)+'L'+f(bot[n][0])+' '+f(bot[n][1])+curve(bot.reverse()).replace('M','L')+'Z" fill="'+INK+'"/>'}
function svgw(w,h,body,vb){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+(vb||'0 0 '+w+' '+h)+'" preserveAspectRatio="none">'+body+'</svg>'}
function uri(s){return'url("data:image/svg+xml,'+encodeURIComponent(s)+'")'}
function rule(w,seed){return svgw(w,6,ribbon(w,3,2.2,seed,.7))}
function drule(w,seed){return svgw(w,10,ribbon(w,2.6,3,seed,.6)+ribbon(w,7.4,1.3,seed+9,.5))}
function vrule(h,seed){var r=rnd(seed),n=Math.max(6,Math.round(h/16)),a=[],b=[],i,y,t,cx,ph=r()*6;for(i=0;i<=n;i++){y=h*i/n;t=(1.3+.5*Math.sin(i*.8+ph)+.3*r())*(.4+.6*Math.min(1,Math.min(i,n-i)/2));cx=3+.7*Math.sin(i*.5+ph);a.push([cx-t/2,y]);b.push([cx+t/2,y])}
 return svgw(6,h,'<path d="'+curve(a)+'L'+f(b[n][0])+' '+f(b[n][1])+curve(b.reverse()).replace('M','L')+'Z" fill="'+INK+'"/>')}
/* icons in a 24x24 box */
var IC={
 today:function(s){return pen([[4.5,5],[19.5,4.6],[19.8,19],[4.2,19.4]],s,1.9,{closed:1})+pen([[8,9.2],[16,9]],s+1,1.7)+pen([[8,12.8],[16,13]],s+2,1.7)+pen([[8,16.5],[13,16.4]],s+3,1.7)},
 crow:function(s){return pen([[12,3],[16.4,4.6],[18.2,9],[16.4,13.4],[12,15],[7.6,13.4],[5.8,9],[7.6,4.6]],s,1.9,{closed:1})+pen([[8.4,14.2],[6,21],[12,18],[18,21],[15.6,14.2]],s+1,1.8)},
 about:function(s){return pen([[12,2.8],[17.6,4.6],[21,9.6],[20.6,15.4],[16.8,19.8],[11.4,21],[6.2,19],[3,14.2],[3.4,8.4],[7.2,4.2]],s,1.9,{closed:1})+pen([[12,11],[12.1,17.2]],s+1,1.9)+'<circle cx="12" cy="7.5" r="1.4" fill="'+INK+'"/>'},
 radio:function(s){return pen([[3.4,9.6],[20.6,9.2],[21,19.6],[3,20]],s,1.9,{closed:1})+pen([[7,9],[17.5,3.6]],s+1,1.8)+pen([[13.3,14.6],[15.5,12.3],[17.8,14.5],[15.6,16.9]],s+2,1.7,{closed:1})+pen([[6.4,13.2],[10.4,13]],s+3,1.6)+pen([[6.4,16.4],[10.4,16.5]],s+4,1.6)}
};
function icon(name,size,seed){return'<svg width="'+(size||24)+'" height="'+(size||24)+'" viewBox="0 0 24 24" fill="none" aria-hidden="true">'+IC[name](seed||3)+'</svg>'}
function bell(seed){var s=seed||5,y='#E0A82E';
 return'<svg viewBox="0 0 40 40" aria-hidden="true"><g class="bx">'+pen([[20,5.8],[27.4,10.4],[28,18],[30.6,25],[34.4,28.4],[34,31],[6.2,31],[5.8,28.4],[9.4,25],[12,18],[12.8,10.6]],s,1.9,{closed:1,fill:y})
  +pen([[6.6,29.8],[33.4,29.8]],s+1,1.7)+pen([[16.4,33.4],[20,36.6],[23.6,33.4]],s+2,1.7,{closed:1,fill:'#8A5A0B'})+pen([[14.6,12],[13.4,18]],s+3,1.5,{stroke:'#FFF4C2',single:1})+'<circle cx="20" cy="4.6" r="2.2" fill="'+y+'" stroke="'+INK+'" stroke-width="1.5"/></g>'
  +'<g class="bxm">'+pen([[20,13],[14.8,10.6],[12.4,13.6],[15.8,16.2],[20,14.6],[24.2,16.2],[27.6,13.6],[25.2,10.6]],s+4,1.5,{closed:1,fill:'#C8102E'})+'<circle cx="20" cy="13.8" r="2" fill="#E23A52" stroke="'+INK+'" stroke-width="1.3"/>'
  +pen([[10,7.4],[12.6,5.8],[15,7.6]],s+5,1.3,{closed:1,fill:'#2E8A4E'})+pen([[30,7.4],[27.4,5.8],[25,7.6]],s+6,1.3,{closed:1,fill:'#2E8A4E'})+'</g></svg>'}
/* a Christmas bulb: cap, glass, a highlight */
function bulb(x,y,col,seed){return'<g transform="translate('+f(x)+' '+f(y)+')">'+pen([[-2.6,0],[2.6,0.2],[2.4,3.4],[-2.4,3.2]],seed,1.2,{closed:1,fill:'#4D4A66',j:.25})
  +pen([[-2.4,3.2],[-4.6,6.8],[-3.4,10.6],[0,12],[3.4,10.6],[4.6,6.8],[2.4,3.2]],seed+1,1.4,{closed:1,fill:col,j:.3})+pen([[-2.4,6.4],[-2.1,9]],seed+2,1,{stroke:'#fff',single:1,j:.1})+'</g>'}
function garland(w,h){var r=rnd(11),C=['#C8102E','#D9A21B','#1E6B3A','#2F3FE0'],pts=[],n=Math.round(w/97.5),i,k,x,t,y,out='',bulbs='',m=Math.round(w/24.4);
 for(i=0;i<=n*4;i++){x=w*i/(n*4);t=((x%(w/n))/(w/n));pts.push([x,4+30*t*(1-t)])}
 out+='<path d="'+curve(jit(pts,r,.5))+'" fill="none" stroke="#1E6B3A" stroke-width="2.6" stroke-linecap="round"/><path d="'+curve(jit(pts,r,.7))+'" fill="none" stroke="#1E6B3A" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>';
 for(k=0;k<m;k++){x=12+k*(w-24)/(m-1);t=((x%(w/n))/(w/n));y=4+30*t*(1-t);bulbs+=bulb(x,y+1,C[k%4],20+k*7)}
 return'<svg class="garland" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true" id="garland">'+out+bulbs+'</svg>'}
function setVars(){var s=document.documentElement.style;
 s.setProperty('--hr-d',uri(drule(1400,4)));s.setProperty('--hr-s',uri(rule(1400,8)));s.setProperty('--hr-s2',uri(rule(1400,15)));s.setProperty('--hr-v',uri(vrule(240,6)))}
function apply(){var b=document.getElementById('bell');if(b)b.innerHTML=bell(5);
 [['t-today','today'],['t-badges','crow'],['t-about','about'],['t-radio','radio']].forEach(function(p,i){var el=document.getElementById(p[0]),s=el&&el.querySelector('svg');if(s)s.outerHTML=icon(p[1],24,3+i)})}
window.PEN={apply:apply,rule:rule,drule:drule,vrule:vrule,icon:icon,bell:bell,bulb:bulb,garland:garland,uri:uri,setVars:setVars,INK:INK};
setVars();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();
