// A mood = one button. It sets the scale and the shape of the melody. The ambient layers are separate.
// scene: the mood's scene (SPEC §7, engine/visual.js). bg: the mood's own three colours; palette: a palette of engine/theme.js used instead (Sleep: Night, SPEC §6).
export const MOODS = {
  calm:   { name: 'Calm',   scene: 'tide', title: ['Slow', 'water'],   scale: 'D Kurd',      steps: 16, density: 0.42, span: 8, bright: 1.0,  tone: 7000, pan: 0.85, bg: ['#2a7fd0', '#19b3b0', '#35c48e'] },
  relax:  { name: 'Relax',  scene: 'ripples', title: ['Low', 'tide'],     scale: 'D Celtic',    steps: 12, density: 0.36, span: 8, bright: 1.05, tone: 7200, pan: 0.8,  bg: ['#3a8fe0', '#22c0c4', '#4fd0a8'] },
  happy:  { name: 'Happy',  scene: 'light', title: ['First', 'light'],  scale: 'D SaBye',     steps: 16, density: 0.5,  span: 8, bright: 1.15, tone: 8000, pan: 0.8,  bg: ['#3f9be0', '#2cc7b8', '#7ad88a'] },
  energy: { name: 'Energy', scene: 'dunes', title: ['Desert', 'wind'],  scale: 'D Hijaz',     steps: 16, density: 0.62, span: 8, bright: 1.25, tone: 9000, pan: 0.85, bg: ['#2f78c8', '#18b0a0', '#56c070'] },
  mystic: { name: 'Mystic', scene: 'ink', title: ['Quiet', 'dawn'],   scale: 'D Akebono',   steps: 12, density: 0.34, span: 8, bright: 0.95, tone: 6500, pan: 0.8,  bg: ['#2b6fb8', '#1a9aa8', '#2aa07c'] },
  sleep:  { name: 'Sleep',  scene: 'drift', title: ['Night', 'swell'],  scale: 'F Low Pygmy', steps: 8,  density: 0.34, span: 5, bright: 0.55, tone: 3200, pan: 0.6,  palette: 'night' },
};
