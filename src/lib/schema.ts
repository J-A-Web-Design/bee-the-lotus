/**
 * Shared JSON-LD. The homepage and reviews page describe the same
 * LocalBusiness entity (linked by @id); blog posts name it as publisher.
 * Absolute URLs come from `site` in astro.config.mjs.
 */
import { brand } from '../config/brand';
import { client } from '../data/client';

/** Absolute URL on the live site for a root-relative path. */
export const siteUrl = (path = '/') => new URL(path, import.meta.env.SITE).href;

export const DEFAULT_SHARE_IMAGE =
  'https://ik.imagekit.io/boxhuwbys/natural-cleaning-crew-jawebdesign.webp?updatedAt=1783730222122';

const businessId = () => siteUrl('/#business');

export function localBusinessSchema(extra: Record<string, unknown> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': businessId(),
    name: client.name,
    alternateName: brand.seo.keyword,
    description: brand.seo.description,
    slogan: brand.tagline,
    url: siteUrl('/'),
    image: DEFAULT_SHARE_IMAGE,
    telephone: client.phoneForTel,
    email: client.email,
    // Service-area business: no street address, just the home city/region.
    address: {
      '@type': 'PostalAddress',
      addressLocality: client.address.city,
      addressRegion: client.address.state,
      addressCountry: client.address.country,
    },
    areaServed: [
      ...client.serviceAreas.map((city) => ({
        '@type': 'City',
        name: `${city}, NC`,
        containedInPlace: { '@type': 'State', name: 'North Carolina' },
      })),
      { '@type': 'State', name: 'North Carolina' },
    ],
    knowsAbout: ['Natural cleaning', 'Eco-friendly cleaning', 'Non-toxic house cleaning', 'Green cleaning'],
    keywords: brand.seo.keywords.join(', '),
    sameAs: [client.socials.facebook],
    ...extra,
  };
}

interface PostSchemaInput {
  title: string;
  description: string;
  date: Date;
  path: string;
  author?: string;
}

export function blogPostingSchema({ title, description, date, path, author }: PostSchemaInput) {
  const url = siteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: date.toISOString(),
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(author && {
      author: author === client.name
        ? { '@type': 'Organization', name: author, url: siteUrl('/') }
        : { '@type': 'Person', name: author },
    }),
    publisher: { '@type': 'LocalBusiness', '@id': businessId(), name: client.name, url: siteUrl('/') },
  };
}
