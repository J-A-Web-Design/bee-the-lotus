# BeeTheLotus

Website for BeeTheLotus house cleaning, built with Astro and Tailwind from the Figma file
https://www.figma.com/design/wrw0LtkQaQKNHIStJTmJSv. Quotes and booking are on the `/book/` page.

```
pnpm install
pnpm dev
pnpm build
```

- Contact details, towns and links: `src/data/site.ts`
- Service pages, task lists and add-on prices: `src/data/services.ts`
- Quote prices and settings: `src/data/quote.ts`. Set `PUBLIC_STRIPE_LINK` and `PUBLIC_WEB3FORMS_KEY` in Netlify, and in `.env` locally (see `.env.example`). Use a Stripe test-mode link locally.
- Page text, questions, prices and business details: edit them in /keystatic (saved as `src/content/*.json`, read through `src/data/content.ts`)
- Colours and shared styles: `src/styles/global.css`
- Contact form: Netlify Forms. Turn on form detection and email notifications in the Netlify dashboard.

## Before launch

Text in [square brackets] is a placeholder carried over from the design. Find it with `grep -rn "\[[A-Z]" src`.
Also still needed: logo, bee mascot, owner photo, town photos, page photos and before and after pairs.
Photo slots use `src/components/PhotoSlot.astro`; replace each with a real image.
