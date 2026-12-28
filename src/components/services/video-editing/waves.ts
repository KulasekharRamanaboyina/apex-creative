import { lengthOf, type Clip, type Mix } from './content';

export const BARS = 84;

/** Steady "random" numbers, so the server and the browser draw the same wave. */
const noise = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const tidy = (n: number) => Math.round(n * 1000) / 1000;

/** Someone speaks over the middle of every shot, never over the title card. */
const speaking = (clips: readonly Clip[], at: number) => {
  let start = 0;
  const secs = at * lengthOf(clips);
  for (const c of clips) {
    if (secs < start + c.secs) return c.shot !== null && secs > start + c.secs * 0.1 && secs < start + c.secs * 0.8;
    start += c.secs;
  }
  return false;
};

export const voiceWave = (clips: readonly Clip[], mix: Mix = 'mixed') =>
  Array.from({ length: BARS }, (_, i) =>
    tidy(speaking(clips, (i + 0.5) / BARS) ? (0.45 + noise(i) * 0.55) * (mix === 'loud' ? 0.36 : 1) : 0.03),
  );

export const musicWave = (clips: readonly Clip[], mix: Mix = 'mixed') =>
  Array.from({ length: BARS }, (_, i) => {
    const beat = (i % 4 === 0 ? 0.9 : 0.5) + noise(i + 200) * 0.1;
    if (mix === 'voice') return 0.03;
    if (mix === 'loud') return tidy(Math.min(1, beat + 0.3));
    // Balanced: the music dips whenever someone speaks
    return tidy(speaking(clips, (i + 0.5) / BARS) ? beat * 0.3 : beat);
  });

export const roomWave = () => Array.from({ length: BARS }, (_, i) => tidy(0.12 + noise(i + 500) * 0.2 + (i % 19 === 7 ? 0.6 : 0)));
