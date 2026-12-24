// The second app: rdr on the six engines, with no change of an engine. It edits a throwaway clone of apcanario/rdr; then rdr's own proof says if anything differs.
//     git clone https://github.com/apcanario/rdr <clone> && git -C <clone> checkout a0b1fd7
//     node docs/plans/esc-1/rdr.mjs <clone> && cd <clone> && npm ci && npm run front
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const clone = process.argv[2], from = fileURLToPath(new URL('../../../engines/', import.meta.url)); // the copies of the lock (they were made in a folder beside this file: docs/archive/2026-12-24-esc-1-engines/)
if (!clone) throw new Error('node docs/plans/esc-1/rdr.mjs <a throwaway clone of apcanario/rdr>');
const NAMES = ['clock', 'sound-start', 'stage', 'haptics', 'pitch', 'wake-lock'];
mkdirSync(`${clone}/engines`, { recursive: true });
for (const n of NAMES) cpSync(`${from}${n}.js`, `${clone}/engines/${n}.js`);
const edit = (file, ...pairs) => { let text = readFileSync(`${clone}/${file}`, 'utf8');
  for (const [was, now] of pairs) { if (text.split(was).length !== 2) throw new Error(`${file}: not there one time: ${was}`); text = text.replace(was, () => now); } writeFileSync(`${clone}/${file}`, text); };

// clock: a window of time becomes a slice of turns
edit('clock.js',
  ["import * as S from './sound.js';", "import * as S from './sound.js';\nimport { clock } from './engines/clock.js';"],
  ['waveN=0,timer=null;', 'waveN=0;'],
  ['function tick(){\n  const P=C.P,T=C.T,tS=C.tS,end=S.now()+0.3,dt=end-tS;', 'function tick(tS,end){\n  const P=C.P,T=C.T,dt=end-tS;'],
  ['  if(dt<=0)return;\n', ''],
  ['  S.move(padNow(C.T),end);\n}', '  S.move(padNow(C.T),end);\n}\nconst beat=clock({get currentTime(){return S.now()}},{ahead:0.3,every:0.025},tick);'],
  ['timer=setInterval(tick,25);', 'beat.start(C.tS);'], ['clearInterval(timer);', 'beat.stop();']);
// sound start and pitch
edit('sound.js',
  ['let ac=null,', "import { openSound } from './engines/sound-start.js';\nimport { hz } from './engines/pitch.js';\nexport { hz };\nlet sound=null,ac=null,"],
  ['export const hz=p=>440*Math.pow(2,(p-69)/12);\n', ''],
  ['export function wake(){const p=ac.resume&&ac.resume();if(p&&p.catch)p.catch(()=>{});}', 'export function wake(){sound.wake();}'],
  ["ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'});", "sound=openSound('playback');ac=sound.ctx;"]);
// stage: the radar has the frames; the strip under it is drawn in the same frame and only takes its size
edit('screen.js',
  ["import * as S from './sound.js';", "import * as S from './sound.js';\nimport { stage } from './engines/stage.js';"],
  ['export function size(){const d=window.devicePixelRatio||1,w=cv.clientWidth;if(!w)return;CW=w;CH=cv.clientHeight;W=Math.min(CW,CH);cv.width=Math.round(CW*d);cv.height=Math.round(CH*d);g.setTransform(d,0,0,d,0,0);',
    'let frame=draw;export const onFrame=f=>{frame=f;};\nexport const show=stage(cv,{draw:()=>frame()}),strip=stage(sc,{draw(){},box:()=>[sc.clientWidth,28]});\nexport function size(){const d=window.devicePixelRatio||1;if(!cv.clientWidth)return;const b=show.size();CW=b.w;CH=b.h;W=Math.min(CW,CH);g.setTransform(d,0,0,d,0,0);'],
  ['sc.width=Math.round(sc.clientWidth*d);sc.height=Math.round(28*d);', 'strip.size();']);
// haptics, wake lock, and the loop
edit('index.html',
  ["import { NAMES, cv, draw, size, bloomHit } from './screen.js';", "import { NAMES, cv, draw, size, bloomHit, show, onFrame } from './screen.js';\nimport { buzz as vibrate } from './engines/haptics.js';\nimport { awake } from './engines/wake-lock.js';"],
  ['let buzzAt=0;const buzz=ms=>{const n=performance.now();if(n-buzzAt<30)return;buzzAt=n;try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}};', 'const buzz=ms=>vibrate(ms,30);'],
  ['let wake=null,looping=false;\n', ''],
  ["  try{const q=navigator.wakeLock&&navigator.wakeLock.request('screen');if(q&&q.then)q.then(l=>{wake=l}).catch(()=>{});}catch(e){}   //", '  awake(true);   //'],
  ['if(wake){try{wake.release().catch(()=>{});}catch(e){}wake=null;}', 'awake(false);'],
  ['function frame(){bendTouches();draw();if(C.playing||touches.size)requestAnimationFrame(frame);else looping=false;}\nfunction kick(){if(!looping){looping=true;requestAnimationFrame(frame);}}', 'onFrame(()=>{bendTouches();draw();if(!C.playing&&!touches.size)show.stop();});\nfunction kick(){show.start();}']);
edit('tools/build.mjs', ["'lib/core.js'", `${NAMES.map(n => `'engines/${n}.js'`).join(', ')}, 'lib/core.js'`]);
console.log(`rdr in ${clone} runs on ${NAMES.join(', ')}`);
