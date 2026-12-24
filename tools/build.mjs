// The app has no build step. This only copies the app's files into dist/, which GitHub Pages serves and
// Capacitor wraps into the APK. Named files only: docs/, portfolio/, test/ and tools/ never reach either.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'tokens.css', 'style.css', 'front/parts.css', 'lib', 'engine', 'engines', 'fonts', 'audio']) cpSync(f, `dist/${f}`, { recursive: true });
// Pages lets a browser keep each file for 10 minutes. The copy asks for each script and style with one stamp, made from all of
// them, so a page never meets a file of another version: a new page gets all new files, a page from the cache all old ones.
const code = readdirSync('dist', { recursive: true }).filter(f => /\.(html|css|js)$/.test(f)).sort(), text = code.map(f => readFileSync(`dist/${f}`, 'utf8'));
const stamp = createHash('sha256').update(text.join('\0')).digest('hex').slice(0, 10);
code.forEach((f, i) => writeFileSync(`dist/${f}`, text[i].replace(/((?:from |import |import\(|src=|href=)(['"])[\w./-]+\.(?:js|css))\2/g, `$1?v=${stamp}$2`).replace(/url\(([\w./-]+\.css)\)/g, `url($1?v=${stamp})`)));
writeFileSync('dist/.nojekyll', '');
console.log(`dist/ ready, stamp ${stamp}`);
