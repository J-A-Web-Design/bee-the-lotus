// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { UPDATED } from './src/data/updated.mjs';

// Netlify sets URL to the site's primary address at build time, so canonical
// links, the sitemap and share tags follow a custom domain automatically.
const SITE_URL = process.env.URL || 'http://localhost:4321';

// The image editor at /keystatic needs a server. It runs in "pnpm dev" and on Netlify.
// A build on your own computer leaves it out, because the Netlify adapter cannot
// finish on Windows without permission to create symlinks.
const withEditor = Boolean(process.env.NETLIFY) || process.argv.includes('dev');

export default defineConfig({
  site: SITE_URL,
  build: { inlineStylesheets: 'always' },
  // Pages are built in advance. The adapter only serves the image editor.
  // Images are resized during the build, so the output does not depend on an image service.
  adapter: process.env.NETLIFY ? netlify({ imageCDN: false }) : undefined,
  integrations: [
    sitemap({ lastmod: new Date(UPDATED), filter: (page) => !/(success|privacy|terms)/.test(new URL(page).pathname) }), robotsTxt({ policy: [{ userAgent: '*', allow: '/', disallow: '/keystatic' }] }),
    ...(withEditor ? [react(), keystatic()] : []),
  ],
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
