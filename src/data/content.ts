// The words on every page. They live in src/content/*.json and are edited in /keystatic.
// Text can hold {tokens} such as {vacuumFee} or {town}, so a price or phone number is only ever typed once.
import home from '../content/home.json';
import servicesPage from '../content/servicesPage.json';
import areasPage from '../content/areasPage.json';
import about from '../content/about.json';
import contact from '../content/contact.json';
import booking from '../content/booking.json';
import shared from '../content/shared.json';
import reviews from '../content/reviews.json';
import faqs from '../content/faqs.json';
import servicePages from '../content/servicePages.json';
import legal from '../content/legal.json';
import townTemplate from '../content/townTemplate.json';
import prices from '../content/prices.json';
import { PRICES, SIZES, VACUUM_FEE } from './quote';
import { business, towns } from './site';

export { home, servicesPage, areasPage, about, contact, booking, shared, reviews, faqs, servicePages, legal, townTemplate };

const dollars = (amount: number) => `$${amount}`;
const tokens: Record<string, string> = {
  vacuumFee: dollars(VACUUM_FEE),
  petsFee: dollars(prices.addOns.pets.price ?? 0),
  standardFrom: dollars(PRICES.standardOnce[0]),
  standardRecurringFrom: dollars(PRICES.standardRecurring[0]),
  deepFrom: dollars(PRICES.deep[0]),
  moveFrom: dollars(PRICES.move[0]),
  smallest: SIZES[0].toLowerCase().replace('up to ', ''),
  hours: business.hours,
  closed: business.closed,
  phone: business.phone,
  email: business.email,
  towns: new Intl.ListFormat('en-GB').format(towns),
  name: business.name,
};
// Longer texts that others refer to, such as {notIncluded}
tokens.notIncluded = shared.notIncluded;
tokens.vacuumText = shared.vacuumText.replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match);

/** Puts the values into {tokens}. A token it does not know is left as it is. */
export const fill = (text: string, extra: Record<string, string> = {}) =>
  text.replace(/\{(\w+)\}/g, (match, key) => extra[key] ?? tokens[key] ?? match);

/** Text still waiting on the client, like [Her policy], shows only while developing. [Links](/like-this/) stay. */
export const hideDrafts = (text: string) => (import.meta.env.DEV ? text : text.replace(/\[[^\]]+\](?!\()\s*/g, '').trim());
export const hasDraft = (text: string) => /\[[^\]]+\](?!\()/.test(text);
