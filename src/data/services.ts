// The words come from src/content/servicePages.json and the prices from prices.json (both edited in /keystatic).
// What stays here: each service's address, artwork and which before and after photos it shows.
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
import prices from '../content/prices.json';
import { servicePages as page } from './content';

const build = (key: 'standard' | 'deep' | 'move', href: string, art: string, pairs: string[], photo: string) => {
  const { living, kitchen, bath, ...rest } = page[key];
  return { ...rest, href, art, pairs, photo, tasks: [living, kitchen, bath] };
};

export const services = {
  standard: build('standard', '/standard-cleaning/', standardArt, ['Living room', 'Chair'], 'Photo of a standard clean'),
  deep: build('deep', '/deep-cleaning/', deepArt, ['Bathtub', 'Bathroom sink'], 'Photo of a deep clean'),
  move: build('move', '/move-out-cleaning/', moveArt, ['Bathroom sink', 'Bathtub'], 'Photo of an empty home after cleaning'),
};

/** Listed on the Services page only. They have no page of their own, so each links to Contact. */
export const otherServices = [
  { ...page.other.house, href: '/contact/', art: houseArt },
  { ...page.other.residential, href: '/contact/', art: residentialArt },
  { ...page.other.bathroom, href: '/contact/', art: bathroomArt },
];

export type ServiceKey = keyof typeof services;

export const rooms = [
  { name: page.rooms.living, icon: livingIcon },
  { name: page.rooms.kitchen, icon: kitchenRoomIcon },
  { name: page.rooms.bath, icon: bathIcon },
];

const icons = { basement, kitchen, cabinets, fridge, oven, windows, blinds, dishwasher, sheets, laundry, pets };
const tierPrices = prices.windowTiers.map((tier) => tier.price).filter(Boolean);

// Shown on the service pages. The prices are the ones in /keystatic under "Prices", so they never differ from the quote.
export const addOns = (Object.keys(icons) as (keyof typeof icons)[]).map((id) => {
  const addOn = prices.addOns[id];
  const price =
    id === 'windows'
      ? `$${Math.min(...tierPrices)} to $${Math.max(...tierPrices)}`
      : `$${addOn.price}${addOn.unit ? ` ${addOn.unit}` : ''}`;
  return { name: addOn.cardName, price, icon: icons[id] };
});
