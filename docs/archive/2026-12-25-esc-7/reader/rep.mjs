import { serve, browser, SCREENS } from '/home/user/esc/test/front/app.mjs';
const [,, s0='1', N='60', fast='0'] = process.argv;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const PAN = [['#pan [data-n="3"]',.5,.5],['#pan [data-n="0"]',.5,.5],['#ding',.5,.5],['#ding span',.5,.5],['#pan',.5,.3],['#pan',.5,.02],['#pan',.31,.5]];
const SL = [['#slide [data-value="3"]',.5,.5],['#slide',.5,.004],['#slide [data-value="-1"]',.5,.5]];
const OUT = [['#title',.5,.5],['#moods button:nth-child(3)',.5,.5],['header',.4,.5],['#go',.5,.5]];
function plan(seed) { const r = rng(seed), pick = a => a[Math.floor(r()*a.length)], layout = r()<.6?'circle':'slide', IN = layout==='circle'?PAN:SL, steps=[]; const down=new Map(); let id=0;
  const n = 6+Math.floor(r()*8);
  steps.push({a:'down',id:id,at:r()<.8?pick(IN):pick(OUT)}); down.set(id++,[0,0]);
  for (let i=0;i<n;i++) { const q=r();
    if (q<.2 && down.size<3) { steps.push({a:'down',id,at:r()<.6?pick(IN):pick(OUT)}); down.set(id++,[0,0]); }
    else if (q<.28 && down.size>1) { const k=pick([...down.keys()]); down.delete(k); steps.push({a:'up',id:k}); }
    else if (q<.38) steps.push({a:'app',do:pick(['breathe','listen','play','mood','layout','see','note'])});
    else { const k=pick([...down.keys()]), p=down.get(k), t=r(); const to = t<.25?[r()*8-4,r()*8-4]:t<.45?[r()*4-2,r()*4-2]:[p[0]+r()*100-50,p[1]+r()*100-50]; down.set(k,to); steps.push({a:'move',id:k,to}); } }
  const k=pick([...down.keys()]), p=down.get(k); steps.push({a:'move',id:k,to:[p[0]+20,p[1]+30]});
  return {seed,layout,steps}; }
const H=(layout,...steps)=>({seed:0,layout,steps}),f='#pan [data-n="3"]';
const HAND=[H('circle',{a:'down',id:0,at:['#go',.5,.5]},{a:'down',id:1,at:[f,.5,.5]},{a:'move',id:1,to:[40,-10]},{a:'move',id:1,to:[80,-30]}),H('circle',{a:'down',id:0,at:[f,.5,.5]},{a:'down',id:1,at:['#go',.5,.5]},{a:'move',id:1,to:[1,1]},{a:'move',id:0,to:[40,-10]},{a:'move',id:0,to:[80,-30]}),H('slide',{a:'down',id:0,at:['#slide [data-value="3"]',.5,.5]},{a:'app',do:'breathe'},{a:'move',id:0,to:[20,-40]},{a:'move',id:0,to:[30,-80]}),H('circle',{a:'down',id:0,at:[f,.5,.5]},{a:'down',id:1,at:['#ding',.5,.5]},{a:'move',id:0,to:[3,2]},{a:'move',id:0,to:[40,-10]},{a:'move',id:0,to:[80,-30]})];
const init = () => { window.log=[]; 
  addEventListener('touchstart', e => { const t=e.target; if (t.__w) return; t.__w=1; t.addEventListener('touchmove', m => m.target===t && window.log.push({m, c:m.cancelable, inn:!!window.__in(t), tn:t.id||t.className||t.localName, n:m.touches.length, conn:t.isConnected}), {passive:true}); window.__set=(window.__set||new WeakSet()); if(t.closest('#pan,#slide')) window.__set.add(t); }, {capture:true,passive:true});
  window.__in = t => window.__set?.has(t);
  window.dead=0; addEventListener('click', e=>{ if(e.isTrusted) window.clicks=(window.clicks||0)+1; }, true); };
async function start(b,url){ const c=await b.newContext({...SCREENS.p390,serviceWorkers:'block'}), page=await c.newPage(); page.on('pageerror',e=>console.log('PAGEERR',e.message)); await page.addInitScript(init); await page.goto(url); await page.waitForFunction(()=>!document.body.classList.contains('boot')); const cdp=await c.newCDPSession(page);
  await page.evaluate(()=>setInterval(()=>{const t=performance.now();while(performance.now()-t<12);},25)); return {page,cdp}; }
