// One app, more than one theme (engine/look.js). Another home of the app builds it with its own theme, from any folder:
//   node tools/build.mjs --theme <folder> --out <folder> --name <the name on the page>
// The folder of the theme is laid over the copy: tokens.css, style.css, front/parts.css, front/theme.js, and what these load. A name also takes out the words that only esc says of itself.
// The app has no build step. This only copies the app's files into dist/, which GitHub Pages serves and
// Capacitor wraps into the APK. Named files only: docs/, portfolio/, test/ and tools/ never reach either.
import { createHash } from 'node:crypto';
import { join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
const said = name => { const at = process.argv.indexOf(`--${name}`); return at < 0 ? '' : process.argv[at + 1]; };
const out = resolve(said('out') || 'dist'), theme = said('theme') && resolve(said('theme')), name = said('name');
if (theme) { process.chdir(fileURLToPath(new URL('..', import.meta.url))); const gone = ['tokens.css', 'style.css', 'front/parts.css', 'front/theme.js'].filter(f => !existsSync(join(theme, f))); if (gone.length) throw new Error(`the theme has no ${gone.join(', ')}`); }
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'tokens.css', 'style.css', 'front/parts.css', 'front/theme.js', 'lib', 'engine', 'engines', 'fonts', 'audio']) cpSync(f, join(out, f), { recursive: true });
if (theme) { rmSync(join(out, 'fonts'), { recursive: true }); cpSync(theme, out, { recursive: true }); }
// Pages lets a browser keep each file for 10 minutes. The copy asks for each script and style with one stamp, made from all of
// them, so a page never meets a file of another version: a new page gets all new files, a page from the cache all old ones.
const code = readdirSync(out, { recursive: true }).filter(f => /\.(html|css|js)$/.test(f)).sort(), text = code.map(f => readFileSync(join(out, f), 'utf8'));
if (name) { const i = code.indexOf('index.html'); // the title, the name in the bar and in the line of the settings; not the name of the installed app, nor its line for a search
  text[i] = text[i].replace(/<title>.*?<\/title>/, `<title>${name}</title>`).replace('<span class="wm">esc<', `<span class="wm">${name}<`).replace('>esc guides a pace', `>${name} guides a pace`).replace(/<meta name="(?:application-name|apple-mobile-web-app-title|claude:search)"[^>]*>\n/g, ''); }
const stamp = createHash('sha256').update(text.join('\0')).digest('hex').slice(0, 10);
code.forEach((f, i) => writeFileSync(join(out, f), text[i].replace(/((?:from |import |import\(|src=|href=)(['"])[\w./-]+\.(?:js|css))\2/g, `$1?v=${stamp}$2`).replace(/url\(([\w./-]+\.css)\)/g, `url($1?v=${stamp})`)));
// A browser finds the scripts step by step: main.js, what it imports, what that imports. The page asks for all of them in one step instead, and only when the
// styles are there, because a script stands still until then: asked for earlier, they made the first picture 0.4 s later (docs/CHANGELOG.md, ESC-6).
const all = new Set(['engine/main.js']); for (const f of all) for (const [, to] of readFileSync(theme && existsSync(join(theme, f)) ? join(theme, f) : f, 'utf8').matchAll(/^import .*?'([^']+)'/gm)) all.add(posix.join(posix.dirname(f), to));
const page = readFileSync(join(out, 'index.html'), 'utf8'), first = '<script type="module"', ask = `<script>for (const f of ${JSON.stringify([...all])}) document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: f + '?v=${stamp}' }));</script>\n`;
if (page.split(first).length !== 2) throw new Error('index.html: the one module script is not found');
writeFileSync(join(out, 'index.html'), page.replace(first, () => ask + first));
writeFileSync(join(out, '.nojekyll'), '');
console.log(`${said('out') || 'dist/'} ready, stamp ${stamp}`);
