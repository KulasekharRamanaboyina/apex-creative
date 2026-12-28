/** Content for the poster that gets designed live on /services/graphic-design. All made up. */

export type SubjectId = 'music' | 'coffee' | 'flowers' | 'bikes';

export interface Subject {
  id: SubjectId;
  label: string;
  /** Used until the visitor types their own. */
  name: string;
  /** The headline, one word per line. */
  words: [string, string];
  when: string;
}

export const SUBJECTS: Subject[] = [
  { id: 'music', label: 'Music night', name: 'The Back Room', words: ['Late', 'Notes'], when: 'Friday, 8 till late' },
  { id: 'coffee', label: 'Coffee shop', name: 'Corner Cup', words: ['Slow', 'Sunday'], when: 'Open from 7' },
  { id: 'flowers', label: 'Flower show', name: 'Green Hall', words: ['First', 'Bloom'], when: 'All weekend' },
  { id: 'bikes', label: 'Bike ride', name: 'Two Wheels', words: ['Long', 'Way'], when: 'Sunday, 9 a.m.' },
];

export type PaletteId = 'yellow' | 'black' | 'white' | 'one';
export interface Palette {
  id: PaletteId;
  label: string;
  /** The background, the main shapes, and the shapes that stand out from them. */
  ground: string;
  main: string;
  second: string;
}

const YELLOW = '#ffc900';
const BLACK = '#080908';
const WHITE = '#f5f3ef';

export const PALETTES: Palette[] = [
  { id: 'yellow', label: 'Yellow', ground: YELLOW, main: BLACK, second: WHITE },
  { id: 'black', label: 'Black', ground: BLACK, main: YELLOW, second: WHITE },
  { id: 'white', label: 'White', ground: WHITE, main: BLACK, second: YELLOW },
  { id: 'one', label: 'Just one ink', ground: WHITE, main: BLACK, second: '#a9aca7' },
];
export const palette = (id: PaletteId) => PALETTES.find((p) => p.id === id) ?? PALETTES[0];

/** The colours each subject wears in the hero. */
type Colours = Pick<Palette, 'ground' | 'main' | 'second'>;
/** White with black shapes in the light theme, black with white shapes in the dark one. */
const PAGE: Colours = { ground: 'var(--ab-paper)', main: 'var(--ab-ink)', second: YELLOW };
export const HERO_PALETTE: Record<SubjectId, Colours> = {
  music: PAGE,
  coffee: PALETTES[0],
  flowers: PAGE,
  bikes: PALETTES[0],
};

export type Order = 'loose' | 'grid';
export const ORDERS: { id: Order; label: string }[] = [
  { id: 'loose', label: 'Without a grid' },
  { id: 'grid', label: 'With a grid' },
];

export type Volume = 'whisper' | 'speak' | 'shout';
export const VOLUMES: { id: Volume; label: string }[] = [
  { id: 'whisper', label: 'Whisper' },
  { id: 'speak', label: 'Speak' },
  { id: 'shout', label: 'Shout' },
];

export type Plate = 'yellow' | 'black' | 'both';
/** What each printing plate puts on white paper. */
export const PLATES: { id: Plate; label: string; ground: string; main: string; second: string }[] = [
  { id: 'yellow', label: 'Yellow ink', ground: YELLOW, main: YELLOW, second: WHITE },
  { id: 'black', label: 'Black ink', ground: WHITE, main: BLACK, second: WHITE },
  { id: 'both', label: 'Both together', ground: YELLOW, main: BLACK, second: WHITE },
];

export type Format = 'poster' | 'square' | 'wide' | 'story';
export const FORMATS: { id: Format; label: string }[] = [
  { id: 'poster', label: 'Poster' },
  { id: 'square', label: 'Social post' },
  { id: 'wide', label: 'Billboard' },
  { id: 'story', label: 'Phone story' },
];

export const STEP = { shape: 1, grid: 2, type: 3, colour: 4, print: 5, sizes: 6 } as const;

export const RAIL = [
  { id: 'shape', label: 'Shape', step: STEP.shape },
  { id: 'grid', label: 'Grid', step: STEP.grid },
  { id: 'type', label: 'Type', step: STEP.type },
  { id: 'colour', label: 'Colour', step: STEP.colour },
  { id: 'print', label: 'Print', step: STEP.print },
  { id: 'sizes', label: 'Sizes', step: STEP.sizes },
];

export const INCLUDED = [
  { title: 'Print-ready files', text: 'Set up with the right size, bleed and colours, ready to send to your printer.' },
  { title: 'Screen versions', text: 'The same design, laid out again for social posts, adverts and your website.' },
  { title: 'Icons and illustrations', text: 'Drawn for you as vectors, so they stay sharp at any size.' },
  { title: 'Print notes', text: 'Paper, finish and ink written down, so any printer can follow them.' },
];
