// A mood = one button. It sets the scale and the shape of the melody. The ambient layers are separate.
// scene: the mood's scene (SPEC §7, engine/visual.js). palette: the mood's palette of engine/theme.js for "follow mood" (SPEC §11.5).
// formula: the mood's own musical rules, read by engine/gen.js (melody) and engine/pan.js (attack, tapGain). SPEC §12.
// chords, stable: indices into the scale's tone fields (engine/pan.js SCALES), -1 = the ding. The chord moves on each breath.
// group: steps in a beat (3 or 4). contour: where the melody goes over a breath. intervalWeights: how far a note moves, in
// tone fields. chordBias: how much chord notes are preferred. clashWindow: seconds in which two notes a semitone apart are
// kept away from each other. minGap: steps between two notes. dyadProb, ghostProb, pickupProb: two-hand notes, ghost taps
// before a strong note, soft notes one step early. swing: seconds late on the odd steps. attack: seconds. tapGain: hand noise.
const iw = (a, b, c, d, e) => ({ 0: a, 1: b, 2: c, 3: d, 4: e });
export const MOODS = {
  calm:   { name: 'Calm',   scene: 'tide', title: ['Slow', 'water'],   scale: 'D Kurd',      steps: 16, density: 0.40, span: 8, bright: 1.0,  tone: 7000, pan: 0.85, palette: 'lagoon',
    formula: { group: 4, chords: [[-1, 0, 3, 5, 7], [1, 3, 5], [2, 4, 6], [-1, 0, 3, 5]], stable: [-1, 0, 3], contour: 'arch', intervalWeights: iw(0.08, 0.42, 0.32, 0.13, 0.05),
      chordBias: 2.3, clashWindow: 2.0, minGap: 1, dyadProb: 0.18, ghostProb: 0.08, pickupProb: 0.15, swing: 0, attack: 0.005, tapGain: 0.40 } },          // Dm, B♭, C, Dm
  relax:  { name: 'Relax',  scene: 'rings', title: ['Low', 'tide'],     scale: 'D Celtic',    steps: 12, density: 0.35, span: 8, bright: 1.05, tone: 7200, pan: 0.8,  palette: 'reef',
    formula: { group: 3, chords: [[-1, 0, 1, 2, 4, 6], [1, 2, 3, 5, 7]], stable: [-1, 0, 2], contour: 'pendulum', intervalWeights: iw(0.06, 0.46, 0.34, 0.10, 0.04),
      chordBias: 2.2, clashWindow: 1.8, minGap: 1, dyadProb: 0.25, ghostProb: 0.05, pickupProb: 0.10, swing: 0.012, attack: 0.006, tapGain: 0.35 } },      // Dm7, Cadd9
  happy:  { name: 'Happy',  scene: 'light', title: ['First', 'light'],  scale: 'D SaBye',     steps: 16, density: 0.52, span: 8, bright: 1.15, tone: 8000, pan: 0.8,  palette: 'sunset',
    formula: { group: 4, chords: [[-1, 1, 4, 6, 7], [0, 2, 4], [2, 4, 6], [1, 3, 5, 7]], stable: [-1, 1, 4, 7], contour: 'ascend', intervalWeights: iw(0.05, 0.35, 0.38, 0.16, 0.06),
      chordBias: 2.5, clashWindow: 1.2, minGap: 1, dyadProb: 0.22, ghostProb: 0.14, pickupProb: 0.20, swing: 0.008, attack: 0.004, tapGain: 0.45 } },      // D, G, Bm, A
  energy: { name: 'Energy', scene: 'wind', title: ['Desert', 'wind'],  scale: 'D Hijaz',     steps: 16, density: 0.64, span: 8, bright: 1.25, tone: 9000, pan: 0.85, palette: 'dusk',
    formula: { group: 4, chords: [[-1, 0, 2, 4, 6], [-1, 1, 3, 5, 7]], stable: [-1, 0, 2], contour: 'ostinato', intervalWeights: iw(0.10, 0.36, 0.28, 0.18, 0.08),
      chordBias: 1.9, clashWindow: 0.7, minGap: 1, dyadProb: 0.15, ghostProb: 0.28, pickupProb: 0.25, swing: 0.015, attack: 0.003, tapGain: 0.55 } },      // D, Cm over D
  mystic: { name: 'Mystic', scene: 'ink', title: ['Quiet', 'dawn'],   scale: 'D Akebono',   steps: 12, density: 0.30, span: 8, bright: 0.95, tone: 6500, pan: 0.8,  palette: 'aurora',
    formula: { group: 3, chords: [[-1, 0, 2, 5, 7], [1, 4, 6], [-1, 2, 3, 5]], stable: [-1, 0, 2, 5], contour: 'wide', intervalWeights: iw(0.05, 0.18, 0.44, 0.23, 0.10),
      chordBias: 2.8, clashWindow: 2.5, minGap: 2, dyadProb: 0.30, ghostProb: 0.0, pickupProb: 0.08, swing: 0, attack: 0.009, tapGain: 0.22 } },           // open fifths and fourths
  sleep:  { name: 'Sleep',  scene: 'drift', title: ['Night', 'swell'],  scale: 'F Low Pygmy', steps: 16, density: 0.22, span: 6, bright: 0.55, tone: 3200, pan: 0.6,  palette: 'night',
    formula: { group: 4, chords: [[-1, 2, 4, 5], [1, 2, 3, 4], [-1, 2, 4], [-1, 0, 2, 3]], stable: [-1, 2, 4], contour: 'descend', intervalWeights: iw(0.05, 0.28, 0.48, 0.15, 0.04),
      chordBias: 3.5, clashWindow: 3.5, minGap: 2, dyadProb: 0.12, ghostProb: 0.0, pickupProb: 0.25, swing: 0, attack: 0.014, tapGain: 0.14 } },           // G3 and A♭3 never in one chord
};
