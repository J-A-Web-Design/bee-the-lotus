// Settings and prices for the quote and booking page (/book/).
// The home page service cards read their "From" prices from here too.

export const VACUUM_FEE = 25; // Charged unless the customer supplies a vacuum. Never for bathrooms only.
export const GST_RATE = 0.05;
export const CURRENCY = 'CAD';
export const LOCALE = 'en-CA';
export const MAX_TIP = 1000;
export const MAX_QUANTITY = 20;

// Set both in Netlify (and in .env for local work). The pay button stays off if either is missing.
// In Stripe, the payment link's "After payment" redirect sends customers to the booking calendar.
export const STRIPE_LINK: string = import.meta.env.PUBLIC_STRIPE_LINK ?? '';
export const WEB3FORMS_KEY: string = import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '';

export const SIZES = [
  'Up to 800 sq ft',
  '801 to 1,200 sq ft',
  '1,201 to 1,600 sq ft',
  '1,601 to 2,000 sq ft',
  '2,001 to 2,500 sq ft',
  '2,501 to 3,000 sq ft',
  '3,001 to 4,000 sq ft',
  '4,001 to 5,000 sq ft',
  'Over 5,000 sq ft (custom quote)',
];
export const DEFAULT_SIZE = 2;

// One price for each size above, apart from the custom quote
export const PRICES = {
  standardOnce: [160, 180, 210, 240, 280, 320, 380, 450],
  standardRecurring: [140, 160, 190, 220, 250, 290, 340, 400],
  deep: [230, 260, 300, 340, 390, 450, 530, 630],
  move: [270, 310, 360, 410, 470, 540, 640, 760],
};

export const SERVICES = [
  { id: 'standard', name: 'Standard', note: 'Regular upkeep. One-time or recurring.' },
  { id: 'deep', name: 'Deep Clean', note: 'Detailed top-to-bottom reset.' },
  { id: 'move', name: 'Move In/Out', note: 'Empty-home clean for handover.' },
];
export const SERVICE_NAMES: Record<string, string> = { standard: 'Standard clean', deep: 'Deep clean', move: 'Move in/out clean', bath: 'Bathrooms only' };
export const FREQUENCIES = ['Weekly', 'Bi-weekly', 'Monthly'];
export const CITIES = ['Edmonton', 'Calgary', 'Surrounding area'];

export const BATHS = [
  { id: 'half', name: 'Half bath', note: 'Toilet + sink', price: 30 },
  { id: 'full', name: 'Full bath', note: 'Shower + tub', price: 60 },
  { id: 'ensuite', name: 'Ensuite bath', note: 'Separate shower + luxury tub', price: 75 },
];

export const WINDOW_TIERS = [
  { label: 'None', price: 0 },
  { label: '6 to 9 windows', price: 40 },
  { label: '10 to 14 windows', price: 55 },
  { label: '15 to 19 windows', price: 75 },
  { label: '20 to 24 windows', price: 100 },
];

export type AddOn =
  | { id: string; name: string; note: string; type: 'toggle' | 'qty'; price: number }
  | { id: string; name: string; note: string; type: 'tiers' };

// The order here is the order in the quote reference
export const ADDONS: AddOn[] = [
  { id: 'basement', name: 'Basement area', note: '', type: 'toggle', price: 40 },
  { id: 'kitchen', name: 'Extra kitchen', note: 'per kitchen', type: 'qty', price: 60 },
  { id: 'cabinets', name: 'Inside cabinets', note: '', type: 'toggle', price: 40 },
  { id: 'fridge', name: 'Inside fridge', note: 'per fridge', type: 'qty', price: 30 },
  { id: 'oven', name: 'Inside oven', note: 'per oven, 24-hour self clean', type: 'qty', price: 30 },
  { id: 'windows', name: 'Windows and tracks', note: 'tracks included', type: 'tiers' },
  { id: 'blinds', name: 'Blinds cleaning', note: 'per window', type: 'qty', price: 8 },
  { id: 'dishwasher', name: 'Load dishwasher', note: '', type: 'toggle', price: 15 },
  { id: 'sheets', name: 'Change bed sheets', note: 'sheets must be placed on the bed', type: 'toggle', price: 30 },
  { id: 'laundry', name: 'Load of laundry', note: 'per load', type: 'qty', price: 30 },
  { id: 'pets', name: 'Pets in home', note: '', type: 'toggle', price: 25 },
];

export const EXCLUSIONS = ['Chandeliers', 'Fragile items', 'Biohazards', 'Infestation', 'Paint removal', 'Mold and mildew', 'Exterior windows', 'Heavy items', 'Hard-to-reach areas', 'Balconies'];
