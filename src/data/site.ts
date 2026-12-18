// Contact details and links. Edit them in /keystatic under "Business details".
import settings from '../content/settings.json';

export const BOOKING_URL = '/book/';
export const REVIEWS_URL = settings.reviewsUrl;
export const EHS_URL = settings.ehsUrl;

export const business = {
  name: settings.name,
  tagline: settings.tagline,
  phone: settings.phone,
  phoneHref: `tel:+1${settings.phone.replace(/\D/g, '')}`,
  email: settings.email,
  instagramHandle: settings.instagramHandle,
  instagramUrl: settings.instagramUrl,
  base: settings.base,
  hours: settings.hours,
  closed: settings.closed,
};

export const towns = [
  'Edmonton', 'Sherwood Park', 'St. Albert', 'Spruce Grove', 'Stony Plain', 'Leduc', 'Devon',
  'Beaumont', 'Morinville', 'Fort Saskatchewan', 'Gibbons', 'Ardrossan', 'Calgary', 'Airdrie',
];
