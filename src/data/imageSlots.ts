// Shared by the image editor and the pages, so their names always match
export const beforeAfterRooms = ['Living room', 'Chair', 'Bathtub', 'Toilet', 'Bathroom sink'];

/** "St. Albert" becomes "stAlbert", "Living room before" becomes "livingRoomBefore" */
export const slotKey = (name: string) =>
  name
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word, i) => (i ? word[0].toUpperCase() + word.slice(1).toLowerCase() : word.toLowerCase()))
    .join('');
