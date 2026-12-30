/** Content for the sample business on /services/erp-systems: a small warehouse that supplies shops. All made up. */

export const SAMPLE_NAME = 'Stock & Roll';

/** The order we follow: what Asha's shop wants, and what one costs. */
export const WANTED = 20;
export const PRICE = 45;

export type Sale = 'quote' | 'order' | 'delivered';
export const SALES: { id: Sale; label: string }[] = [
  { id: 'quote', label: 'A quote' },
  { id: 'order', label: 'A yes' },
  { id: 'delivered', label: 'A delivery' },
];

/** What is on the shelves. `boxes` is how full each one looks. */
export type Item = 'phones' | 'pack' | 'lamp' | 'kettle';
export const ITEMS: { id: Item; label: string; count: number; shelf: string; lasts: string; boxes: number }[] = [
  { id: 'phones', label: 'Headphones', count: 240, shelf: 'Shelf A', lasts: 'Lasts 6 weeks', boxes: 12 },
  { id: 'pack', label: 'Backpacks', count: 18, shelf: 'Shelf B', lasts: 'Gone by Friday', boxes: 1 },
  { id: 'lamp', label: 'Lamps', count: 96, shelf: 'Shelf C', lasts: 'Lasts 3 weeks', boxes: 5 },
  { id: 'kettle', label: 'Kettles', count: 150, shelf: 'Shelf D', lasts: 'Lasts a month', boxes: 8 },
];
/** Backpacks are the ones running out. */
export const LEFT = 18;

export type Week = 'normal' | 'rush' | 'off';
export const WEEKS: { id: Week; label: string }[] = [
  { id: 'normal', label: 'A normal one' },
  { id: 'rush', label: 'A rush job' },
  { id: 'off', label: 'A day off' },
];

export type Supply = 'compare' | 'approve' | 'arrive';
export const SUPPLIES: { id: Supply; label: string }[] = [
  { id: 'compare', label: 'Compare' },
  { id: 'approve', label: 'Approve' },
  { id: 'arrive', label: 'Receive' },
];
/** Who could sell us more backpacks. The first one gets the order. */
export const SUPPLIERS = [
  { name: 'Bag Works', price: 2400, days: 4, verdict: 'Best pick' },
  { name: 'Far Goods', price: 2100, days: 14, verdict: 'Too slow' },
  { name: 'Quick Sacks', price: 3600, days: 2, verdict: 'Too pricey' },
];
export const ORDERED = 200;

export type Money = 'in' | 'out' | 'profit';
export const MONEY: { id: Money; label: string }[] = [
  { id: 'in', label: 'Money in' },
  { id: 'out', label: 'Bills to pay' },
  { id: 'profit', label: 'Profit' },
];
/** What each product sells for, and what is left once buying, storing and sending it is paid. */
export const PRODUCTS = [
  { id: 'phones', label: 'Headphones', price: 60, profit: 9 },
  { id: 'pack', label: 'Backpack', price: PRICE, profit: 21 },
  { id: 'lamp', label: 'Lamp', price: 80, profit: 36 },
] as const;

export type Role = 'floor' | 'desk' | 'road';
export const ROLES: { id: Role; label: string }[] = [
  { id: 'floor', label: 'On the floor' },
  { id: 'desk', label: 'At the desk' },
  { id: 'road', label: 'On the road' },
];

export const STEP = { sales: 1, inventory: 2, procurement: 3, production: 4, finance: 5, team: 6, included: 7 } as const;

export const RAIL = [
  { id: 'sales', label: 'Sales', step: STEP.sales },
  { id: 'inventory', label: 'Inventory', step: STEP.inventory },
  { id: 'procurement', label: 'Procurement', step: STEP.procurement },
  { id: 'production', label: 'Production', step: STEP.production },
  { id: 'finance', label: 'Finance', step: STEP.finance },
  { id: 'team', label: 'Team', step: STEP.team },
];

export type Delivery = 'erp' | 'data' | 'joined' | 'guide';
export const INCLUDED: { id: Delivery; title: string; text: string }[] = [
  { id: 'erp', title: 'Your ERP, set up', text: 'Only the parts you need, arranged around the way you already work.' },
  { id: 'data', title: 'Your lists moved in', text: 'Products, shelves, customers and suppliers, tidied up and brought across.' },
  { id: 'joined', title: 'Everything joined up', text: 'Your online shop, customer list and accounts all share the same numbers.' },
  { id: 'guide', title: 'Training and guides', text: 'Every job written down in plain steps, and your team shown how.' },
];
