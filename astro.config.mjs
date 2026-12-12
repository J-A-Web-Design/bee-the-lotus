// @ts-check
import { defineConfig, fontProviders, passthroughImageService } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Canonical address of the live site. Every absolute URL (canonical links,
// Open Graph, sitemap, JSON-LD) is built from this, so moving to a custom
// domain is a one-line change here. vercel.json's redirect target must match.
const SITE_URL = 'https://naturalcleaningcrew.netlify.app';

// Production runs on Netlify (Netlify Forms only works there). The old Vercel
// project still builds from this repo, but vercel.json permanently redirects
// every Vercel URL to SITE_URL. Vercel builds are therefore plain static output:
// no adapter and no Keystatic admin, so Vercel applies vercel.json's redirects
// (the Vercel adapter writes its own routing config and ignores them).
const isVercel = !!process.env.VERCEL;

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  ...(isVercel ? {} : { adapter: netlify() }),
   build: {
    inlineStylesheets: 'always',
  },
  image: {
    domains: ['ik.imagekit.io'],
    // Netlify serves images through its Image CDN. Vercel builds only exist to
    // redirect, so skip image processing there (no Sharp needed).
    ...(isVercel ? { service: passthroughImageService() } : {}),
  },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/contact/success') }),
    robotsTxt(),
    react(),
    ...(isVercel ? [] : [keystatic()]),
  ],

  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Oswald',
      cssVariable: '--font-display',
      weights: ['400', '600', '700'],
      styles: ['normal'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-body',
      weights: ['400', '500', '700'],
      styles: ['normal'],
    },
  ],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
