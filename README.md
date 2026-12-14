# BeeTheLotus

Website for BeeTheLotus house cleaning, built with Astro and Tailwind from the Figma file
https://www.figma.com/design/wrw0LtkQaQKNHIStJTmJSv. Booking happens at https://beethelotusbookings.netlify.app/.

```
pnpm install
pnpm dev
pnpm build
```

- Contact details, towns and links: `src/data/site.ts`
- Service pages, task lists and add-on prices: `src/data/services.ts`
- FAQ answers: `src/data/faqs.ts`
- Colours and shared styles: `src/styles/global.css`
- Contact form: Netlify Forms. Turn on form detection and email notifications in the Netlify dashboard.

## Before launch

Text in [square brackets] is a placeholder carried over from the design. Find it with `grep -rn "\[[A-Z]" src`.
Also still needed: logo, bee mascot, owner photo, town photos, page photos and before and after pairs.
Photo slots use `src/components/PhotoSlot.astro`; replace each with a real image.
