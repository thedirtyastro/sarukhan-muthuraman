# Sarukhan — Personal Portfolio

A quiet, editorial portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion — four routes (`/`, `/works`, `/journey`, `/about`), a shared double-ring button system, a slow-drifting pastel background, and soft blur/fade page transitions.

## Run it

```bash
git clone https://github.com/thedirtyastro/sarukhan-muthuraman.git
cd sarukhan-muthuraman
npm install
npm run dev
```

Then open `http://localhost:3000`.

`npm run build` produces a production build. Note: the first build needs internet access once, to fetch the Manrope font files from Google Fonts (`next/font/google` does this automatically at build time and self-hosts the result — completely normal for any Next.js project, nothing to configure).

## Editing content

All the text is in **`lib/content.ts`**: contact details, social links, projects, journey and about text. Photos are in `public/`.

## Visitor count

The live visitor count uses Upstash Redis. Create a `.env.local` file with your own values, and don't commit it:

| Variable | Used for |
| --- | --- |
| `UPSTASH_REDIS_REST_URL` | Database address |
| `UPSTASH_REDIS_REST_TOKEN` | Database access token |

## Structure

```
app/
  layout.tsx      → fonts, background atmosphere, navbar (persists across routes)
  template.tsx     → route-level transition wrapper (fade + blur + drift, runs on every nav)
  page.tsx          → Hello
  works/page.tsx    → Works
  journey/page.tsx  → Journey
  about/page.tsx    → About (contact + social footer live here)

components/
  RingButton.tsx        → double-ring pill button (primary/secondary/small/large)
  RingIconButton.tsx    → double-ring circular icon button (used for arrows)
  Navbar.tsx             → floating paper-object nav, shrinks + opacifies on scroll
  BackgroundAtmosphere.tsx → drifting pastel light + paper grain, respects reduced motion
  ImageFrame.tsx         → framed image with subtle parallax + hover scale (or placeholder wash)
  Reveal.tsx             → scroll-triggered blur/fade/settle wrapper
  WorkGallery.tsx        → spotlight project carousel (drag, swipe, arrows, keyboard, dots)
  JourneyTimeline.tsx    → single drawn line + settling milestones
  PageLabel.tsx          → tiny "01 / HELLO" style eyebrow
  SocialLinks.tsx

lib/
  content.ts   → all copy — the file to edit
  motion.ts     → shared easing curves + reveal/transition variants
```

## Notes

- Colors, type scale, spacing, and radii are all defined as design tokens in `tailwind.config.ts` — nothing is hardcoded inline as a magic hex value.
- `prefers-reduced-motion` disables the background drift and shortens transitions site-wide (see `app/globals.css`).
- The double-ring is a single reusable primitive (`RingButton` / `RingIconButton`) — every button on the site is one of these two components, so the signature look stays consistent everywhere you add a new CTA.
