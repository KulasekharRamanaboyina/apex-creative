/** Content for the sample business on /services/social-media-marketing: a neighbourhood bakery. All made up. */

export const SAMPLE_NAME = 'Bake My Day';

export type Habit = 'whenever' | 'daily' | 'planned';
export const HABITS: { id: Habit; label: string; verdict: string; detail: string }[] = [
  { id: 'whenever', label: 'Now and then', verdict: 'People forget you', detail: 'Three posts, then silence' },
  { id: 'daily', label: 'Every single day', verdict: 'You run out of ideas', detail: 'Gone by the second week' },
  { id: 'planned', label: 'With a plan', verdict: 'Ready before it starts', detail: 'Three good posts a week' },
];

export type Look = 'before' | 'after';
export const LOOKS: { id: Look; label: string }[] = [
  { id: 'before', label: 'Before' },
  { id: 'after', label: 'After' },
];

export type Kind = 'photo' | 'video' | 'story' | 'swipe';
export const KINDS: { id: Kind; label: string }[] = [
  { id: 'photo', label: 'A photo' },
  { id: 'video', label: 'A video' },
  { id: 'story', label: 'A poll' },
  { id: 'swipe', label: 'A how-to' },
];

/** How many people see a post made at each hour, from 6 am to 10 pm. */
export const FIRST_HOUR = 6;
export const SEEN = [120, 260, 380, 300, 340, 420, 640, 560, 480, 760, 980, 860, 620, 540, 580, 430, 210];
export const PEAK = FIRST_HOUR + SEEN.indexOf(Math.max(...SEEN));
export const hourName = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? 'am' : 'pm'}`;
export const mood = (hour: number) => {
  if (hour < 9) return 'Rushing out of the door';
  if (hour < 12) return 'Busy at work';
  if (hour < 14) return 'On their lunch break';
  if (hour < 15) return 'Back at work';
  if (hour < 18) return 'Hungry for something sweet';
  if (hour < 20) return 'Making dinner';
  return 'Winding down for bed';
};

export type Reply = 'nothing' | 'canned' | 'real';
export const REPLIES: { id: Reply; label: string; says: string | null; then: string; result: string }[] = [
  { id: 'nothing', label: 'Say nothing', says: null, then: 'She asks another bakery', result: 'No cake sold' },
  { id: 'canned', label: 'Copy and paste', says: 'Thanks for your comment!', then: 'She still doesn’t know', result: 'No cake sold' },
  { id: 'real', label: 'Really answer', says: 'We do! Chocolate or vanilla?', then: 'She orders for Saturday', result: '1 cake sold' },
];

export type Partner = 'star' | 'foodie' | 'regular';
export const PARTNERS: { id: Partner; label: string; name: string; who: string; follow: number; near: number; came: number; verdict: string }[] = [
  { id: 'star', label: 'A big star', name: 'Kabir', who: 'Famous everywhere', follow: 2000000, near: 400, came: 12, verdict: 'Lots of fans, all far away' },
  { id: 'foodie', label: 'A local food fan', name: 'Rahul', who: 'Eats his way round town', follow: 8000, near: 5000, came: 140, verdict: 'His followers live round the corner' },
  { id: 'regular', label: 'A happy customer', name: 'Anita', who: 'Here every Sunday', follow: 300, near: 250, came: 20, verdict: 'Small, but her friends trust her' },
];

export const STEP = { plan: 1, look: 2, make: 3, timing: 4, replies: 5, partners: 6, included: 7 } as const;
export const RAIL = [
  { id: 'plan', label: 'Plan', step: STEP.plan },
  { id: 'look', label: 'Look', step: STEP.look },
  { id: 'make', label: 'Make', step: STEP.make },
  { id: 'timing', label: 'Timing', step: STEP.timing },
  { id: 'replies', label: 'Replies', step: STEP.replies },
  { id: 'partners', label: 'Partners', step: STEP.partners },
];

export type Delivery = 'month' | 'shoots' | 'inbox' | 'report';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'month', title: 'A month of posts, ready to\u00a0go', text: 'Planned, designed and written. You see everything before it goes out.' },
  { id: 'shoots', title: 'Photos and videos', text: 'Made for each place you post, in one look people recognise.' },
  { id: 'inbox', title: 'Comments answered', text: 'In your voice, with the tricky ones passed to you.' },
  { id: 'report', title: 'A clear monthly report', text: 'What people liked, what they ignored and what we’d post next.' },
];
