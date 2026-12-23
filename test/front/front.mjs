// The proof that a change of the front end changes nothing that a person sees or feels (docs/plans/2026-12-23-library.md).
//   node test/front/front.mjs                 the check of the gate: looks and behaviour against the record
//   node test/front/front.mjs plant           planted faults: each one must be found
//   node test/front/front.mjs twice           two runs of the same app: 0 differences
//   node test/front/front.mjs write [from]    make the record again, from a folder or git:<commit> (never to make a red check green)
//   --only a,b  states or cases whose name begins with a or b    --screens p390,desk    --shots <dir>  keep every picture
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { browser, HERE, open, pool, ROOT, serve } from './app.mjs';
import { STATES } from './states.mjs';
import { behaviour } from './cases.mjs';
import { PLANTS } from './plants.mjs';

const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const only = opt('--only')?.split(','), screens = opt('--screens')?.split(','), shots = opt('--shots'), [command = 'check', from] = args;
const LOOKS = join(HERE, 'record/looks.json.gz'), WORDS = join(HERE, 'record/behaviour.txt'), WORKERS = 2 * availableParallelism();
const known = JSON.parse(readFileSync(join(HERE, 'known.json'), 'utf8')); // { names: { old: selector }, looks: [{ states, where, what, why }] }
const sha = b => createHash('sha256').update(b).digest('hex').slice(0, 16), wanted = n => !only || only.some(o => n.startsWith(o));
const JOBS = Object.entries(STATES).flatMap(([screen, states]) => Object.entries(states).map(([name, s]) => ({ screen, name, id: `${screen} ${name}`, ...(typeof s === 'function' ? { go: s } : s) })));

/** One state of the app: { looks: { place: { tag, box, text, style: { property: value } } }, picture } */
async function shoot(b, url, job) {
  const a = await open(b, url, job.screen, { ...job, names: known.names });
  try {
    await job.go(a); await a.run(0);
    const bad = (await a.log()).filter(l => l[0] === 'error'); if (bad.length) throw new Error(`${job.id}: ${bad.map(l => l[1])}`);
    const { list, values, styles, out, head } = await a.look(), rows = styles.map(s => Object.fromEntries(s.split(',').map((v, i) => [list[i], values[v]])));
    for (const o of Object.values(out)) o.style = rows[o.style];
    for (const [k, v] of Object.entries(await a.ranges())) out[k] = { tag: 'part', box: '', text: '', style: Object.fromEntries(v.map(p => [p.name, p.value])) };
    out.html.text = head;
    const png = await a.picture(); // time stands, so nothing moves in it
    if (shots) { mkdirSync(shots, { recursive: true }); writeFileSync(join(shots, `${job.screen}-${job.name}.png`), png); }
    return { looks: out, picture: sha(png) };
  } finally { await a.close(); }
}
async function looks(url, jobs, b) { const got = await pool(jobs, WORKERS, j => shoot(b, url, j)); return Object.fromEntries(jobs.map((j, i) => [j.id, got[i]])); }

// ---- the record: values, properties and styles are numbered one time; the same style in 300 states is one row ----
function pack(all) {
  const values = new Map(), styles = new Map(), props = new Map(), at = (m, v) => { if (!m.has(v)) m.set(v, m.size); return m.get(v); }, states = {};
  for (const [id, { looks: l, picture }] of Object.entries(all)) states[id] = { picture, l: Object.entries(l).map(([k, o]) => [at(values, k), at(values, o.tag), at(values, o.box), at(values, o.text),
    at(styles, JSON.stringify([at(props, Object.keys(o.style).join()), ...Object.values(o.style).map(v => at(values, v))]))]) };
  return gzipSync(JSON.stringify({ props: [...props.keys()], values: [...values.keys()], styles: [...styles.keys()].map(s => JSON.parse(s)), states }), { level: 9 });
}
function unpack(gz) {
  const { props, values, styles, states } = JSON.parse(gunzipSync(gz)), names = props.map(p => p.split(','));
  const rows = styles.map(([p, ...v]) => Object.fromEntries(v.map((x, i) => [names[p][i], values[x]])));
  return Object.fromEntries(Object.entries(states).map(([id, { picture, l }]) => [id, { picture, looks: Object.fromEntries(l.map(([k, t, b, x, s]) => [values[k], { tag: values[t], box: values[b], text: values[x], style: rows[s] }])) }]));
}

// ---- the comparison: [state, place, what, was, now] ----
function differ(was, now) {
  const out = [];
  for (const id of Object.keys(now)) {
    if (!was[id]) { out.push([id, '-', 'state', 'not in the record', '']); continue; }
    const a = was[id].looks, b = now[id].looks;
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!a[k] || !b[k]) { out.push([id, k, 'place', a[k] ? 'there' : 'none', b[k] ? 'there' : 'none']); continue; }
      for (const f of ['tag', 'box', 'text']) if (a[k][f] !== b[k][f]) out.push([id, k, f, a[k][f], b[k][f]]);
      if (a[k].style !== b[k].style) for (const p of new Set([...Object.keys(a[k].style), ...Object.keys(b[k].style)])) if (a[k].style[p] !== b[k].style[p]) out.push([id, k, p, a[k].style[p] ?? 'none', b[k].style[p] ?? 'none']);
    }
  }
  return out.filter(d => !known.looks.some(x => new RegExp(x.states).test(d[0]) && new RegExp(x.where).test(d[1]) && new RegExp(x.what).test(d[2])));
}
const cut = v => (String(v).length > 60 ? String(v).slice(0, 57) + '...' : v);
const tell = (d, n = 25) => { const by = new Map(); for (const [id, k, w, a, b] of d) { const key = `${k} ${w}: ${cut(a)} -> ${cut(b)}`; by.set(key, [...(by.get(key) ?? []), id]); }
  return [...by].slice(0, n).map(([k, ids]) => `  ${k}   (${ids.length} states: ${ids.slice(0, 3).join(', ')}${ids.length > 3 ? ', ...' : ''})`).join('\n') + (by.size > n ? `\n  and ${by.size - n} more` : ''); };
