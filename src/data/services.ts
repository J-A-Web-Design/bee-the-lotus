import standardArt from '../assets/figma/standard.svg?url';
import deepArt from '../assets/figma/deep.svg?url';
import moveArt from '../assets/figma/move.svg?url';
import houseArt from '../assets/figma/house.svg?url';
import residentialArt from '../assets/figma/residential.svg?url';
import bathroomArt from '../assets/figma/bathroom.svg?url';
import livingIcon from '../assets/figma/room-living.svg?url';
import kitchenRoomIcon from '../assets/figma/room-kitchen.svg?url';
import bathIcon from '../assets/figma/room-bath.svg?url';
import basement from '../assets/figma/addons/basement.svg?url';
import kitchen from '../assets/figma/addons/kitchen.svg?url';
import cabinets from '../assets/figma/addons/cabinets.svg?url';
import fridge from '../assets/figma/addons/fridge.svg?url';
import oven from '../assets/figma/addons/oven.svg?url';
import windows from '../assets/figma/addons/windows.svg?url';
import blinds from '../assets/figma/addons/blinds.svg?url';
import dishwasher from '../assets/figma/addons/dishwasher.svg?url';
import sheets from '../assets/figma/addons/sheets.svg?url';
import laundry from '../assets/figma/addons/laundry.svg?url';
import pets from '../assets/figma/addons/pets.svg?url';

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
    intro: 'BeeTheLotus Standard Cleaning covers dusting, floors, kitchens and bathrooms. You can book it once or on a schedule.',
    summary: ['Dusting and surfaces', 'Floors vacuumed and mopped', 'Kitchen and bathrooms cleaned'],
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
    intro: 'BeeTheLotus Deep Cleaning includes everything in Standard. It adds baseboards, doors and cabinet exteriors.',
    summary: ['Everything in Standard', 'Baseboards and doors', 'Cabinet exteriors and backsplash'],
    photo: 'Photo of a deep clean',
    pairs: ['Bathtub', 'Bathroom sink'],
    included: 'Everything in a [Standard clean](/standard-cleaning/), plus:',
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
    intro: 'BeeTheLotus Move In/Out cleaning prepares empty homes for handover. It includes everything in Deep, plus walls and vents.',
    summary: ['Everything in Deep', 'Walls spot cleaned and vents', 'Behind appliances and range hood'],
    photo: 'Photo of an empty home after cleaning',
    pairs: ['Bathroom sink', 'Bathtub'],
    included: 'Everything in a [Deep clean](/deep-cleaning/), plus:',
    note: 'Inside fridge and inside oven are add-ons when booking.',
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

export const rooms = [
  { name: 'Bedroom and living areas', icon: livingIcon },
  { name: 'Kitchen areas', icon: kitchenRoomIcon },
  { name: 'Bathroom areas', icon: bathIcon },
];

export const addOns = [
  { name: 'Basement area', price: '$40', icon: basement },
  { name: 'Extra kitchen', price: '$60 each', icon: kitchen },
  { name: 'Inside cabinets', price: '$40', icon: cabinets },
  { name: 'Inside fridge', price: '$30 each', icon: fridge },
  { name: 'Inside oven', price: '$30 each', icon: oven },
  { name: 'Windows and tracks', price: '$40 to $100', icon: windows },
  { name: 'Blinds', price: '$8 per window', icon: blinds },
  { name: 'Load dishwasher', price: '$15', icon: dishwasher },
  { name: 'Change bed sheets', price: '$30', icon: sheets },
  { name: 'Laundry', price: '$30 per load', icon: laundry },
  { name: 'Pets in home', price: '$25', icon: pets },
];
