// The app has no build step. This only copies the app's files into dist/, which GitHub Pages serves and
// Capacitor wraps into the APK. Named files only: docs/, portfolio/, test/ and tools/ never reach either.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'tokens.css', 'style.css', 'engine', 'fonts', 'audio']) cpSync(f, `dist/${f}`, { recursive: true });
writeFileSync('dist/.nojekyll', '');
console.log('dist/ ready');
