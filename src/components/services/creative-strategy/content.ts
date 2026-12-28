/** Content for the sample campaigns that are planned live on /services/creative-strategy. All made up. */

export type Nerve = 'safe' | 'brave' | 'wild';

export interface Campaign {
  id: string;
  label: string;
  /** Used until the visitor types their own. */
  name: string;
  image: string;
  problem: string;
  truth: string;
  /** The idea, at three levels of nerve. 'brave' is the one the campaign runs with. */
  ideas: Record<Nerve, string>;
  audience: { who: string; wants: string; worries: string; find: string };
  /** One sentence, then three reasons to believe it. */
  support: string;
  proof: [string, string, string];
  dont: string;
  /** What each channel says while it does its one job. The poster says the idea itself. */
  says: { comment: string; subject: string; button: string };
  /** What people choose instead, always in this order: mass market, quickest, most expensive, everyday, do it yourself, specialist, online. */
  rivals: [string, string, string, string, string, string, string];
}

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&h=1100&q=80`;

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'cafe',
    label: 'Café',
    name: 'Corner Cup',
    image: photo('1509042239860-f550ce710b93'),
    problem: 'Mondays are empty.',
    truth: 'Nobody hates coffee. They hate Monday.',
    ideas: { safe: 'Half-price coffee on Mondays.', brave: 'The Monday Rescue.', wild: 'We’re cancelling Monday.' },
    audience: { who: 'The 8 a.m. commuter', wants: 'Five calm minutes', worries: 'Missing the train', find: 'On the walk to the station' },
    support: 'The week starts better with ten quiet minutes and a proper coffee.',
    proof: ['Ready in three minutes', 'Seats kept free till 9', 'Second cup on us'],
    dont: 'Talk about beans.',
    says: { comment: 'Save me a seat!', subject: 'Your second cup’s on us', button: 'Save my seat' },
    rivals: ['Chain café', 'Station kiosk', 'Hotel lounge', 'High-street bakery', 'Coffee at home', 'Roastery', 'Delivery app'],
  },
  {
    id: 'furniture',
    label: 'Furniture store',
    name: 'Green Room',
    image: photo('1586023492125-27b2c045efd7'),
    problem: 'People look, then leave.',
    truth: 'They’re not short of taste. They’re scared of choosing wrong.',
    ideas: { safe: 'Free returns on every chair.', brave: 'Live with it first.', wild: 'Please break up with our sofa.' },
    audience: { who: 'The first-home couple', wants: 'A sofa that lasts', worries: 'Getting it wrong', find: 'Saving rooms at night' },
    support: 'Have it at home for a month. Keep it only if you still love it.',
    proof: ['30 days at home', 'We collect it', 'No questions'],
    dont: 'Say “timeless”.',
    says: { comment: 'We kept ours!', subject: 'Day 30. Is it staying?', button: 'Try it at home' },
    rivals: ['Flat-pack giant', 'Supermarket aisle', 'Designer showroom', 'Department store', 'Second-hand', 'Cabinet maker', 'Online only'],
  },
  {
    id: 'gym',
    label: 'Gym',
    name: 'Iron Yard',
    image: photo('1571019613454-1cb2f99b2d8b'),
    problem: 'New members stop coming.',
    truth: 'They don’t hate exercise. They hate being watched.',
    ideas: { safe: 'First month free.', brave: 'Nobody’s watching.', wild: 'The gym with no mirrors.' },
    audience: { who: 'The nervous starter', wants: 'To feel stronger', worries: 'Looking silly', find: 'Searching home workouts' },
    support: 'Small groups, no mirrors and a coach who remembers your first day too.',
    proof: ['Eight to a class', 'No mirrors', 'Beginners only at 7'],
    dont: 'Show six-packs.',
    says: { comment: 'Finally, my kind of gym', subject: 'Same time on Tuesday?', button: 'Book a class' },
    rivals: ['Big chain gym', '24-hour gym', 'Hotel spa', 'Leisure centre', 'Home workouts', 'Personal trainer', 'Fitness app'],
  },
  {
    id: 'bakery',
    label: 'Bakery',
    name: 'Sugar & Stone',
    image: photo('1486427944299-d1955d23e34d'),
    problem: 'Orders only come for birthdays.',
    truth: 'People don’t need a reason for cake. They need permission.',
    ideas: { safe: 'Order cakes online.', brave: 'Happy Tuesday.', wild: 'Birthdays are overrated.' },
    audience: { who: 'The office planner', wants: 'An easy win', worries: 'Ordering too late', find: 'In the team chat' },
    support: 'A box of six for an ordinary day, at your desk by three.',
    proof: ['Order by noon', 'Boxes of six', 'Delivered by three'],
    dont: 'Mention birthdays.',
    says: { comment: 'Who ordered these?!', subject: 'Friday needs cake too', button: 'Order a box' },
    rivals: ['Supermarket cake', 'Corner shop', 'Hotel patisserie', 'High-street bakery', 'Baking at home', 'Wedding baker', 'Gift website'],
  },
];

export const NERVES: { id: Nerve; label: string; level: number; verdict: string }[] = [
  { id: 'safe', label: 'Safe', level: 1, verdict: 'Easy to approve. Easy to forget.' },
  { id: 'brave', label: 'Brave', level: 2, verdict: 'Clear, yours, and it can run for years.' },
  { id: 'wild', label: 'Wild', level: 3, verdict: 'Loud for a week. Hard to repeat.' },
];

type Spot = [x: number, y: number];
export interface Axis {
  id: string;
  label: string;
  /** Left, right, bottom, top. */
  ends: [string, string, string, string];
  /** Where each rival sits, in % from the left and bottom. Same order as Campaign.rivals. */
  spots: Spot[];
  /** The corner nobody has taken, and what standing there means. */
  open: 'top-left' | 'top-right' | 'bottom-left';
  claim: string;
}

export const AXES: Axis[] = [
  {
    id: 'price',
    label: 'Price and warmth',
    ends: ['Low price', 'High price', 'Formal', 'Friendly'],
    spots: [[16, 38], [17, 12], [83, 13], [34, 25], [18, 84], [66, 34], [31, 66]],
    open: 'top-right',
    claim: 'Worth more. Still friendly.',
  },
  {
    id: 'speed',
    label: 'Speed and care',
    ends: ['Fast', 'Slow', 'Basic', 'Personal'],
    spots: [[17, 37], [16, 12], [83, 85], [34, 25], [82, 13], [67, 66], [67, 35]],
    open: 'top-left',
    claim: 'Quick. Still personal.',
  },
  {
    id: 'style',
    label: 'Style and mood',
    ends: ['Classic', 'Modern', 'Playful', 'Serious'],
    spots: [[67, 66], [83, 86], [17, 87], [34, 75], [67, 15], [17, 62], [82, 35]],
    open: 'bottom-left',
    claim: 'Classic. Never stuffy.',
  },
];

export type Attention = 'glance' | 'pause' | 'read';
export const ATTENTIONS: { id: Attention; label: string; where: string; level: number }[] = [
  { id: 'glance', label: '3 seconds', where: 'Driving past a billboard', level: 1 },
  { id: 'pause', label: '10 seconds', where: 'Stopping on a post', level: 2 },
  { id: 'read', label: '1 minute', where: 'Reading your website', level: 3 },
];

export type ChannelId = 'posters' | 'social' | 'email' | 'website';
export const CHANNELS: { id: ChannelId; name: string; job: string }[] = [
  { id: 'posters', name: 'Posters', job: 'Get noticed' },
  { id: 'social', name: 'Social', job: 'Get talked about' },
  { id: 'email', name: 'Email', job: 'Bring them back' },
  { id: 'website', name: 'Website', job: 'Turn it into sales' },
];

export type GoalId = 'launch' | 'steady' | 'quiet' | 'online';
/** Which channel leads for each goal, and the weeks (of six) each one runs. */
export const GOALS: { id: GoalId; label: string; lead: ChannelId; weeks: Record<ChannelId, number[]> }[] = [
  { id: 'launch', label: 'Launch something', lead: 'posters', weeks: { posters: [1, 2, 3], social: [2, 3, 4, 5], email: [4, 5, 6], website: [1, 2, 3, 4, 5, 6] } },
  { id: 'steady', label: 'Stay in mind', lead: 'social', weeks: { posters: [1, 5], social: [1, 2, 3, 4, 5, 6], email: [2, 4, 6], website: [1, 2, 3, 4, 5, 6] } },
  { id: 'quiet', label: 'Fill quiet days', lead: 'email', weeks: { posters: [2, 3], social: [1, 2, 4, 5], email: [1, 3, 5, 6], website: [2, 3, 4, 5, 6] } },
  { id: 'online', label: 'Sell online', lead: 'website', weeks: { posters: [1], social: [1, 2, 3, 4], email: [3, 4, 6], website: [1, 2, 3, 4, 5, 6] } },
];

export type Output = 'poster' | 'video' | 'email';
/** `uses` lists the numbered lines of the brief that each piece is made from. */
export const OUTPUTS: { id: Output; label: string; uses: number[] }[] = [
  { id: 'poster', label: 'A poster', uses: [3, 4] },
  { id: 'video', label: 'A video', uses: [2, 3, 4] },
  { id: 'email', label: 'An email', uses: [1, 3, 4] },
];

export const STEP = { audience: 1, gap: 2, idea: 3, message: 4, plan: 5, brief: 6 } as const;

export const RAIL = [
  { id: 'audience', label: 'People', step: STEP.audience },
  { id: 'gap', label: 'Gap', step: STEP.gap },
  { id: 'idea', label: 'Idea', step: STEP.idea },
  { id: 'message', label: 'Message', step: STEP.message },
  { id: 'plan', label: 'Plan', step: STEP.plan },
  { id: 'brief', label: 'Brief', step: STEP.brief },
];

export const INCLUDED = [
  { title: 'Strategy deck', text: 'The audience, the gap, the idea and the plan in one clear presentation.' },
  { title: 'Position map', text: 'Where your competitors stand, and the space that’s free for you.' },
  { title: 'Message guide', text: 'What to say first, second and third, with wording your team can use.' },
  { title: 'Creative briefs', text: 'A one-page brief format, so designers, writers and agencies start from the same place.' },
];
