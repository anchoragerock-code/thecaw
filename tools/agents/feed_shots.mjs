import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp'};
const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.join(process.cwd(),p.endsWith('/')?p+'index.html':p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
await new Promise(o=>s.listen(0,o));
const lang=process.argv[2]||'ru', tag=process.argv[3]||'a';
const b=await chromium.launch();
const c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,deviceScaleFactor:1.5});
await c.route(/thecaw-radio|youtube|googleapis|workers\.dev/,r=>r.abort());
const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('caw-welcome-seen','1')});
await p.goto('http://localhost:'+s.address().port+'/?lang='+lang);await p.waitForTimeout(1500);
if(await p.$('#welcome .wgo')){await p.evaluate(()=>document.querySelector('#welcome .wgo').click());await p.waitForTimeout(500)}
const H=await p.evaluate(()=>document.querySelector('#s-today').scrollHeight);
let i=0;for(let y=0;y<H;y+=620){await p.evaluate(y=>document.querySelector('#s-today').scrollTo({top:y}),y);await p.waitForTimeout(250);await p.screenshot({path:`/tmp/f-${tag}-${lang}-${String(i++).padStart(2,'0')}.png`})}
console.log(i,'shots');await b.close();s.close();
