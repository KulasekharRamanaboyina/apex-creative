/** Content for the sample shop on /services/ecommerce. All made up. */

export const SAMPLE_NAME = 'Night Owl';

export type Kind = 'tee' | 'tote' | 'cap' | 'mug';
export const PRICES: Record<Kind, number> = { tee: 28, tote: 18, cap: 22, mug: 14 };
export const NAMES: Record<Kind, string> = { tee: 'The tee', tote: 'The tote', cap: 'The cap', mug: 'The mug' };

export type Tint = 'white' | 'gold' | 'ink';
export const TINTS: { id: Tint; label: string }[] = [
  { id: 'gold', label: 'Yellow' },
  { id: 'ink', label: 'Black' },
  { id: 'white', label: 'White' },
];

export type Aisle = 'all' | Kind;
export const AISLES: { id: Aisle; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tee', label: 'Tees' },
  { id: 'tote', label: 'Totes' },
  { id: 'cap', label: 'Caps' },
  { id: 'mug', label: 'Mugs' },
];

export type Load = 'one' | 'two' | 'three';
export const LOADS: { id: Load; label: string; kinds: Kind[] }[] = [
  { id: 'one', label: 'Just the tee', kinds: ['tee'] },
  { id: 'two', label: 'Add a mug', kinds: ['tee', 'mug'] },
  { id: 'three', label: 'And a tote', kinds: ['tee', 'mug', 'tote'] },
];
/** Spend this much and delivery is free. */
export const FREE_FROM = 40;

export type Pay = 'phone' | 'card' | 'later';
export const PAYS: { id: Pay; label: string; receipt: string }[] = [
  { id: 'phone', label: 'By phone', receipt: 'Phone' },
  { id: 'card', label: 'By card', receipt: 'Card' },
  { id: 'later', label: 'In three parts', receipt: '1 of 3' },
];

export type Stock = 'plenty' | 'last' | 'out';
export const STOCKS: { id: Stock; label: string }[] = [
  { id: 'plenty', label: 'Plenty left' },
  { id: 'last', label: 'Last one' },
  { id: 'out', label: 'Sold out' },
];

export type Leg = 'packed' | 'moving' | 'home';
export const LEGS: { id: Leg; label: string }[] = [
  { id: 'packed', label: 'Packed' },
  { id: 'moving', label: 'On its way' },
  { id: 'home', label: 'Delivered' },
];

export const STEP = { browse: 1, choose: 2, bag: 3, pay: 4, stock: 5, send: 6, included: 7 } as const;

export const RAIL = [
  { id: 'browse', label: 'Browse', step: STEP.browse },
  { id: 'choose', label: 'Choose', step: STEP.choose },
  { id: 'bag', label: 'Bag', step: STEP.bag },
  { id: 'pay', label: 'Pay', step: STEP.pay },
  { id: 'stock', label: 'Stock', step: STEP.stock },
  { id: 'send', label: 'Send', step: STEP.send },
];

export type Delivery = 'shop' | 'product' | 'checkout' | 'numbers';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'shop', title: 'Your online shop', text: 'Designed and built around what you sell, for phones and computers.' },
  { id: 'product', title: 'Product pages', text: 'One layout that makes every product look its best, ready for new ones.' },
  { id: 'checkout', title: 'A bag and checkout', text: 'Quick to use, easy to trust, and connected to your payments.' },
  { id: 'numbers', title: 'Sales tracking', text: 'See what’s selling, what isn’t, and where shoppers leave.' },
];
