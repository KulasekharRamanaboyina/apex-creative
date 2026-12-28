/** Content for the animations on /services/motion-graphics. All made up. */

export const SAMPLE_NAME = 'Hello Dot';

export type Ease = 'stiff' | 'smooth' | 'springy';
/** The dot hops along the letters of `word`, so each one needs four of a similar width. */
export const EASES: { id: Ease; label: string; word: string }[] = [
  { id: 'stiff', label: 'Stiff', word: 'Dull' },
  { id: 'smooth', label: 'Smooth', word: 'Easy' },
  { id: 'springy', label: 'Lively', word: 'Love' },
];

export type Word = 'drop' | 'stretch' | 'roll' | 'shake';
export const WORDS: { id: Word; label: string }[] = [
  { id: 'drop', label: 'Drop' },
  { id: 'stretch', label: 'Stretch' },
  { id: 'roll', label: 'Roll' },
  { id: 'shake', label: 'Shake' },
];

export type Reveal = 'build' | 'bounce' | 'draw';
export const REVEALS: { id: Reveal; label: string }[] = [
  { id: 'build', label: 'Build' },
  { id: 'bounce', label: 'Bounce' },
  { id: 'draw', label: 'Draw' },
];

export type Telling = 'tell' | 'show';
/** The film, and a moment to enjoy the ending. */
export const SHOW_MS = 12000;
/** `ms` is how long each one stays up when they take turns. */
export const TELLINGS: { id: Telling; label: string; ms: number }[] = [
  { id: 'tell', label: 'Tell it', ms: 4600 },
  { id: 'show', label: 'Show it', ms: SHOW_MS },
];

export type Chart = 'people' | 'bars' | 'ring';
export const CHARTS: { id: Chart; label: string }[] = [
  { id: 'people', label: 'People' },
  { id: 'bars', label: 'Bars' },
  { id: 'ring', label: 'Ring' },
];

export type Detail = 'switch' | 'like' | 'loading';
export const DETAILS: { id: Detail; label: string }[] = [
  { id: 'switch', label: 'Switch' },
  { id: 'like', label: 'Like' },
  { id: 'loading', label: 'Loading' },
];

/** How long the dot takes to hop along the word and back, in ms. The stylesheet uses the same. */
export const JUMP_LOOP = 4200;

export const STEP = { timing: 1, words: 2, logo: 3, explain: 4, numbers: 5, details: 6, included: 7 } as const;

export const RAIL = [
  { id: 'timing', label: 'Timing', step: STEP.timing },
  { id: 'words', label: 'Words', step: STEP.words },
  { id: 'logo', label: 'Logo', step: STEP.logo },
  { id: 'explain', label: 'Explain', step: STEP.explain },
  { id: 'numbers', label: 'Numbers', step: STEP.numbers },
  { id: 'details', label: 'Details', step: STEP.details },
];

export type Delivery = 'web' | 'video' | 'templates' | 'rules';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'web', title: 'Animations for your site', text: 'Small, sharp files (Lottie) that suit websites and apps.' },
  { id: 'video', title: 'Video files', text: 'MP4 for posting and high-quality ProRes for editing.' },
  { id: 'templates', title: 'Templates to reuse', text: 'Change the words and the movement stays the same.' },
  { id: 'rules', title: 'Motion guidelines', text: 'A few clear rules for how your brand moves, so everything matches.' },
];
