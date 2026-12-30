/** Content for the sample business on /services/performance-marketing: a shoe shop running ads. All made up. */

export const SAMPLE_NAME = 'Sole Mates';
export const PRICE = 40;
export const BUDGET = 1000;

export type Crowd = 'everyone' | 'nearby' | 'looking';
export const CROWDS: { id: Crowd; label: string; pairs: number; verdict: string }[] = [
  { id: 'everyone', label: 'Everyone', pairs: 1, verdict: 'Most of them don’t care' },
  { id: 'nearby', label: 'People nearby', pairs: 3, verdict: 'Closer, but still a guess' },
  { id: 'looking', label: 'Shoe shoppers', pairs: 8, verdict: 'They already want shoes' },
];
/** Eight people, what they are up to, and whether they live near the shop. */
export const PEOPLE: { who: string; doing: string; near: boolean; looking: boolean }[] = [
  { who: 'neha', doing: 'Wants sneakers', near: true, looking: true },
  { who: 'mohan', doing: 'Reading the news', near: false, looking: false },
  { who: 'usha', doing: 'Watching a film', near: true, looking: false },
  { who: 'vikram', doing: 'Comparing shoes', near: true, looking: true },
  { who: 'priya', doing: 'Planning a party', near: true, looking: false },
  { who: 'karan', doing: 'Starting to run', near: true, looking: true },
  { who: 'lata', doing: 'Booking a train', near: false, looking: false },
  { who: 'arun', doing: 'Learning guitar', near: false, looking: false },
];

export type Place = 'search' | 'social' | 'website';
export const PLACES: { id: Place; label: string }[] = [
  { id: 'search', label: 'In a search' },
  { id: 'social', label: 'In their feed' },
  { id: 'website', label: 'On a website' },
];

export type Ad = 'shoe' | 'grass' | 'offer';
/** `sold` is what each one sells on a third of the budget. `most` and `slows` shape how that grows with more money. */
export const ADS: { id: Ad; label: string; line: string; why: string; most: number; slows: number }[] = [
  { id: 'shoe', label: 'The shoe', line: 'Fresh pair.', why: 'Nice shoe, but it could be any shop’s.', most: 17.3, slows: 200 },
  { id: 'grass', label: 'The feeling', line: 'Feet up.', why: 'People see themselves in it, so they stop and look.', most: 96, slows: 600 },
  { id: 'offer', label: 'The discount', line: '20% off.', why: 'It gets clicks, then people wait for the next sale.', most: 31.2, slows: 250 },
];
export const WINNER: Ad = 'grass';
/** Pairs sold when an ad gets `money`. Each extra dollar brings a little less than the one before. */
export const soldBy = (ad: (typeof ADS)[number], money: number) => Math.round(ad.most * (1 - Math.exp(-money / ad.slows)));

export type Day = 'one' | 'two' | 'three';
export const DAYS: { id: Day; label: string }[] = [
  { id: 'one', label: 'Monday' },
  { id: 'two', label: 'Wednesday' },
  { id: 'three', label: 'Friday' },
];

export type Report = 'spent' | 'sold' | 'next';
export const REPORTS: { id: Report; label: string }[] = [
  { id: 'spent', label: 'What did we spend?' },
  { id: 'sold', label: 'What did we sell?' },
  { id: 'next', label: 'What’s next?' },
];
/** How the best plan shares out the budget, and the sales it brought each week. */
export const PLAN: Record<Ad, number> = { shoe: 150, grass: 700, offer: 150 };
export const PAIRS = ADS.reduce((all, ad) => all + soldBy(ad, PLAN[ad.id]), 0);
export const WEEKS = [14, 19, 25, PAIRS - 58];

export const STEP = { buyers: 1, ads: 2, test: 3, budget: 4, reminders: 5, results: 6, included: 7 } as const;
export const RAIL = [
  { id: 'buyers', label: 'Buyers', step: STEP.buyers },
  { id: 'ads', label: 'Ads', step: STEP.ads },
  { id: 'test', label: 'Test', step: STEP.test },
  { id: 'budget', label: 'Budget', step: STEP.budget },
  { id: 'reminders', label: 'Reminders', step: STEP.reminders },
  { id: 'results', label: 'Results', step: STEP.results },
];

export type Delivery = 'ads' | 'managed' | 'leads' | 'report';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'ads', title: 'Ads in every size', text: 'Images and videos made for search, social and websites.' },
  { id: 'managed', title: 'Campaigns looked after', text: 'We set them up, watch them and switch off what isn’t working.' },
  { id: 'leads', title: 'Leads sent to your team', text: 'When someone asks a question, the right person hears about it.' },
  { id: 'report', title: 'A clear monthly report', text: 'What you spent, what it sold and what we’d do next.' },
];
