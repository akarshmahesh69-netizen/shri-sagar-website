# Shri Sagar Xpress — website

Marketing site for Shri Sagar Xpress, a pure-veg restaurant near Kempegowda International Airport, Bengaluru, with fast food and self-service on the ground floor and a dine-in restaurant on the first floor.

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · `next/image`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 (the Claude launch config uses port 3011).

```bash
npm run build   # production build + type check
npm run start   # serve the production build
npm run lint    # eslint
```

## Where things live

| Path | Purpose |
|---|---|
| `src/data/business.ts` | Every business fact with a VERIFIED / PROVISIONAL / UNAVAILABLE status. Edit here, never in components. |
| `src/data/menu.ts` | Menu categories and dishes. Add `price` values to turn on the price column. |
| `src/data/media.ts` | Registry of every optimised image and video, with source filename and floor tag. |
| `src/data/reviews.ts` | Google review excerpts shown on the homepage. |
| `src/components/home/*` | The five homepage sections, one file each: Hero, Drive, TwoFloors, SignatureGallery, Visit. |
| `src/components/ui/*` | Button, FloorChip, Reveal, SmartVideo, Lightbox, SectionHeading. |
| `src/components/layout/*` | Header, mobile drawer, bottom bar, footer, JSON-LD. |
| `src/app/(menu|gallery|about|contact)` | Inner pages. |
| `public/media/` | WebP images and H.264 clips generated from the read-only source folder. |
| `docs/asset-manifest.md` | Source file → output → section mapping, floor identification, limitations. |
| `docs/design-system.md` | Colours, type scale, components, motion rules. |
| `docs/content-verification.md` | What is verified, provisional and missing. |

## Before going live

1. Replace `business.siteUrl` with the real domain.
2. Confirm the street address line, closing time (11:55 PM vs midnight) and the ground/first floor photo assignments (see `docs/content-verification.md`).
3. Supply the priced menu and a vector logo.
4. If online ordering exists, set `business.links.ordering`; `/order` is deliberately not built until then.

## Regenerating media

Media was produced with `ffmpeg` 9 and Pillow from `C:\Users\Admin\shri_sagar_xpress` (never modified). The selection script used during the build is reproduced in `docs/asset-manifest.md` as tables of exact source files, clip ranges and timestamps.

## Test results (2026-11-15, local)

- `npm run build`: passes; all routes prerendered as static.
- `npx tsc --noEmit` and `npm run lint`: clean.
- Browser checks (Claude desktop browser pane) at 360, 375, 1024 and 1440 px on `/`, `/menu`, `/gallery`, `/about`, `/contact` and a 404 route: no horizontal overflow, no console errors, mobile drawer and lightbox keyboard behaviour verified, floor labels consistent on every page.
- Lighthouse 13 (mobile emulation, production build on localhost): Performance 87–97 across two runs (TBT varies 190–480 ms), Accessibility 100, Best Practices 100, SEO 100. LCP 0.9–1.0 s, CLS 0. Numbers are local and will differ on hosting.

## Known limitations

- `prefers-reduced-motion` paths were reviewed in code (every GSAP block runs inside `gsap.matchMedia` with explicit reduced-motion fallbacks) but not exercised in a browser with the preference enabled.
- Only MP4/H.264 clips are shipped; no WebM/AV1 variants.
- The floor photo assignments, street address line and closing time need the owner's confirmation (see `docs/content-verification.md`).
