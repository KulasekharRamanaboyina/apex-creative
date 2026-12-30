/** Content for the sample business on /services/seo: a neighbourhood flower shop. All made up. */

export const SAMPLE_NAME = 'Petal Pushers';

export type Query = 'fancy' | 'broad' | 'ready';
export const QUERIES: { id: Query; label: string; typed: string; looks: number; verdict: string }[] = [
  { id: 'fancy', label: 'Floral artistry', typed: 'floral artistry', looks: 30, verdict: 'Only florists say this' },
  { id: 'broad', label: 'Flowers', typed: 'flowers', looks: 40000, verdict: 'Most of them aren’t shopping' },
  { id: 'ready', label: 'Birthday flowers near me', typed: 'birthday flowers near me', looks: 900, verdict: 'They want to buy today' },
];

export type Fix = 'before' | 'words' | 'photos' | 'facts';
export const FIXES: { id: Fix; label: string; place: string; why: string[] }[] = [
  { id: 'before', label: 'As it was', place: 'Page 5', why: ['Nobody can tell', 'what it sells'] },
  { id: 'words', label: 'Add plain words', place: '14th', why: ['It says what', 'people type'] },
  { id: 'photos', label: 'Add photos', place: '9th', why: ['It shows what', 'they’ll get'] },
  { id: 'facts', label: 'Add prices', place: '5th', why: ['It answers', 'everything'] },
];

/** How many of twelve people are still there after each second, from 1 to 10. */
export const STAYED = [12, 12, 10, 8, 6, 5, 4, 3, 2, 1];
export const PEOPLE = [
  'ads/neha', 'social/regular', 'ads/karan', 'ads/usha',
  'social/foodie', 'ads/priya', 'ads/mohan', 'social/meera',
  'ads/vikram', 'ads/lata', 'social/dev', 'ads/arun',
];
/** The order they give up in, as places in the list above. */
export const LEAVE = [6, 1, 11, 4, 9, 2, 7, 0, 10, 3, 8, 5];

export type Listing = 'none' | 'basic' | 'full';
export const LISTINGS: { id: Listing; label: string }[] = [
  { id: 'none', label: 'Not on it' },
  { id: 'basic', label: 'Just a name' },
  { id: 'full', label: 'Filled in' },
];

export type Mention = 'paid' | 'blog' | 'paper';
export const MENTIONS: { id: Mention; label: string; verdict: string; why: string; from: string; to: string }[] = [
  { id: 'paid', label: '500 paid links', verdict: 'It backfires', why: 'Search engines spot fakes', from: '5th', to: '40th' },
  { id: 'blog', label: 'A wedding blog', verdict: 'A real recommendation', why: 'From people who used the shop', from: '5th', to: '4th' },
  { id: 'paper', label: 'The local paper', verdict: 'Everyone in town trusts it', why: 'So search engines do too', from: '5th', to: '3rd' },
];

export type Month = 'one' | 'three' | 'six';
export const MONTHS: { id: Month; label: string; place: number; visits: number; orders: number }[] = [
  { id: 'one', label: 'Month 1', place: 5, visits: 90, orders: 4 },
  { id: 'three', label: 'Month 3', place: 4, visits: 420, orders: 21 },
  { id: 'six', label: 'Month 6', place: 2, visits: 1300, orders: 65 },
];

export const STEP = { words: 1, page: 2, speed: 3, map: 4, trust: 5, results: 6, included: 7 } as const;
export const RAIL = [
  { id: 'words', label: 'Words', step: STEP.words },
  { id: 'page', label: 'Page', step: STEP.page },
  { id: 'speed', label: 'Speed', step: STEP.speed },
  { id: 'map', label: 'Map', step: STEP.map },
  { id: 'trust', label: 'Trust', step: STEP.trust },
  { id: 'results', label: 'Results', step: STEP.results },
];

export type Delivery = 'check' | 'pages' | 'listing' | 'report';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'check', title: 'A full check-up', text: 'We find what’s slow, broken or missing on your site, and fix it.' },
  { id: 'pages', title: 'Pages people search for', text: 'Planned and written around the words your customers use.' },
  { id: 'listing', title: 'Your map listing, looked after', text: 'Photos, opening hours and replies to your reviews.' },
  { id: 'report', title: 'A clear monthly report', text: 'Where you show up, who came and what we’d do next.' },
];
