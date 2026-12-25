// The loudness of each layer alone, drawn and recorded, 90 s at Background 70 (LUFS; LRA is its range): node loudness.mjs. Needs ffmpeg.
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { createRequire } from 'node:module'; import { serve } from '../../../test/front/app.mjs'; import { writeFileSync } from 'node:fs'; import { spawnSync } from 'node:child_process';
const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');
const s = await serve(), b = await chromium.launch(), p = await b.newPage(); await p.goto(s.url);
for (const n of ['rain','waves','leaves','birds','river']) for (const real of [0,1]) {
  const d = await p.evaluate(async ([n, real]) => { const { Ambient } = await import('./engine/ambient.js'); const S = 90, c = new OfflineAudioContext(2, 48000*S, 48000), a = new Ambient(c, c.destination); a.level(70,0);
    if (real) await a.load(); a.set([n], 0.01); for (let t=0;t<S;t+=10) a.breathe(t, 'settle'); const r = await c.startRendering(); const o = new Float32Array(r.length*2); for (let ch=0;ch<2;ch++){const x=r.getChannelData(ch); for(let i=0;i<x.length;i++) o[i*2+ch]=x[i];} const u=new Uint8Array(o.buffer); let q=''; for(let i=0;i<u.length;i+=32768) q+=String.fromCharCode(...u.subarray(i,i+32768)); return btoa(q); }, [n, real]);
  const f = join(tmpdir(), `esc-${n}${real}.f32`); writeFileSync(f, Buffer.from(d,'base64'));
  const e = spawnSync('ffmpeg',['-hide_banner','-nostats','-ss','4','-f','f32le','-ar','48000','-ac','2','-i',f,'-af','volume=20dB,ebur128,astats=measure_perchannel=none','-f','null','-']).stderr.toString();
  console.log(n, real?'file':'drawn', /I:\s+(-?[\d.]+) LUFS/.exec(e.slice(e.lastIndexOf('Summary')))?.[1]-20, 'LRA', /LRA:\s+([\d.]+)/.exec(e.slice(e.lastIndexOf('Summary')))?.[1], 'rms', /RMS level dB: (.*)/.exec(e)?.[1]-20);
}
await b.close(); s.close();
