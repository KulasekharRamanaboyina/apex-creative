/** Content for the sample articles written live on /services/content-marketing. All made up. */

export type Angle = 'useful' | 'surprising' | 'honest';

export interface Topic {
  id: string;
  label: string;
  /** Used until the visitor types their own. */
  name: string;
  image: string;
  /** Finishes “All we know about …” on the cover of the guide. */
  subject: string;
  /** What customers ask. The first is the one that gets answered. */
  questions: [string, string, string, string];
  /** The headline nobody opens, then three better ones. *Stars* mark the highlighted words. */
  bland: string;
  headlines: Record<Angle, string>;
  /** The first draft, in order. Waffle gets cut; {name} is the business. */
  draft: { text: string; waffle?: boolean }[];
}

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&h=1100&q=80`;

export const TOPICS: Topic[] = [
  {
    id: 'cafe',
    label: 'Café',
    name: 'Corner Cup',
    image: photo('1509042239860-f550ce710b93'),
    subject: 'coffee',
    questions: ['Why is my coffee bitter?', 'How much coffee per cup?', 'Do coffee beans go off?', 'Is dark roast stronger?'],
    bland: 'Coffee Tips and Tricks',
    headlines: {
      useful: 'Fix bitter coffee in *30 seconds.*',
      surprising: 'Your coffee is fine. *Your kettle isn’t.*',
      honest: 'We made *bitter coffee* for a year.',
    },
    draft: [
      { text: 'In today’s fast-paced world, coffee is more than a drink.', waffle: true },
      { text: 'Boiling water makes coffee bitter.' },
      { text: 'At {name}, we are passionate about quality.', waffle: true },
      { text: 'Let the kettle sit for 30 seconds.' },
      { text: 'There are many factors to consider.', waffle: true },
      { text: 'Still bitter? Grind it coarser.' },
    ],
  },
  {
    id: 'furniture',
    label: 'Furniture store',
    name: 'Green Room',
    image: photo('1586023492125-27b2c045efd7'),
    subject: 'sofas',
    questions: ['What size sofa do I need?', 'How long should a sofa last?', 'Can I wash the covers?', 'Is leather hard to look after?'],
    bland: 'Sofa Buying Guide',
    headlines: {
      useful: 'Measure *this* before you buy a sofa.',
      surprising: 'Your sofa fits. *Your door doesn’t.*',
      honest: 'The sofa we tell people *not to buy.*',
    },
    draft: [
      { text: 'Choosing a new sofa can be a daunting process.', waffle: true },
      { text: 'Measure your front door first.' },
      { text: 'Look no further than {name}.', waffle: true },
      { text: 'Tape the sofa’s shape on the floor.' },
      { text: 'Comfort and style go hand in hand.', waffle: true },
      { text: 'Live with the tape for a weekend.' },
    ],
  },
  {
    id: 'gym',
    label: 'Gym',
    name: 'Iron Yard',
    image: photo('1571019613454-1cb2f99b2d8b'),
    subject: 'training',
    questions: ['How do I start at the gym?', 'How often should I go?', 'What should I wear?', 'Do I need a trainer?'],
    bland: 'Top Fitness Tips',
    headlines: {
      useful: 'Your first week, *planned for you.*',
      surprising: 'On day one, *do less.*',
      honest: '*Everyone* feels lost at first.',
    },
    draft: [
      { text: 'Fitness is a journey, not a destination.', waffle: true },
      { text: 'Go twice in your first week.' },
      { text: '{name} is your one-stop fitness solution.', waffle: true },
      { text: 'Stop while you still feel fresh.' },
      { text: 'Of course, everybody is different.', waffle: true },
      { text: 'Write down what you did.' },
    ],
  },
  {
    id: 'bakery',
    label: 'Bakery',
    name: 'Sugar & Stone',
    image: photo('1486427944299-d1955d23e34d'),
    subject: 'cake',
    questions: ['How much cake do I need?', 'How early should I order?', 'Can I freeze a cake?', 'Which cakes travel well?'],
    bland: 'Cake Ordering FAQs',
    headlines: {
      useful: 'How much cake for *30 people?*',
      surprising: 'Order *less cake* than you think.',
      honest: 'You’re about to order *too much cake.*',
    },
    draft: [
      { text: 'Every celebration deserves a special cake.', waffle: true },
      { text: 'Count who’ll stay to the end.' },
      { text: 'At {name}, we bake with love and passion.', waffle: true },
      { text: 'Order one slice for each of them.' },
      { text: 'The possibilities are truly endless.', waffle: true },
      { text: 'Pick a cake that cuts cleanly.' },
    ],
  },
];

export const ANGLES: { id: Angle; label: string }[] = [
  { id: 'useful', label: 'Useful' },
  { id: 'surprising', label: 'Surprising' },
  { id: 'honest', label: 'Honest' },
];

export type Edit = 'draft' | 'edits' | 'done';
export const EDITS: { id: Edit; label: string }[] = [
  { id: 'draft', label: 'First draft' },
  { id: 'edits', label: 'Our edits' },
  { id: 'done', label: 'Finished' },
];

export type Cut = 'whole' | 'cut';
export const CUTS: { id: Cut; label: string }[] = [
  { id: 'whole', label: 'One article' },
  { id: 'cut', label: 'Four pieces' },
];

export type Pace = 'light' | 'steady' | 'busy';
export type Item = 'Article' | 'Post' | 'Email' | 'Video';
/** Four weeks: what goes out on which day (1 to 5). An article takes up two days. */
export const PACES: { id: Pace; label: string; weeks: Partial<Record<number, Item>>[] }[] = [
  { id: 'light', label: 'Light', weeks: [{ 1: 'Article' }, { 3: 'Post' }, { 2: 'Email' }, { 4: 'Post' }] },
  {
    id: 'steady',
    label: 'Steady',
    weeks: [{ 1: 'Article', 4: 'Post' }, { 2: 'Video', 5: 'Email' }, { 1: 'Article', 4: 'Post' }, { 2: 'Video', 5: 'Email' }],
  },
  {
    id: 'busy',
    label: 'Busy',
    weeks: [
      { 1: 'Article', 3: 'Post', 4: 'Video', 5: 'Email' },
      { 1: 'Post', 2: 'Article', 4: 'Post', 5: 'Video' },
      { 1: 'Article', 3: 'Post', 4: 'Video', 5: 'Email' },
      { 1: 'Post', 2: 'Article', 4: 'Post', 5: 'Video' },
    ],
  },
];

export type Age = 'week' | 'months' | 'year';
/** How many of each crowd have turned up by then. Made up, to show the idea. */
export const AGES: { id: Age; label: string; note: string; advert: number; article: number }[] = [
  { id: 'week', label: 'Week one', note: 'The advert’s winning.', advert: 26, article: 3 },
  { id: 'months', label: 'Three months', note: 'The advert’s over.', advert: 0, article: 14 },
  { id: 'year', label: 'One year', note: 'Still bringing people in.', advert: 0, article: 36 },
];

export const STEP = { question: 1, headline: 2, draft: 3, reuse: 4, rhythm: 5, last: 6, included: 7 } as const;

export const RAIL = [
  { id: 'question', label: 'Question', step: STEP.question },
  { id: 'headline', label: 'Headline', step: STEP.headline },
  { id: 'draft', label: 'Edit', step: STEP.draft },
  { id: 'reuse', label: 'Reuse', step: STEP.reuse },
  { id: 'rhythm', label: 'Rhythm', step: STEP.rhythm },
  { id: 'last', label: 'Results', step: STEP.last },
];

export type Delivery = 'plan' | 'article' | 'guide' | 'posts';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'plan', title: 'Content plan', text: 'What to publish, when and why, mapped to the questions your customers ask.' },
  { id: 'article', title: 'Finished articles', text: 'Researched, written, edited and laid out, ready to publish.' },
  { id: 'guide', title: 'Guides to download', text: 'Longer pieces as designed PDFs, for people who want the detail.' },
  { id: 'posts', title: 'Posts and emails', text: 'Each article cut into smaller pieces for social media and your newsletter.' },
];
