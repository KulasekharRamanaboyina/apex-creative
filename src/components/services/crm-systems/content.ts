/** Content for the sample business on /services/crm-systems: a company that paints front doors. All made up. */

export const SAMPLE_NAME = 'Fresh Coat';

export type Who = 'maya' | 'tom' | 'ines' | 'kofi' | 'priya' | 'sam' | 'june' | 'omar' | 'leo' | 'nina';
export const NAMES: Record<Who, string> = {
  maya: 'Maya',
  tom: 'Tom',
  ines: 'Ines',
  kofi: 'Kofi',
  priya: 'Priya',
  sam: 'Sam',
  june: 'June',
  omar: 'Omar',
  leo: 'Leo',
  nina: 'Nina',
};

export type Source = 'website' | 'ad' | 'email' | 'phone';
export const SOURCES: { id: Source; label: string; from: string }[] = [
  { id: 'website', label: 'Your website', from: 'From your website' },
  { id: 'ad', label: 'An ad', from: 'From an ad' },
  { id: 'email', label: 'An email', from: 'By email' },
  { id: 'phone', label: 'A phone call', from: 'By phone' },
];

export type Side = 'who' | 'said' | 'next';
export const SIDES: { id: Side; label: string }[] = [
  { id: 'who', label: 'Who it is' },
  { id: 'said', label: 'What was said' },
  { id: 'next', label: 'What’s next' },
];

export type Stage = 'new' | 'quoted' | 'booked' | 'done';
export const STAGES: { id: Stage; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'quoted', label: 'Quoted' },
  { id: 'booked', label: 'Booked' },
  { id: 'done', label: 'Done' },
];
/** What Maya's door costs. */
export const PRICE = 180;

export type Moment = 'asks' | 'quiet' | 'happy';
export const MOMENTS: { id: Moment; label: string; when: string; wait: string; send: string }[] = [
  { id: 'asks', label: 'Gets in touch', when: 'Maya asks', wait: 'One minute', send: 'A quick hello' },
  { id: 'quiet', label: 'Goes quiet', when: 'Maya goes quiet', wait: 'Three days', send: 'A gentle nudge' },
  { id: 'happy', label: 'Is all done', when: 'The door is done', wait: 'One week', send: 'A thank you' },
];

export type Mess = 'sheet' | 'inbox' | 'notebook';
export const MESSES: { id: Mess; label: string }[] = [
  { id: 'sheet', label: 'A spreadsheet' },
  { id: 'inbox', label: 'A full inbox' },
  { id: 'notebook', label: 'A notebook' },
];

export type View = 'week' | 'from' | 'waiting';
export const VIEWS: { id: View; label: string }[] = [
  { id: 'week', label: 'This week' },
  { id: 'from', label: 'How they found you' },
  { id: 'waiting', label: 'Who’s waiting' },
];

export const STEP = { catch: 1, know: 2, move: 3, nudge: 4, switch: 5, see: 6, included: 7 } as const;

export const RAIL = [
  { id: 'catch', label: 'Catch', step: STEP.catch },
  { id: 'know', label: 'Know', step: STEP.know },
  { id: 'move', label: 'Move', step: STEP.move },
  { id: 'nudge', label: 'Nudge', step: STEP.nudge },
  { id: 'switch', label: 'Switch', step: STEP.switch },
  { id: 'see', label: 'See', step: STEP.see },
];

export type Delivery = 'crm' | 'people' | 'joined' | 'guide';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'crm', title: 'Your CRM, set up', text: 'We help you pick one, then shape it around the way you sell.' },
  { id: 'people', title: 'Everyone moved in', text: 'Your customers and open jobs, tidied up and brought across.' },
  { id: 'joined', title: 'Everything joined up', text: 'Your website, ads and email feed it, and follow-ups send themselves.' },
  { id: 'guide', title: 'Training and a guide', text: 'We show your team how it works, and leave a plain guide behind.' },
];
