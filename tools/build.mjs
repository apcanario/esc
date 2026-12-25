// The app has no build step. This only copies the app's files into dist/, which GitHub Pages serves and
// Capacitor wraps into the APK. Named files only: docs/, portfolio/, test/ and tools/ never reach either.
import { createHash } from 'node:crypto';
import { posix } from 'node:path';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'tokens.css', 'style.css', 'front/parts.css', 'lib', 'engine', 'engines', 'fonts', 'audio']) cpSync(f, `dist/${f}`, { recursive: true });
// Pages lets a browser keep each file for 10 minutes. The copy asks for each script and style with one stamp, made from all of
// them, so a page never meets a file of another version: a new page gets all new files, a page from the cache all old ones.
const code = readdirSync('dist', { recursive: true }).filter(f => /\.(html|css|js)$/.test(f)).sort(), text = code.map(f => readFileSync(`dist/${f}`, 'utf8'));
const stamp = createHash('sha256').update(text.join('\0')).digest('hex').slice(0, 10);
code.forEach((f, i) => writeFileSync(`dist/${f}`, text[i].replace(/((?:from |import |import\(|src=|href=)(['"])[\w./-]+\.(?:js|css))\2/g, `$1?v=${stamp}$2`).replace(/url\(([\w./-]+\.css)\)/g, `url($1?v=${stamp})`)));
// A browser finds the scripts step by step: main.js, what it imports, what that imports. The page asks for all of them in one step instead, and only when the
// styles are there, because a script stands still until then: asked for earlier, they made the first picture 0.4 s later (docs/CHANGELOG.md, ESC-6).
const all = new Set(['engine/main.js']); for (const f of all) for (const [, to] of readFileSync(f, 'utf8').matchAll(/^import .*?'([^']+)'/gm)) all.add(posix.join(posix.dirname(f), to));
const page = readFileSync('dist/index.html', 'utf8'), first = '<script type="module"', ask = `<script>for (const f of ${JSON.stringify([...all])}) document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: f + '?v=${stamp}' }));</script>\n`;
if (page.split(first).length !== 2) throw new Error('index.html: the one module script is not found');
writeFileSync('dist/index.html', page.replace(first, () => ask + first));
writeFileSync('dist/.nojekyll', '');
console.log(`dist/ ready, stamp ${stamp}`);
