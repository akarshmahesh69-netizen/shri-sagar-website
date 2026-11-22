# Design system

## Concept

"A Delicious Pause in Every Journey." The homepage is one continuous route:
Five sections, revised 2026-11-16 at the owner's request (fewer sections, no kitchen or cooking footage, no hero video):

1. Hero (`Hero.tsx`): follows the clock in India (`src/lib/dayparts.ts`). Morning, afternoon, evening and night each have a real photo and one line; between midnight and 6 AM it says when we open. Text is only the greeting, the headline, that line, floors, hours and parking. No buttons (the phone action bar and header carry Call, Directions and Menu) and no entrance animation.
2. Through the day (`ThroughTheDay.tsx`): four real photos, 6 AM to 10 PM, with the current time of day marked "Now". No scroll animation; swipes sideways on phones.
3. Two Floors (`TwoFloors.tsx`): a lift ride through the real building. Pins on a close view of the front, zooms into the first-floor windows (walk-through video plus two photos), then down to the ground-floor counter (three photos). Lift panel 01 / G shows and jumps to the floor. Tiles keep their own shape; nothing here repeats photos used elsewhere on the page, and there are no food shots.
4. Food (`SignatureGallery.tsx`): one horizontal dish strip.
5. Visit (`Visit.tsx`): rating, three Google reviews, address, hours, map on demand, Directions and Call.

Instagram lives in the footer.

One restaurant, two experiences. The brand is a single system; the floors differ only in imagery and tone:

| Floor | Service | Mood | Imagery |
|---|---|---|---|
| G · Ground Floor | Fast Food & Self-Service | energetic, casual, convenient | counter, open pass, street-level windows, daylight |
| 01 · First Floor | Dine-In Restaurant | welcoming, comfortable, relaxed | brick, arches, chandeliers, plate wall, warm evening light |

## Colour

Defined once in `src/app/globals.css` as CSS custom properties and exposed to Tailwind through `@theme inline`.

| Token | Hex | Use |
|---|---|---|
| `--yellow` | `#FDC72D` | primary buttons, floor-code discs, road line, highlighted words, progress |
| `--charcoal` | `#171715` | hero, kitchen, final CTA, header, footer, dark buttons, body text on cream |
| `--cream` | `#F6EBDD` | journey, traveller, ambience, menu, social, location backgrounds; text on charcoal |
| `--terracotta` | `#A94B24` | section kickers on cream, focus ring on cream, restrained food accents |
| `--herb` | `#61704B` | "new on the menu" tag, secondary accent only |
| `--white` | `#FFFFFF` | search field |
| `--cream-deep` | `#EDDCC5` | cards and panels on cream (reviews band, info boxes) |
| `--charcoal-soft` | `#24231F` | reserved for layered dark surfaces |

Rules: never a whole page in yellow; sections alternate charcoal → cream → charcoal to create rhythm; text on cream is charcoal at 100% / 70% / 60% opacity; text on charcoal is cream at 100% / 85% / 70%.

Contrast: charcoal on cream 14.5:1, charcoal on yellow 11.6:1, cream on charcoal 14.5:1, terracotta on cream 5.5:1. All pass WCAG AA; headline pairs pass AAA.

## Typography

| Role | Face | Loading |
|---|---|---|
| Headlines, dish names, floor codes | Bricolage Grotesque (opsz + wdth axes) | `next/font/google`, swap, variable `--font-bricolage` |
| Body, navigation, UI | Manrope | `next/font/google`, swap, variable `--font-manrope` |

Fallback stacks: `ui-sans-serif, system-ui, sans-serif`.

Fluid scale (`.display-*` in globals.css):

| Class | Size | Where |
|---|---|---|
| `.display-xl` | clamp(2.75rem, 1.2rem + 7vw, 7.5rem) | hero, final CTA, inner-page heroes |
| `.display-lg` | clamp(2.4rem, 1rem + 5.2vw, 5.5rem) | section headlines |
| `.display-md` | clamp(2rem, 1rem + 3.4vw, 4rem) | sub-sections, kitchen captions, floor labels |
| `.display-sm` | clamp(1.5rem, 1rem + 1.6vw, 2.25rem) | panel titles, drawer links |
| `.lede` | clamp(1.05rem, 0.95rem + 0.5vw, 1.35rem) | section introductions, max 34em |