async function run({page,cdp},p){
  await page.evaluate(l=>{ if(document.body.hasAttribute('data-armed')) document.querySelector('#eye').click(); document.querySelector('#mode [data-mode=play]').click(); document.querySelector(`#sPad button:nth-child(${l==='circle'?1:2})`).click(); },p.layout);
  await page.waitForTimeout(330); await page.evaluate(()=>{log.length=0;clicks=0;});
  const at={}, xy=new Map(); const bx=await page.evaluate(ss=>ss.map(([q,x,y])=>{const r=document.querySelector(q).getBoundingClientRect();return {x:r.x+r.width*x,y:r.y+r.height*y};}), p.steps.filter(s=>s.a==='down').map(s=>s.at));
  let k=0,n=0; const t0=Date.now()/1000, send=type=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[...xy].map(([id,q])=>({id,...q})),timestamp:t0+(++n)*.012});
  for (const s of p.steps){
    if(s.a==='down'){at[s.id]=bx[k++];xy.set(s.id,at[s.id]);await send('touchStart');}
    else if(s.a==='up'){xy.delete(s.id);await send('touchMove');}
    else if(s.a==='move'){xy.set(s.id,{x:Math.min(389,Math.max(1,at[s.id].x+s.to[0])),y:Math.min(840,Math.max(1,at[s.id].y+s.to[1]))});await send('touchMove');}
    else await page.evaluate(d=>{const q=s=>document.querySelector(s); if(d==='mood') q('#moods button[aria-checked=false]').click(); else if(d==='layout') q('#sPad button[aria-checked=false]').click(); else if(d==='see') q('#eye').click(); else if(d==='note') (q('#pan [data-n="3"]')).click(); else q(`#mode [data-mode=${d}]`).click();},s.do);
  }
  await send('touchEnd');
  const l=await page.evaluate(()=>log.map(({m,...o})=>({...o,p:m.defaultPrevented,xy:[...m.changedTouches].map(t=>t.clientX.toFixed(1)+','+t.clientY.toFixed(1)).join(' ')})));
  // next tap: a mood, made visible and reachable
  await page.evaluate(()=>{ if(document.body.hasAttribute('data-armed')) document.querySelector('#eye').click(); document.querySelector('#mode [data-mode=play]').click(); clicks=0; window.pu=0; addEventListener('pointerup',()=>window.pu++,{once:true}); });
  const g=await page.evaluate(()=>{const r=document.querySelector('#moods button[aria-checked=false]').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[g]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const ok=await page.waitForFunction(()=>clicks>0,undefined,{timeout:900,polling:20}).then(()=>1,()=>0);
  return {l,ok}; }
const seeds=s0.split(',').map(Number);
const A=await serve('git:HEAD'),B=await serve('/home/user/esc'),b=await browser(); const o=await start(b,A.url),w=await start(b,B.url);
const st={moves:0,oldP:0,newP:0,less:0,more:0,lostOld:0,lostNew:0}; const T=Date.now(); let done=0;
const res={};for(let r=0;r<5;r++)for(const s of seeds){ if(Date.now()-T>65000)break; const p=typeof s==='number'&&s<0?HAND[-s-1]:plan(s),[x,y]=await Promise.all([run(o,p),run(w,p)]); done++;
  st.lostOld+=!x.ok;st.lostNew+=!y.ok; (res[s]??=[0,0,0]);res[s][0]++;res[s][1]+=!x.ok;res[s][2]+=!y.ok;
  const m=new Map(y.l.map(e=>[e.xy+e.tn,e])); st.moves+=x.l.length; if(x.l.length!==y.l.length) st.lenDiff=(st.lenDiff||0)+1;
  for(const e of x.l){const f=m.get(e.xy+e.tn); if(!f)continue; st.oldP+=e.p;st.newP+=f.p; if(e.p&&!f.p){st.less++;console.log('LESS',s,JSON.stringify(e),JSON.stringify(f));} if(!e.p&&f.p){if(!f.inn)console.log('MOREOUT',s,JSON.stringify(e),JSON.stringify(f));const k='more n='+e.n+' conn='+f.conn+' inn='+f.inn;st[k]=(st[k]||0)+1;}} }
console.log(JSON.stringify(res));console.log(done,JSON.stringify(st)); await b.close();A.close();B.close();
