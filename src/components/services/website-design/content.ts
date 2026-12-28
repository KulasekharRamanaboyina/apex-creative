/** Content for the sample website that is "designed" live on /services/website-design. */

export type Layout = 'split' | 'photo' | 'centred';
export type Device = 'phone' | 'tablet' | 'desktop';

export const LAYOUTS: { id: Layout; label: string }[] = [
  { id: 'split', label: 'Side by side' },
  { id: 'photo', label: 'Photo first' },
  { id: 'centred', label: 'Centred' },
];

export const DEVICES: { id: Device; label: string }[] = [
  { id: 'phone', label: 'Phone' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'desktop', label: 'Desktop' },
];

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&h=1100&q=80`;
const card = (title: string, id: string) => ({
  title,
  image: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=480&h=360&q=75`,
});

export const BUSINESSES: Business[] = [
  {
    id: 'cafe',
    label: 'Café',
    headline: 'Coffee worth crossing town for.',
    keyword: 'Coffee',
    vague: 'Welcome to our website',
    who: 'For early starts and long catch-ups.',
    sub: 'Roasted here every morning. Open until late.',
    action: 'Book a table',
    links: ['Menu', 'Visit', 'Events'],
    cards: [
      card('Breakfast', '1525351484163-7529414344d8'),
      card('Lunch', '1504674900247-0877df9cc836'),
      card('Cakes', '1578985545062-69928b1d9587'),
    ],
    closing: 'Tables go fast on weekends.',
    alert: 'New table booking',
    image: photo('1495474472287-4d71bcdd2085'),
  },
  {
    id: 'clinic',
    label: 'Dental clinic',
    headline: 'A dentist you won’t put off.',
    keyword: 'dentist',
    vague: 'Committed to excellence in oral care',
    who: 'For nervous patients and busy families.',
    sub: 'Gentle care for the whole family, close to home.',
    action: 'Book a visit',
    links: ['Care', 'Team', 'Fees'],
    cards: [
      card('Check-ups', '1588776814546-1ffcf47267a5'),
      card('Aligners', '1609840114035-3c981b782dfe'),
      card('Our rooms', '1598256989800-fe5f95da9787'),
    ],
    closing: 'New patients are welcome.',
    alert: 'New appointment request',
    image: photo('1629909613654-28e377c37b09'),
  },
  {
    id: 'store',
    label: 'Furniture store',
    headline: 'Sofas made to stay.',
    keyword: 'Sofas',
    vague: 'Innovative solutions for modern living',
    who: 'For homes with kids, pets and film nights.',
    sub: 'Solid frames, washable covers, delivered to your door.',
    action: 'Shop sofas',
    links: ['Shop', 'Fabrics', 'Delivery'],
    cards: [
      card('Sofas', '1550254478-ead40cc54513'),
      card('Chairs', '1586023492125-27b2c045efd7'),
      card('Tables', '1533090481720-856c6e3c1fdc'),
    ],
    closing: 'Come and sit on one first.',
    alert: 'New order',
    image: photo('1555041469-a586c61ea9bc'),
  },
  {
    id: 'architect',
    label: 'Architect',
    headline: 'Homes shaped by their place.',
    keyword: 'Homes',
    vague: 'Passionate about inspiring spaces',
    who: 'For families building or renovating.',
    sub: 'New houses and interiors, from sketch to handover.',
    action: 'Plan a project',
    links: ['Projects', 'Studio', 'Process'],
    cards: [
      card('New homes', '1600566753190-17f0baa2a6c3'),
      card('Villas', '1600596542815-ffad4c1539a9'),
      card('Interiors', '1600607687939-ce8a6c25118c'),
    ],
    closing: 'Tell us about your plot.',
    alert: 'New project enquiry',
    image: photo('1600585154340-be6161a56a0c'),
  },
];

export interface Business {
  id: string;
  label: string;
  headline: string;
  /** The word in the headline that says what they do. */
  keyword?: string;
  /** The kind of headline we replace. */
  vague?: string;
  /** Who it's for, in one line. */
  who?: string;
  sub: string;
  action: string;
  links: readonly string[];
  cards: readonly { title: string; image: string }[];
  closing: string;
  /** Title of the enquiry alert. */
  alert: string;
  image: string;
}

export const PALETTES = [
  { id: 'brick', label: 'Brick', bg: '#ffffff', fg: '#2b1214', accent: '#c23823', on: '#ffffff', soft: '#fbe6e1' },
  { id: 'cobalt', label: 'Cobalt', bg: '#ffffff', fg: '#0d1330', accent: '#2743e3', on: '#ffffff', soft: '#e5e9fd' },
  { id: 'forest', label: 'Forest', bg: '#ffffff', fg: '#10251c', accent: '#1f6b4f', on: '#ffffff', soft: '#e0eee7' },
  { id: 'night', label: 'Night', bg: '#16131f', fg: '#f3f0fb', accent: '#b9a2ff', on: '#16131f', soft: '#29243c' },
] as const;

