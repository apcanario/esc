import { chromium, serve, go, src, ctxOpts } from './t.mjs';
const F = (r, l, b, v, w) => ({ rain: r, leaves: l, birds: b, river: v, waves: w });
const S = {
 'play at once, fast': [{}, [[0, 'play']], 3000],
 'play at once, slow files': [{ files: F(2000, 2500, 1500, 2500, 3000) }, [[0, 'play']], 5000],
 'play at once, slow list': [{ list: 1500 }, [[0, 'play']], 4000],
 'pan, play 2 s, fast': [{}, [[0, 'pan'], [2500, 'play']], 4000],
 'pan, play, rain there, waves not': [{ files: F(0, 0, 0, 0, 5000) }, [[0, 'pan'], [2500, 'play']], 7000],
 'pan, play, slow all, river later': [{ files: F(3000, 3000, 3000, 3000, 3000) }, [[0, 'pan'], [500, 'play'], [1000, 'river'], [5000, 'leaves']], 7000],
 'river on off on while it loads': [{ files: F(500, 500, 500, 3000, 500) }, [[0, 'play'], [800, 'river'], [1200, 'river'], [5000, 'river'], [5300, 'waves'], [5600, 'waves']], 7000],
 'rain off before play, on later': [{ files: F(1500, 0, 0, 0, 0) }, [[0, 'rain'], [100, 'play'], [3500, 'rain']], 5000],
 'rain off, on early': [{ files: F(3000, 0, 0, 0, 0) }, [[0, 'rain'], [100, 'play'], [800, 'rain'], [1000, 'rain'], [4500, 'rain']], 6000],
 'pause and play while loading': [{ files: F(2000, 2000, 2000, 2000, 2000) }, [[0, 'play'], [700, 'play'], [1000, 'river'], [1300, 'play'], [3500, 'play'], [4200, 'leaves'], [4500, 'play']], 7000],
 'rain fails, pan first': [{ fail: ['rain'], files: F(300, 0, 0, 0, 0) }, [[0, 'pan'], [2500, 'play']], 4000],
 'river fails late': [{ fail: ['river'], files: F(0, 0, 0, 2000, 0) }, [[0, 'play'], [3500, 'river']], 5000],
 'list slow, pan, play, off': [{ list: 1500 }, [[0, 'pan'], [500, 'play'], [900, 'rain'], [4000, 'rain'], [4300, 'birds']], 6500],
 'all five, then play': [{ files: F(1500, 1500, 1500, 1500, 1500) }, [[0, 'leaves'], [0, 'birds'], [0, 'river'], [100, 'play']], 5000],
};
const b = await chromium.launch(), res = [];
await Promise.all(Object.entries(S).map(async ([name, [net, steps, end]], i) => { await new Promise(r => setTimeout(r, (i / 4 | 0) * 7500)); const o = [];
 for (const d of ['old', 'new']) o.push((async () => { const s = await serve(`${import.meta.dirname}/${d}/dist`, net), c = await b.newContext(ctxOpts), l = await go(c, s.url, steps, end); await c.close(); s.close(); return l; })());
 const [x, y] = await Promise.all(o), same = JSON.stringify(src(x)) === JSON.stringify(src(y)); const g = l => l.filter(q => /gain|loaded/.test(q[1])).map(q => q.join(' ')).join('; ');
 console.log(`${same ? 'same' : 'DIFFERENT'} ${name}\n   ${src(x).join(', ')}${same ? '' : '\n   ' + src(y).join(', ')}\n   old ${g(x)}\n   new ${g(y)}`); }));
await b.close();
