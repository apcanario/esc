// A mood = one button. It sets the scale and the shape of the melody. The ambient layers are separate.
// scene: the mood's scene (SPEC §7, engine/visual.js). palette: the mood's palette of engine/theme.js for "follow mood" (SPEC §11.5).
export const MOODS = {
  calm:   { name: 'Calm',   scene: 'tide', title: ['Slow', 'water'],   scale: 'D Kurd',      steps: 16, density: 0.42, span: 8, bright: 1.0,  tone: 7000, pan: 0.85, palette: 'lagoon' },
  relax:  { name: 'Relax',  scene: 'ripples', title: ['Low', 'tide'],     scale: 'D Celtic',    steps: 12, density: 0.36, span: 8, bright: 1.05, tone: 7200, pan: 0.8,  palette: 'reef' },
  happy:  { name: 'Happy',  scene: 'light', title: ['First', 'light'],  scale: 'D SaBye',     steps: 16, density: 0.5,  span: 8, bright: 1.15, tone: 8000, pan: 0.8,  palette: 'sunset' },
  energy: { name: 'Energy', scene: 'dunes', title: ['Desert', 'wind'],  scale: 'D Hijaz',     steps: 16, density: 0.62, span: 8, bright: 1.25, tone: 9000, pan: 0.85, palette: 'dusk' },
  mystic: { name: 'Mystic', scene: 'ink', title: ['Quiet', 'dawn'],   scale: 'D Akebono',   steps: 12, density: 0.34, span: 8, bright: 0.95, tone: 6500, pan: 0.8,  palette: 'aurora' },
  sleep:  { name: 'Sleep',  scene: 'drift', title: ['Night', 'swell'],  scale: 'F Low Pygmy', steps: 8,  density: 0.34, span: 5, bright: 0.55, tone: 3200, pan: 0.6,  palette: 'night' },
};
