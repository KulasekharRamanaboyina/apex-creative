/** Content for the sample shoot on /services/product-photography. All made up. */

export const SAMPLE_NAME = 'Loud & Clear';

export interface Cutout {
  src: string;
  /** Width divided by height. */
  ratio: number;
}
const cutout = (file: string, w: number, h: number): Cutout => ({ src: `/images/photography/${file}.webp`, ratio: w / h });

/** Products cut out of their photos, so they can stand on any background. */
export const FRONT = cutout('headphones-front', 871, 933);
export const SIDE = cutout('headphones-side', 905, 956);
export const CAMERA = cutout('camera', 560, 348);
export const LENS = cutout('lens', 375, 560);
export const MICROPHONE = cutout('microphone', 111, 560);
export const PHONE = cutout('phone', 322, 559);
export const WATCH = cutout('watch', 326, 442);

/** The untouched photos, three wide by two high. */
const photo = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${(w / 3) * 2}&q=75`;
export const FRONT_PHOTO = photo('1505740106531-4243f3831c78', 1500);
export const SIDE_PHOTO = photo('1505740420928-5e560c06d30e', 2400);
export const SIDE_SMALL = photo('1505740420928-5e560c06d30e', 360);

export type Light = 'side' | 'above' | 'behind';
/** `x` and `y` place the lamp, in percent of the stage. */
export const LIGHTS: { id: Light; label: string; x: number; y: number }[] = [
  { id: 'side', label: 'From the side', x: 9, y: 24 },
  { id: 'above', label: 'From above', x: 50, y: 5 },
  { id: 'behind', label: 'From behind', x: 50, y: 50 },
];

export type Backdrop = 'bold' | 'clean' | 'dramatic';
export const BACKDROPS: { id: Backdrop; label: string }[] = [
  { id: 'bold', label: 'Bold' },
  { id: 'clean', label: 'Clean' },
  { id: 'dramatic', label: 'Dramatic' },
];

export type Spot = 'cushion' | 'switch' | 'headband';
/** Where to look in the photo, 0 to 1 across and down. */
export const SPOTS: { id: Spot; label: string; x: number; y: number }[] = [
  { id: 'cushion', label: 'Cushion', x: 0.51, y: 0.59 },
  { id: 'switch', label: 'Switch', x: 0.7, y: 0.71 },
  { id: 'headband', label: 'Headband', x: 0.73, y: 0.23 },
];
export const ZOOM = 3;

export type Retouch = 'before' | 'after';
/** `cut` is how much of the picture is still untouched, in percent. */
export const RETOUCHES: { id: Retouch; label: string; cut: number }[] = [
  { id: 'before', label: 'Before', cut: 90 },
  { id: 'after', label: 'After', cut: 10 },
];

export type Range = 'mixed' | 'matched';
export const RANGES: { id: Range; label: string }[] = [
  { id: 'mixed', label: 'Mixed bag' },
  { id: 'matched', label: 'Matching set' },
];
/** `h` is the height in a matching set. `off` is how each one looked before: turned, sized, moved, lit. */
export const PRODUCTS: { item: Cutout; h: number; off: { turn: number; size: number; x: number; y: number; back: string; light: number } }[] = [
  { item: SIDE, h: 13, off: { turn: -24, size: 0.62, x: -3.4, y: 2.6, back: '#8b8c86', light: 0.7 } },
  { item: CAMERA, h: 9, off: { turn: 11, size: 1.35, x: 4, y: -1.6, back: '#ffffff', light: 1.7 } },
  { item: LENS, h: 13, off: { turn: 0, size: 0.6, x: 4.6, y: 3, back: '#2a2b29', light: 1.9 } },
  { item: MICROPHONE, h: 14, off: { turn: 58, size: 1.1, x: 0, y: 0, back: '#d8d4c8', light: 1.4 } },
  { item: PHONE, h: 13, off: { turn: -8, size: 1.5, x: -3, y: 4, back: '#a8a9a3', light: 0.6 } },
  { item: WATCH, h: 13, off: { turn: 32, size: 0.66, x: 3, y: -2.4, back: '#5c5d59', light: 0.75 } },
];

export type Use = 'shop' | 'social' | 'billboard';
export const USES: { id: Use; label: string }[] = [
  { id: 'shop', label: 'Online shop' },
  { id: 'social', label: 'Social post' },
  { id: 'billboard', label: 'Billboard' },
];

export const STEP = { light: 1, backdrop: 2, detail: 3, retouch: 4, range: 5, uses: 6, included: 7 } as const;

export const RAIL = [
  { id: 'light', label: 'Light', step: STEP.light },
  { id: 'backdrop', label: 'Backdrop', step: STEP.backdrop },
  { id: 'detail', label: 'Detail', step: STEP.detail },
  { id: 'retouch', label: 'Retouch', step: STEP.retouch },
  { id: 'range', label: 'Range', step: STEP.range },
  { id: 'uses', label: 'Uses', step: STEP.uses },
];

export type Delivery = 'shop' | 'cutouts' | 'closeups' | 'campaign';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'shop', title: 'Shop photos', text: 'On plain white, sized for your site and online stores.' },
  { id: 'cutouts', title: 'Cut-outs', text: 'No background, so you can drop them into any design.' },
  { id: 'closeups', title: 'Close-ups', text: 'The textures and little touches people can’t feel through a screen.' },
  { id: 'campaign', title: 'Campaign shots', text: 'Your product as the star, big enough to print.' },
];
