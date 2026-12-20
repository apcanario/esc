// A mood = one button. It sets the scale, the melody shape, the tone and the ambient mix.
export const MOODS = {
  calm:   { name: 'Calm',   title: ['Slow', 'water'],  scale: 'D Kurd',  steps: 16, density: 0.42, span: 8, bright: 1.0, tone: 7000, pan: 0.85, mix: { waves: 0.5, rain: 0.18 }, text: 'waves, light rain', bg: ['#2a7fd0', '#19b3b0', '#35c48e'] },
  focus:  { name: 'Focus',  title: ['Deep', 'ground'], scale: 'D Kurd',  steps: 16, density: 0.5,  span: 6, bright: 0.8, tone: 5200, pan: 0.7,  mix: { brown: 0.55 }, text: 'brown noise', bg: ['#2b6fb8', '#1a9aa8', '#2aa07c'] },
  drift:  { name: 'Drift',  title: ['Low', 'tide'],    scale: 'E Amara', steps: 12, density: 0.36, span: 8, bright: 1.1, tone: 7500, pan: 0.8,  mix: { waves: 0.42, rain: 0.3 }, text: 'low tide, far rain', bg: ['#3a8fe0', '#22c0c4', '#4fd0a8'] },
  forest: { name: 'Forest', title: ['Green', 'shade'], scale: 'E Amara', steps: 16, density: 0.4,  span: 8, bright: 1.0, tone: 7000, pan: 0.8,  mix: { forest: 0.6, rain: 0.08 }, text: 'leaves, birds', bg: ['#2a86b0', '#27b59a', '#5ccb7c'] },
  sleep:  { name: 'Sleep',  title: ['Night', 'swell'], scale: 'D Kurd',  steps: 8,  density: 0.34, span: 5, bright: 0.55, tone: 3200, pan: 0.6, mix: { waves: 0.34, brown: 0.3 }, text: 'slow waves, brown noise', bg: ['#1f4f9a', '#167f8f', '#1f8a6c'] },
};