const lines = (was, now) => { const a = was.split('\n'), b = now.split('\n'), x = new Set(a), y = new Set(b); let head = ''; const out = [], add = (l, s) => out.push(`  ${s} ${l}`);
  const blocks = t => Object.fromEntries(t.split(/\n(?=## )/).map(c => [c.split('\n')[0], c])); const p = blocks(was), q = blocks(now);
  for (const k of new Set([...Object.keys(p), ...Object.keys(q)])) if (p[k] !== q[k]) { head = k; out.push(`  ${head}`); const m = (p[k] ?? '').split('\n'), n = (q[k] ?? '').split('\n');
    for (let i = 0; i < Math.max(m.length, n.length); i++) if (m[i] !== n[i]) { if (m[i] !== undefined) add(m[i], 'was'); if (n[i] !== undefined) add(n[i], 'now'); if (out.length > 60) return out; } }
  return out; };

// ---- the commands ----
const jobs = JOBS.filter(j => wanted(j.name) && (!screens || screens.includes(j.screen))), t0 = Date.now(), secs = () => Math.round((Date.now() - t0) / 1000);
const b = await browser(), git = (...a) => execFileSync('git', a, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
let bad = 0;
const fail = text => { bad++; console.log(`DIFFERENT ${text}`); };
try {
  if (command === 'write') {
    const s = await serve(from); mkdirSync(join(HERE, 'record'), { recursive: true });
    const got = await looks(s.url, jobs, b); writeFileSync(LOOKS, pack(got)); const t = secs(); writeFileSync(WORDS, await behaviour(b, s.url, WORKERS, known.names)); s.close();
    console.log(`the record: ${jobs.length} states in ${t} s, the behaviour in ${secs() - t} s`);
  } else if (command === 'twice') {
    const s = await serve(from), one = await looks(s.url, jobs, b), two = await looks(s.url, jobs, b), x = await behaviour(b, s.url, WORKERS, known.names), y = await behaviour(b, s.url, WORKERS, known.names); s.close();
    const d = differ(one, two), p = jobs.filter(j => one[j.id].picture !== two[j.id].picture); console.log(`${jobs.length} states twice: ${d.length} differences of style, ${p.length} pictures; behaviour ${x === y ? 'equal' : 'DIFFERENT'}; ${secs()} s`);
    if (d.length) console.log(tell(d)); if (p.length) console.log(p.map(j => j.id).join(', ')); if (x !== y) console.log(lines(x, y).join('\n')); bad = d.length + p.length + (x === y ? 0 : 1);
  } else if (command === 'plant') {
    const was = unpack(readFileSync(LOOKS)), words = readFileSync(WORDS, 'utf8');
    for (const { name, files, see, feel } of PLANTS.filter(p => wanted(p.name))) {
      const s = await serve(ROOT, files); let found;
      if (see) { const js = JOBS.filter(j => see.includes(j.id)); if (js.length !== see.length) throw new Error(`${name}: no such state`); const got = await looks(s.url, js, b); found = tell(differ(was, got), 1) || (js.some(j => was[j.id].picture !== got[j.id].picture) ? '  only the picture' : ''); }
      else { const got = await behaviour(b, s.url, WORKERS, known.names, feel); found = lines(pick(words, feel), got).slice(1, 3).join('\n'); }
      s.close(); if (found) console.log(`found: ${name}\n${found}`); else fail(`NOT FOUND: ${name}`);
    }
  } else {
    const s = await serve(from), was = unpack(readFileSync(LOOKS)), got = await looks(s.url, jobs, b), d = differ(was, got), t = secs();
    if (d.length) fail(`${new Set(d.map(x => x[0])).size} of ${jobs.length} states, ${d.length} values\n${tell(d)}`);
    // Another machine can draw other edge pixels. Then the same state of the app before this change is drawn here, and the two are compared.
    const p = jobs.filter(j => was[j.id]?.picture !== got[j.id].picture); let base = '';
    if (p.length) { base = process.env.FRONT_BASE || git('merge-base', 'origin/main', 'HEAD'); const o = await serve(`git:${base}`), old = await looks(o.url, p, b); o.close();
      const q = p.filter(j => old[j.id].picture !== got[j.id].picture && !known.looks.some(x => x.what === 'picture' && new RegExp(x.states).test(j.id))); if (q.length) fail(`${q.length} pictures: ${q.slice(0, 12).map(j => j.id).join(', ')}`); }
    const w = pick(readFileSync(WORDS, 'utf8'), only), now = await behaviour(b, s.url, WORKERS, known.names, only); s.close();
    if (w.trim() !== now.trim()) fail(`behaviour\n${lines(w, now).join('\n')}`);
    console.log(`${bad ? 'DIFFERENT' : 'EQUAL'}: ${jobs.length} states (${t} s), ${p.length ? `${p.length} pictures drawn again from ${base.slice(0, 7)}, ` : 'all pictures as in the record, '}${now.split(/^## /m).length - 1} cases of behaviour; ${secs()} s`);
  }
} finally { await b.close(); }
process.exitCode = bad ? 1 : 0;
function pick(text, names) { return names ? text.split(/\n(?=## )/).filter(c => names.some(n => c.startsWith(`## ${n}`))).join('\n') : text; }
