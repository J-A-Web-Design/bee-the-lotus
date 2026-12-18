// Settings and prices for the quote and booking page (/book/).
// The home page service cards read their "From" prices from here too.

import prices from '../content/prices.json';

export const VACUUM_FEE = prices.vacuumFee; // Charged unless the customer supplies a vacuum. Never for bathrooms only.
export const GST_RATE = prices.gstPercent / 100;
export const CURRENCY = 'CAD';
export const LOCALE = 'en-CA';
export const MAX_TIP = 1000;
export const MAX_QUANTITY = 20;

// Set both in Netlify (and in .env for local work). The pay button stays off if either is missing.
// In Stripe, the payment link's "After payment" redirect sends customers to the booking calendar.
export const STRIPE_LINK: string = import.meta.env.PUBLIC_STRIPE_LINK ?? '';
export const WEB3FORMS_KEY: string = import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '';

export const SIZES = prices.sizes.map((size) => size.label);
export const DEFAULT_SIZE = 2;

// One price for each size above, apart from the custom quote. Edit them in /keystatic under "Prices".
const column = (key: 'standardOnce' | 'standardRecurring' | 'deep' | 'move') =>
  prices.sizes.flatMap((size) => (size[key] == null ? [] : [size[key] as number]));
export const PRICES = {
  standardOnce: column('standardOnce'),
  standardRecurring: column('standardRecurring'),
  deep: column('deep'),
  move: column('move'),
};

export const SERVICES = [
  { id: 'standard', name: 'Standard', note: 'Regular upkeep. One-time or recurring.' },
  { id: 'deep', name: 'Deep Clean', note: 'Detailed top-to-bottom reset.' },
  { id: 'move', name: 'Move In/Out', note: 'Empty-home clean for handover.' },
];
export const SERVICE_NAMES: Record<string, string> = { standard: 'Standard clean', deep: 'Deep clean', move: 'Move in/out clean', bath: 'Bathrooms only' };
export const FREQUENCIES = ['Weekly', 'Bi-weekly', 'Monthly'];
export const CITIES = ['Edmonton', 'Calgary', 'Surrounding area'];

export const BATHS = (['half', 'full', 'ensuite'] as const).map((id) => ({ id, ...prices.baths[id] }));

export const WINDOW_TIERS = prices.windowTiers;

export type AddOn =
  | { id: string; name: string; note: string; type: 'toggle' | 'qty'; price: number }
  | { id: string; name: string; note: string; type: 'tiers' };

// The order here is the order in the quote reference
const kinds = { basement: 'toggle', kitchen: 'qty', cabinets: 'toggle', fridge: 'qty', oven: 'qty', windows: 'tiers', blinds: 'qty', dishwasher: 'toggle', sheets: 'toggle', laundry: 'qty', pets: 'toggle' } as const;
export const ADDONS: AddOn[] = (Object.keys(kinds) as (keyof typeof kinds)[]).map((id) => {
  const addOn = prices.addOns[id];
  const type = kinds[id];
  return type === 'tiers'
    ? { id, name: addOn.name, note: addOn.note, type }
    : { id, name: addOn.name, note: addOn.note, type, price: addOn.price ?? 0 };
});

export const EXCLUSIONS = prices.exclusions;
