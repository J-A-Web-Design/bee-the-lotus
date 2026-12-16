// One entry per town, edited through /keystatic (src/content/towns/<slug>.json).
// A town gets a page, a sitemap entry and links only when it is published.
import type { ImageMetadata } from 'astro';
import { imageFile, type Photo } from './images';

interface Entry {
  name: string;
  cityOption: 'Edmonton' | 'Calgary' | 'Surrounding area';
  heading: string;
  intro?: string;
  text: string;
  description: string;
  nearby: string[];
  published: boolean;
  photo?: { src?: string | null; alt?: string };
  cityPhoto?: string | null;
  cityPhotoAlt?: string;
  cityPhotoCredit?: string;
}

export interface Town extends Omit<Entry, 'photo' | 'cityPhoto'> {
  slug: string;
  href?: string;
  // A photo of real cleaning work, shown at the top of the town page
  photo?: Photo;
  cityPhoto?: ImageMetadata;
}

const files = import.meta.glob<Entry>('../content/towns/*.json', { eager: true, import: 'default' });

export const townList: Town[] = Object.entries(files).map(([path, { photo, cityPhoto, ...entry }]) => {
  const slug = path.split('/').pop()!.replace('.json', '');
  return {
    ...entry,
    slug,
    href: entry.published ? `/${slug}/` : undefined,
    photo: photo?.src ? { src: imageFile(photo.src), alt: photo.alt?.trim() ?? '' } : undefined,
    cityPhoto: cityPhoto ? imageFile(cityPhoto) : undefined,
  };
});

export const townByName = (name: string) => townList.find((town) => town.name === name);
