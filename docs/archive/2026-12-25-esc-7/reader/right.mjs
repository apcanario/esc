import { serve, browser } from '/home/user/esc/test/front/app.mjs';
const b=await browser();
await Promise.all(['git:HEAD','/home/user/esc'].map(async src=>{const s=await serve(src),c=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'}),p=await c.newPage();await p.goto(s.url);await p.waitForFunction(()=>!document.body.classList.contains('boot'));
const hid=()=>p.evaluate(()=>document.body.hasAttribute('data-hidden'));
for(const up of [false,true]){ await p.evaluate(()=>{if(document.body.hasAttribute('data-armed'))document.querySelector('#eye').click();document.querySelector('#eye').click();});
 await p.mouse.move(20,400);await p.mouse.down();await p.mouse.up();const shown=!await hid();
 const g=await p.locator('#pan').boundingBox();await p.mouse.move(g.x+g.width/2,g.y+g.height*.3);await p.mouse.down({button:'right'}); if(up)await p.mouse.up({button:'right'}); const t=Date.now();
 const went=await p.waitForFunction(()=>document.body.hasAttribute('data-hidden'),undefined,{timeout:7500}).then(()=>Date.now()-t,()=>'stays'); if(!up)await p.mouse.up({button:'right'});
 console.log(src,'up seen by the page:',up,'shown first:',shown,'hidden after',went);}
s.close();}));await b.close();