Headlines: weight 700, tracking −0.025em, line-height 0.96, `text-wrap: balance`. Body line length ≤ 62ch (`.measure`). Sentence case everywhere; no all-caps labels.

## Layout

- `.container`: `min(100% − 2rem, 84rem)`; 4rem gutters from 768px.
- `.section`: block padding `clamp(4.5rem, 6vw + 2rem, 9rem)`.
- Breakpoints: Tailwind defaults plus `xs` 384px and `3xl` 1600px. Designed and checked at 360, 390, 768, 1024, 1440.
- Radii: pill (buttons, chips), 1.75rem (`rounded-3xl`) for media frames, 1rem for small tiles. Rounded shapes are reserved for media and controls, not for every box.
- Mobile reserves `--bottom-bar-h` (4rem + safe area) for the persistent Menu / Call / Directions bar.

## Components

| Component | File | Notes |
|---|---|---|
| `Button` | `components/ui/Button.tsx` | `primary` (yellow fill, charcoal text), `outline` (transparent, current-colour border; add `onLight` on cream), `dark` (charcoal fill, cream text). Hover scale 1.03, arrow shifts 4px. Renders `<a>` for external/tel/anchor, `Link` for internal. |
| `FloorChip` / `FloorGuide` | `components/ui/FloorChip.tsx` | The single wayfinding device repeated site-wide: yellow disc with `G` or `01` plus floor name and service. |
| `SectionHeading` | `components/ui/SectionHeading.tsx` | kicker + display headline + lede. |
| `Reveal` | `components/ui/Reveal.tsx` | Wraps a block; fades `.reveal` children once on entry. |
| `SmartVideo` | `components/ui/SmartVideo.tsx` | Muted, inline, poster-first; plays only while on screen; shows poster only under reduced-motion or save-data. |
| `Lightbox` | `components/ui/Lightbox.tsx` | Image/video dialog; Escape closes, arrows navigate, focus trapped and returned. |
| `Header` / `MobileBar` / `Footer` | `components/layout/*` | Sticky header transparent over the hero, charcoal after 24px scroll or on inner pages. Drawer on < 1024px. |

## Motion

GSAP 3 + ScrollTrigger only (`src/lib/gsap.ts` registers once; ScrollToPlugin for gallery dots). All animation lives inside `useGSAP` with a scope and `gsap.matchMedia()` so it reverts on unmount and never runs under `prefers-reduced-motion: reduce`.

| Section | Technique | Pin? |
|---|---|---|
| Hero | staggered word reveal, 7s soft zoom, copy parallax on exit | no |
| Signature gallery | horizontal track pinned with `containerAnimation`; mobile uses native scroll-snap | desktop pin (track length) |
| Traveller | staggered panel entrance; split reveal of the two floors with a G → 01 connector | no |
| Location | route line draw + pin drop on entry | no |
| Final CTA | slow image settle, copy entrance | no |

Easing: `power3.out` for entrances, `none` for anything scrubbed, `power2.inOut` for programmatic scrolls. Durations 0.5–1.1s. No autoplaying decorative loops except the hero scroll cue.

## Accessibility and content rules

- Landmarks: one `<h1>` per page, sections labelled by their headings, `nav` for primary, mobile, footer and quick actions.
- Keyboard: tabs use arrow keys; carousels have visible buttons; lightbox traps focus; skip link to `#main`.
- Focus ring: 3px yellow (terracotta on cream).
- Floors are always named in full the first time on a page ("Ground Floor · Fast Food & Self-Service"). Never imply separate menus, hours, phones or entrances.
- Business facts render only from `src/data/business.ts`; unverified fields show a visible "not available" state.
