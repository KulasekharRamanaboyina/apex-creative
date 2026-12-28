/** Content for the sample brands that are built live on /services/branding. */

export interface BrandColours {
  id: string;
  label: string;
  /** The colour people remember. */
  main: string;
  /** Text and marks on top of the main colour. */
  on: string;
  paper: string;
  ink: string;
  accent: string;
  /** The logo on paper, where the main colour is too pale to see. */
  onPaper?: string;
}

export const COLOURS: BrandColours[] = [
  { id: 'ember', label: 'Ember', main: '#c8371f', on: '#fff3e6', paper: '#fff3e6', ink: '#2a0f0b', accent: '#ffb627' },
  { id: 'moss', label: 'Moss', main: '#1f5d45', on: '#f1f5e4', paper: '#f1f5e4', ink: '#0e2219', accent: '#ff9b71' },
  { id: 'volt', label: 'Volt', main: '#d3fb3b', on: '#101210', paper: '#f4f6ee', ink: '#101210', accent: '#a58bff', onPaper: '#101210' },
  { id: 'berry', label: 'Berry', main: '#a51e47', on: '#ffe9ef', paper: '#ffe9ef', ink: '#3b0a1b', accent: '#ffb3c7' },
];

export type SymbolId = 'cup' | 'arch' | 'weight' | 'cake';
export type ToneId = 'friendly' | 'confident' | 'calm';

export interface Brand {
  id: string;
  label: string;
  /** Used until the visitor types their own. */
  name: string;
  symbol: SymbolId;
  colours: BrandColours;
  idea: string;
  /** Poster lines, broken at each |. */
  lines: Record<ToneId, string>;
  image: string;
}

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&h=1100&q=80`;

export const BRANDS: Brand[] = [
  {
    id: 'cafe',
    label: 'Café',
    name: 'Corner Cup',
    symbol: 'cup',
    colours: COLOURS[0],
    idea: 'The café that knows your order.',
    lines: { friendly: 'Morning!|The usual?', confident: 'Worth|waking|up for.', calm: 'Take the|slow table.' },
    image: photo('1495474472287-4d71bcdd2085'),
  },
  {
    id: 'furniture',
    label: 'Furniture store',
    name: 'Green Room',
    symbol: 'arch',
    colours: COLOURS[1],
    idea: 'Furniture you only buy once.',
    lines: { friendly: 'Go on,|have a sit.', confident: 'Built once.|Kept for life.', calm: 'A quieter|kind of home.' },
    image: photo('1555041469-a586c61ea9bc'),
  },
  {
    id: 'gym',
    label: 'Gym',
    name: 'Iron Yard',
    symbol: 'weight',
    colours: COLOURS[2],
    idea: 'The gym for people who hate gyms.',
    lines: { friendly: 'New here?|So were we.', confident: 'Stronger|by spring.', calm: 'One good hour,|just for you.' },
    image: photo('1534438327276-14e5300c3a48'),
  },
  {
    id: 'bakery',
    label: 'Bakery',
    name: 'Sugar & Stone',
    symbol: 'cake',
    colours: COLOURS[3],
    idea: 'The cake they talk about after.',
    lines: { friendly: 'Save us|a slice?', confident: 'Cake for|the big|days.', calm: 'Made slowly,|for good days.' },
    image: photo('1578985545062-69928b1d9587'),
  },
];

/** What everyone else says. */
export const SAME_AGAIN = [
  'Quality', 'Premium', 'Trusted', 'Passionate', 'Best in class', 'Leading',
  'Excellence', 'Innovative', 'Reliable', 'Solutions', 'Service', 'Value',
  'Tailored', 'Committed', 'Since 2010', 'Integrity', 'Dedicated', 'World-class',
  'Expert', 'Modern', 'Local', 'Friendly', 'Bespoke', 'Proven',
];

export type LogoStyle = 'symbol' | 'initial' | 'word';
export const LOGO_STYLES: { id: LogoStyle; label: string }[] = [
  { id: 'symbol', label: 'Symbol' },
  { id: 'initial', label: 'Initial' },
  { id: 'word', label: 'Name only' },
];

export const TONES: { id: ToneId; label: string }[] = [
  { id: 'friendly', label: 'Friendly' },
  { id: 'confident', label: 'Confident' },
  { id: 'calm', label: 'Calm' },
];

export type Place = 'sign' | 'bag' | 'phone';
export const PLACES: { id: Place; label: string }[] = [
  { id: 'sign', label: 'Shopfront' },
  { id: 'bag', label: 'Packaging' },
  { id: 'phone', label: 'Social media' },
];

export type Misuse = 'stretch' | 'recolour' | 'crowd';
export const MISUSES: { id: Misuse; label: string; rule: string }[] = [
  { id: 'stretch', label: 'Stretch it', rule: 'Scale the logo as one piece. Never stretch it.' },
  { id: 'recolour', label: 'Recolour it', rule: 'Use the brand colours. Never pick new ones.' },
  { id: 'crowd', label: 'Crowd it', rule: 'Leave clear space around the logo, always.' },
];

export const STEP = { idea: 1, logo: 2, colour: 3, voice: 4, places: 5, rules: 6 } as const;

export const RAIL = [
  { id: 'idea', label: 'Idea', step: STEP.idea },
  { id: 'logo', label: 'Logo', step: STEP.logo },
  { id: 'colour', label: 'Colour', step: STEP.colour },
  { id: 'voice', label: 'Voice', step: STEP.voice },
  { id: 'places', label: 'In use', step: STEP.places },
  { id: 'rules', label: 'Rules', step: STEP.rules },
];

export const INCLUDED = [
  { title: 'Brand guide', text: 'One PDF with the logo, colours, type, voice and the rules for using them.' },
  { title: 'Logo files', text: 'Vector and web versions of every logo, for print, screens and signs.' },
  { title: 'Online colour and type kit', text: 'Exact values in one place, ready for your designers and developers.' },
  { title: 'Usage rules', text: 'Clear space, smallest sizes and what not to do, so every supplier gets it right.' },
];
