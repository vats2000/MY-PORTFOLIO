# Ayush Vats, portfolio

One page. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion, Lenis and Radix Dialog.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 while working
npm run build && npm start   # the finished version
```

## Change things

| What | Where |
|---|---|
| Words, links, jobs, numbers | `src/content/portfolio.ts` |
| Reel view counts behind the chart | `src/content/astro-soonia-reels.ts` |
| Cut times shown under each reel and film | `src/content/edits.ts` |
| Colours, type sizes, corners | `@theme` in `src/app/globals.css` |
| Your photo (cut out, no background) | `src/assets/ayush.webp` |
| Clips, films and their posters | `public/media` (a clip and its poster share a name) |
| Resume | `public/Ayush-Vats-Resume.pdf` |

The view counts were read from the public pages on 22 December 2026. When you update them, change the date in `profile.counted` too.

## Before it goes online

Set `NEXT_PUBLIC_SITE_URL` to the final address, for example `https://example.com`, so link previews in WhatsApp and LinkedIn find the share picture. On Vercel this is filled in by itself.
