export const BOOKING_URL = 'https://beethelotusbookings.netlify.app/';
export const REVIEWS_URL = 'https://share.google/sVXlxL0dktsAQWaQk';
export const EHS_URL = 'https://www.yeghomeservices.ca/directory/beethelotus-residential-cleaning-services-edmonton/';

export const business = {
  name: 'BeeTheLotus',
  tagline: 'Find happiness in a clean home',
  phone: '(780) 860-0158',
  phoneHref: 'tel:+17808600158',
  email: 'beethelotus.xo@gmail.com',
  instagramHandle: '@bee.the.lotus',
  instagramUrl: 'https://instagram.com/bee.the.lotus',
  base: 'Edmonton, AB',
  hours: 'Monday to Friday 9 am to 5 pm, Saturday 9 am to 12 pm',
  closed: 'Closed Sunday',
};

export const towns = [
  'Edmonton', 'Sherwood Park', 'St. Albert', 'Spruce Grove', 'Stony Plain', 'Leduc', 'Devon',
  'Beaumont', 'Mornville', 'Fort Saskatchewan', 'Gibbons', 'Ardrossan', 'Calgary', 'Airdrie',
];

/** Towns that have their own page. Add a town here once its page exists. */
export const townPages: Record<string, string> = { Edmonton: '/edmonton/' };
