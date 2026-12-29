/** Content for the sample campaign on /services/landing-pages. All made up. */

export const SAMPLE_NAME = 'First Light';
export const CUP = '/images/landing/cup.webp';

export type Focus = 'home' | 'landing';
export const FOCUSES: { id: Focus; label: string }[] = [
  { id: 'home', label: 'Homepage' },
  { id: 'landing', label: 'Landing page' },
];

export type Match = 'mismatch' | 'match';
export const MATCHES: { id: Match; label: string }[] = [
  { id: 'mismatch', label: 'Broken promise' },
  { id: 'match', label: 'Kept promise' },
];

export type Question = 'what' | 'why' | 'trust' | 'now';
export const QUESTIONS: { id: Question; label: string }[] = [
  { id: 'what', label: 'What is it?' },
  { id: 'why', label: 'Why should I care?' },
  { id: 'trust', label: 'Can I trust you?' },
  { id: 'now', label: 'What do I do?' },
];

export type Form = 'long' | 'short';
export const FORMS: { id: Form; label: string }[] = [
  { id: 'long', label: 'Long form' },
  { id: 'short', label: 'Short form' },
];
export const LONG_FORM = ['Title', 'Full name', 'Email', 'Phone', 'Date of birth', 'Address', 'Job title', 'How did you hear?'];

export type Pick = 'none' | 'a' | 'b';
export const PICKS: { id: Exclude<Pick, 'none'>; label: string }[] = [
  { id: 'a', label: 'Page A' },
  { id: 'b', label: 'Page B' },
];

export type Reply = 'them' | 'you';
export const REPLIES: { id: Reply; label: string }[] = [
  { id: 'them', label: 'What they see' },
  { id: 'you', label: 'What you see' },
];
export const SIGN_UPS = [
  { who: 'Maya', from: 'Instagram ad' },
  { who: 'Tom', from: 'Google search' },
  { who: 'Priya', from: 'Email' },
  { who: 'Sam', from: 'Instagram ad' },
];

export const STEP = { focus: 1, match: 2, order: 3, form: 4, test: 5, reply: 6, included: 7 } as const;

export const RAIL = [
  { id: 'focus', label: 'Focus', step: STEP.focus },
  { id: 'match', label: 'Match', step: STEP.match },
  { id: 'order', label: 'Order', step: STEP.order },
  { id: 'form', label: 'Form', step: STEP.form },
  { id: 'test', label: 'Test', step: STEP.test },
  { id: 'reply', label: 'Reply', step: STEP.reply },
];

export type Delivery = 'page' | 'form' | 'test' | 'template';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'page', title: 'Your landing page', text: 'Written, designed and built, for phones and computers.' },
  { id: 'form', title: 'A form that’s wired up', text: 'Sign-ups go straight to your inbox or customer list, with tracking in place.' },
  { id: 'test', title: 'A second version', text: 'Ready to test against the first, so the better one wins.' },
  { id: 'template', title: 'A template to reuse', text: 'Swap the words and picture, and your next campaign has its page.' },
];
