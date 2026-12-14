// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';

// Netlify sets URL to the site's primary address at build time, so canonical
// links, the sitemap and share tags follow a custom domain automatically.
const SITE_URL = process.env.URL || 'http://localhost:4321';

export default defineConfig({
  site: SITE_URL,
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !/(success|privacy|terms)/.test(new URL(page).pathname) }), robotsTxt()],
  // Downloaded at build time and self-hosted
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      weights: [600],
      styles: ['normal'],
      subsets: ['latin'],
      // Optical size follows the text size, and WONK matches the letterforms in the design
      options: { experimental: { variableAxis: { opsz: [['9', '144']], WONK: ['1'] } } },
    },
    {
      provider: fontProviders.google(),
      name: 'Karla',
      cssVariable: '--font-karla',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
