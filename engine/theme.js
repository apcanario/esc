// Colour (SPEC §6). A palette is three gradient colours. "Follow mood" uses the mood's own three; a mood may name a
// palette instead (Sleep uses Night). The scenes (row V1) read the same three. Pure: no audio, no DOM, no clock.
// dim: how far the fixed blue base under the gradients is darkened (0 to 1). Only Night needs it: near-black colours
// over the blue base would read as dark blue.
import { MOODS } from './moods.js';

export const PALETTES = {
  lagoon: { name: 'Lagoon',   c: ['#2a7fd0', '#19b3b0', '#35c48e'], dim: 0 },
  deep:   { name: 'Deep sea', c: ['#1b4a9c', '#1a68a6', '#14808e'], dim: 0.3 },
  forest: { name: 'Forest',   c: ['#2c7a56', '#3c955c', '#78a64c'], dim: 0.2 },
  dusk:   { name: 'Dusk',     c: ['#5a4fa6', '#9c5596', '#cc7866'], dim: 0.25 },
  sand:   { name: 'Sand',     c: ['#b08254', '#c29c68', '#8aa886'], dim: 0.2 },
  night:  { name: 'Night',    c: ['#161d30', '#11222b', '#151f1c'], dim: 0.88 },
};
export const ORDER = ['lagoon', 'deep', 'forest', 'dusk', 'sand', 'night'];

// The three colours and the base dim for a Colour setting ('mood' or a palette id) and a mood id.
// An unknown setting or mood falls back to the mood's own colours, then to Lagoon.
export function colours(setting, mood) {
  const p = PALETTES[setting] ?? PALETTES[MOODS[mood]?.palette];
  if (p) return { c: [...p.c], dim: p.dim };
  return { c: [...(MOODS[mood]?.bg ?? PALETTES.lagoon.c)], dim: 0 };
}
