// Three faults on purpose, for test/types.test.mjs. No page loads this file.
import { rng, Stream } from '../../engine/gen.js';

rng(1).nxt();
new Stream('one');
document.querySelector('p').vibrate(5);
