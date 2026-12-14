// The images uploaded through /keystatic. A spot with no upload keeps its placeholder.
import type { ImageMetadata } from 'astro';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

type Entry = { src?: string | null; alt?: string };

const saved = import.meta.glob<Record<string, any>>('../content/images.json', { eager: true, import: 'default' });
const files = import.meta.glob<ImageMetadata>('/src/assets/uploads/**/*.{jpg,jpeg,png,webp,avif,gif,svg}', { eager: true, import: 'default' });
const data = Object.values(saved)[0] ?? {};

/** photo('hero'), or photo('towns', 'edmonton') */
export function photo(slot: string, inner?: string): Photo | undefined {
  const entry: Entry | undefined = inner ? data[slot]?.[inner] : data[slot];
  if (!entry?.src) return undefined;
  const src = files[entry.src];
  if (!src) throw new Error(`Image "${entry.src}" is listed in src/content/images.json but the file is missing`);
  return { src, alt: entry.alt?.trim() ?? '' };
}
