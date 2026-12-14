import standardArt from '../assets/figma/standard.svg?url';
import deepArt from '../assets/figma/deep.svg?url';
import moveArt from '../assets/figma/move.svg?url';
import houseArt from '../assets/figma/house.svg?url';
import residentialArt from '../assets/figma/residential.svg?url';
import bathroomArt from '../assets/figma/bathroom.svg?url';

export const services = {
  standard: {
    name: 'Standard Cleaning',
    href: '/standard-cleaning/',
    art: standardArt,
    card: 'Regular upkeep, one-time or recurring.',
    title: 'Standard House Cleaning Edmonton | BeeTheLotus',
    description: 'One-time or recurring cleaning with a room by room task list for living areas, kitchen and bathrooms.',
    eyebrow: 'Standard house cleaning in Edmonton',
    heading: 'Regular upkeep, one-time or recurring',
    intro: 'Keep on top of the dusting, floors, kitchen and bathrooms.',
    photo: 'Photo of a standard clean',
    pairs: ['Living room', 'Chair'],
    included: 'Included with every recurring or one-time cleaning.',
    tasks: [
      ['Dust and wipe table tops and surfaces', 'Vacuum or sweep carpets and floors', 'Mop floors', 'Clean mirrors', 'Dust furniture', 'Clean hallways and staircases', 'Clean glass on patio and front doors', 'Empty bins'],
      ['Dust and wipe table tops and surfaces', 'Vacuum or sweep floors', 'Mop floors', 'Clean and shine sinks', 'Clean exterior appliances', 'Clean inside and outside of microwave', 'Empty bins'],
      ['Dust and wipe table tops and surfaces', 'Vacuum or sweep carpets and floors', 'Mop floors', 'Clean and shine sinks', 'Clean mirrors', 'Clean and sanitize toilets', 'Clean shower and tub', 'Empty bins'],
    ],
  },
  deep: {
    name: 'Deep Cleaning',
    href: '/deep-cleaning/',
    art: deepArt,
    card: 'A detailed top to bottom reset.',
    title: 'Deep Cleaning Edmonton | BeeTheLotus',
    description: 'Baseboards, doors, cabinet exteriors and everything in a standard clean. See your price online.',
    eyebrow: 'Deep cleaning in Edmonton',
    heading: 'A detailed top to bottom reset',
    intro: 'Everything in a Standard clean, plus baseboards, doors, cabinet exteriors and more.',
    photo: 'Photo of a deep clean',
    pairs: ['Bathtub', 'Toilet'],
    included: 'All Standard tasks, plus baseboards, cabinet exteriors and more.',
    tasks: [
      ['Clean baseboards', 'Clean doors', 'Clean under light furniture', 'Wipe window sills', 'Wipe door frames'],
      ['Clean baseboards', 'Wipe exterior cabinets', 'Wipe and clean backsplash'],
      ['Clean baseboards', 'Clean doors and cabinet exteriors'],
    ],
  },
  move: {
    name: 'Move In/Out',
    href: '/move-out-cleaning/',
    art: moveArt,
    card: 'An empty home, ready for handover.',
    title: 'Move Out Cleaning Edmonton | BeeTheLotus',
    description: 'Move in and move out cleaning with walls and vents included. Fridge and oven are add-ons.',
    eyebrow: 'Move in and move out cleaning in Edmonton',
    heading: 'An empty home, ready for handover',
    intro: 'Everything in a Deep clean, plus walls and vents.',
    photo: 'Photo of an empty home after cleaning',
    pairs: ['Bathroom sink', 'Bathtub'],
    included: 'All Deep tasks, plus walls and vents. Inside fridge and inside oven are add-ons when booking.',
    tasks: [
      ['Spot clean walls', 'Clean and wipe vents', 'Wipe fans'],
      ['Spot clean walls', 'Clean behind appliances', 'Clean range hood', 'Clean and wipe vents'],
      ['Spot clean walls', 'Clean and wipe vents'],
    ],
  },
};

/** Listed on the Services page only. They have no page of their own, so each links to Contact. */
export const otherServices = [
  { name: 'House Cleaning', href: '/contact/', art: houseArt, card: 'Cleaning tailored to your home.' },
  { name: 'Residential Cleaning', href: '/contact/', art: residentialArt, card: 'For families, tenants, landlords and busy professionals.' },
  { name: 'Bathroom Cleaning', href: '/contact/', art: bathroomArt, card: 'Sinks, tubs and toilets.' },
];

export type ServiceKey = keyof typeof services;

export const rooms = ['Bedroom and living areas', 'Kitchen areas', 'Bathroom areas'];

export const addOns = [
  'Basement area: $40', 'Extra kitchen: $60 each', 'Inside cabinets: $40', 'Inside fridge: $30 each',
  'Inside oven: $30 each', 'Windows and tracks: $40 to $100', 'Blinds: $8 per window', 'Load dishwasher: $15',
  'Change bed sheets: $30', 'Laundry: $30 per load', 'Pets in home: $25',
];