export type Palette = (typeof PALETTES)[number];

const wall = (
  name: string,
  id: string,
  [bg, fg, accent, on]: [string, string, string, string],
  layout: Layout,
  device: Device,
  [headline, sub, action, ...links]: [string, string, string, ...string[]],
) => ({
  name,
  layout,
  device,
  colours: { '--p-bg': bg, '--p-fg': fg, '--p-accent': accent, '--p-on': on },
  business: {
    id: name,
    label: name,
    headline,
    sub,
    action,
    links,
    cards: [],
    closing: '',
    alert: '',
    image: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=720&h=720&q=75`,
  } satisfies Business,
});

/** Made-up businesses for the hero's wall of websites. Read across, three to a row. */
export const WALL_SITES = [
  wall('Harbour House', '1600585154340-be6161a56a0c', ['#10140f', '#ffffff', '#ffc900', '#10140f'], 'photo', 'tablet', ['Homes shaped by their place.', 'New houses, from sketch to handover.', 'Plan a project', 'Projects', 'Studio']),
  wall('Green Room', '1555041469-a586c61ea9bc', ['#e3ede4', '#123326', '#1f6b4f', '#ffffff'], 'centred', 'desktop', ['Sofas made to stay.', 'Solid frames. Washable covers.', 'Shop sofas', 'Shop', 'Fabrics', 'Delivery']),
  wall('Corner Cup', '1495474472287-4d71bcdd2085', ['#c23823', '#fff3e8', '#fff3e8', '#8f2113'], 'centred', 'tablet', ['Coffee worth crossing town for.', 'Roasted here every morning.', 'Book a table', 'Menu', 'Visit']),
  wall('Iron Yard', '1534438327276-14e5300c3a48', ['#0f1012', '#ffffff', '#d7ff3e', '#0f1012'], 'photo', 'desktop', ['Stronger by spring.', 'Small classes, real coaching.', 'Try a class', 'Classes', 'Coaches', 'Prices']),
  wall('Sugar & Stone', '1578985545062-69928b1d9587', ['#f7c9d4', '#4a1524', '#a51e47', '#ffffff'], 'centred', 'tablet', ['Cake for the big days.', 'Baked to order, delivered whole.', 'Order a cake', 'Cakes', 'Weddings']),
  wall('Bright Dental', '1629909613654-28e377c37b09', ['#dfeaff', '#0d1c4d', '#2743e3', '#ffffff'], 'split', 'desktop', ['A dentist you won’t put off.', 'Gentle care, close to home.', 'Book a visit', 'Care', 'Team', 'Fees']),
  wall('Yellow Chair', '1586023492125-27b2c045efd7', ['#ffffff', '#1b1b1b', '#1b1b1b', '#ffffff'], 'centred', 'tablet', ['Rooms with a point of view.', 'Interiors for homes and studios.', 'See our rooms', 'Rooms', 'About']),
  wall('Night Table', '1517248135467-4c7edcad34c4', ['#14110d', '#ffffff', '#f08a24', '#14110d'], 'photo', 'desktop', ['Dinner, unhurried.', 'Open fire. Long tables. Late kitchen.', 'Reserve a table', 'Menu', 'Wine', 'Visit']),
  wall('Pool & Pine', '1600596542815-ffad4c1539a9', ['#0b3a55', '#ffffff', '#ffffff', '#0b3a55'], 'photo', 'tablet', ['Your week in the sun.', 'Villas with room for everyone.', 'Find a villa', 'Villas', 'Map']),
];

/** Google's published "good" thresholds for Core Web Vitals. */
export const VITALS = [
  { label: 'Main content appears', value: 'within 2.5 s' },
  { label: 'Page reacts to a tap', value: 'within 0.2 s' },
  { label: 'Layout shift score', value: '0.1 or less' },
];

/** Build steps. The stage shows everything up to and including the current one. */
export const STEP = { blank: 0, plan: 1, words: 2, look: 3, screens: 4, speed: 5, launch: 6 } as const;

export const RAIL = [
  { id: 'plan', label: 'Plan', step: STEP.plan },
  { id: 'words', label: 'Words', step: STEP.words },
  { id: 'look', label: 'Look', step: STEP.look },
  { id: 'screens', label: 'Screens', step: STEP.screens },
  { id: 'speed', label: 'Speed', step: STEP.speed },
  { id: 'launch', label: 'Launch', step: STEP.launch },
];

export const INCLUDED = [
  { title: 'Figma design file', text: 'Every page and component, organised so your team can keep using it.' },
  { title: 'Production-ready code', text: 'Built in Next.js and React, tested on phones, tablets and desktops.' },
  { title: 'Design system guide', text: 'Colours, type and components written down, so new pages match the old ones.' },
  { title: 'Lighthouse 90+', text: 'The speed and accessibility score we build to, checked before launch.' },
];
