/** Content for the sample films cut live on /services/video-editing. All made up. */

export interface Shot {
  image: string;
  /** Where the subject sits, 0 (left) to 1 (right): the tall and square versions follow it. */
  focus: number;
  /** What the voice says over it. */
  line: string;
}

export interface Film {
  id: string;
  label: string;
  /** Used on the title card until the visitor types their own. */
  name: string;
  shots: [Shot, Shot, Shot, Shot];
}

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=675&q=70`;
/** A few kilobytes: for the timeline, and to stand in while the full shot loads. */
export const small = (image: string) => image.replace('w=1200&h=675&q=70', 'w=320&h=180&q=60');

export const FILMS: Film[] = [
  {
    id: 'cafe',
    label: 'Café',
    name: 'Corner Cup',
    shots: [
      { image: photo('1453614512568-c4024d13c247'), focus: 0.55, line: 'Lights on.' },
      { image: photo('1511920170033-f8396924c348'), focus: 0.32, line: 'Fresh grind.' },
      { image: photo('1442512595331-e89e73853f31'), focus: 0.55, line: 'Slow pour.' },
      { image: photo('1495474472287-4d71bcdd2085'), focus: 0.5, line: 'First cup.' },
    ],
  },
  {
    id: 'gym',
    label: 'Gym',
    name: 'Iron Yard',
    shots: [
      { image: photo('1540497077202-7c8a3999166f'), focus: 0.6, line: 'Empty room.' },
      { image: photo('1549060279-7e168fcee0c2'), focus: 0.45, line: 'Tight grip.' },
      { image: photo('1517836357463-d25dfeac3438'), focus: 0.4, line: 'First lift.' },
      { image: photo('1599058917212-d750089bc07e'), focus: 0.7, line: 'Go again.' },
    ],
  },
  {
    id: 'bakery',
    label: 'Bakery',
    name: 'Sugar & Stone',
    shots: [
      { image: photo('1509440159596-0249088772ff'), focus: 0.5, line: 'Good flour.' },
      { image: photo('1483695028939-5bb13f8648b0'), focus: 0.5, line: 'Hot trays.' },
      { image: photo('1555507036-ab1f4038808a'), focus: 0.5, line: 'Light dusting.' },
      { image: photo('1517433670267-08bbd4be890f'), focus: 0.45, line: 'Doors open.' },
    ],
  },
];

/* ---- The cut: which shot plays, and for how long ---- */

export interface Clip {
  /** Index into the film's shots, or null for the title card. */
  shot: number | null;
  secs: number;
  /** The same shot, closer in. */
  close?: boolean;
}

export type Pace = 'calm' | 'steady' | 'quick';
export const PACES: { id: Pace; label: string; clips: Clip[] }[] = [
  {
    id: 'calm',
    label: 'Calm',
    clips: [{ shot: 0, secs: 3 }, { shot: 1, secs: 2.6 }, { shot: 2, secs: 3 }, { shot: 3, secs: 2.8 }, { shot: null, secs: 2.6 }],
  },
  {
    id: 'steady',
    label: 'Steady',
    clips: [{ shot: 0, secs: 1.8 }, { shot: 1, secs: 1.3 }, { shot: 2, secs: 1.7 }, { shot: 3, secs: 1.4 }, { shot: null, secs: 1.8 }],
  },
  {
    id: 'quick',
    label: 'Quick',
    clips: [
      { shot: 0, secs: 0.8 },
      { shot: 0, secs: 0.5, close: true },
      { shot: 1, secs: 0.7 },
      { shot: 1, secs: 0.5, close: true },
      { shot: 2, secs: 0.8 },
      { shot: 2, secs: 0.5, close: true },
      { shot: 3, secs: 0.5, close: true },
      { shot: 3, secs: 0.8 },
      { shot: null, secs: 1.4 },
    ],
  },
];
export const clipsFor = (pace: Pace) => (PACES.find((p) => p.id === pace) ?? PACES[1]).clips;
export const lengthOf = (clips: readonly Clip[]) => clips.reduce((sum, c) => sum + c.secs, 0);

/* ---- Takes: what came back from the shoot. No fault means it's a keeper. ---- */

export type Fault = 'blur' | 'dark' | 'crooked' | 'close' | 'bright' | 'missed' | 'thumb' | 'shaky';
export const TAKES: { shot: number; fault?: Fault; note?: string }[] = [
  { shot: 1, fault: 'blur', note: 'Out of focus' },
  { shot: 0 },
  { shot: 3, fault: 'crooked', note: 'Crooked' },
  { shot: 2, fault: 'dark', note: 'Too dark' },
  { shot: 0, fault: 'thumb', note: 'Thumb in shot' },
  { shot: 3, fault: 'bright', note: 'Too bright' },
  { shot: 1 },
  { shot: 2, fault: 'shaky', note: 'Shaky' },
  { shot: 2 },
  { shot: 1, fault: 'close', note: 'Too close' },
  { shot: 0, fault: 'missed', note: 'Missed it' },
  { shot: 3 },
];

export type Mix = 'loud' | 'mixed' | 'voice';
export const MIXES: { id: Mix; label: string }[] = [
  { id: 'loud', label: 'Music too loud' },
  { id: 'mixed', label: 'Balanced' },
  { id: 'voice', label: 'Voice only' },
];

export type Grade = 'natural' | 'warm' | 'mono';
export const GRADES: { id: Grade; label: string }[] = [
  { id: 'natural', label: 'Natural' },
  { id: 'warm', label: 'Warm' },
  { id: 'mono', label: 'Black and white' },
];

export type Caption = 'none' | 'small' | 'big';
export const CAPTIONS: { id: Caption; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'small', label: 'Subtitles' },
  { id: 'big', label: 'Big words' },
];

export type Shape = 'wide' | 'square' | 'tall';
/** `room` is how much width the title card has, in em. */
export const SHAPES: { id: Shape; label: string; use: string; room: number }[] = [
  { id: 'wide', label: 'Wide', use: 'Websites and TV', room: 52 },
  { id: 'square', label: 'Square', use: 'Social feeds', room: 24 },
  { id: 'tall', label: 'Tall', use: 'Reels and Shorts', room: 13.5 },
];

export const STEP = { takes: 1, pace: 2, sound: 3, colour: 4, captions: 5, sizes: 6, included: 7 } as const;

export const RAIL = [
  { id: 'takes', label: 'Takes', step: STEP.takes },
  { id: 'pace', label: 'Pace', step: STEP.pace },
  { id: 'sound', label: 'Sound', step: STEP.sound },
  { id: 'colour', label: 'Colour', step: STEP.colour },
  { id: 'captions', label: 'Captions', step: STEP.captions },
  { id: 'sizes', label: 'Sizes', step: STEP.sizes },
];

export type Delivery = 'film' | 'shorts' | 'captions' | 'sound';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'film', title: 'The full film', text: 'Edited, mixed and coloured, in 4K or 1080p, ready to publish.' },
  { id: 'shorts', title: 'Short versions', text: 'Cuts of 15, 30 and 60 seconds, shaped for each place you post.' },
  { id: 'captions', title: 'Captions', text: 'Timed to the voice and checked by a person.' },
  { id: 'sound', title: 'Separate sound', text: 'Voice, music and effects as their own files, so later changes are easy.' },
];
