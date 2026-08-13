# Sarukhan — Personal Portfolio

A quiet, editorial portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion — four routes (`/`, `/works`, `/journey`, `/about`), a shared double-ring button system, a slow-drifting pastel background, and soft blur/fade page transitions.

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

`npm run build` produces a production build. Note: the first build needs internet access once, to fetch the Manrope font files from Google Fonts (`next/font/google` does this automatically at build time and self-hosts the result — completely normal for any Next.js project, nothing to configure).

## Before this goes live — things to personalize

Everything below lives in **`lib/content.ts`** — one file, no hunting through components.

1. **Portrait & workspace images** — `app/page.tsx` and `app/about/page.tsx` currently render soft placeholder washes (via `ImageFrame`) instead of photos, since I don't have your images. Drop real files into `/public` and pass `src="/your-file.jpg"` into the two `<ImageFrame />` calls.
2. **Email + social links** — `site.email` and the `socials` array in `lib/content.ts` are placeholders. Swap in your real GitHub/LinkedIn/X/Instagram URLs and email.
3. **Journey timeline** — `journey.milestones` has your years and role titles marked "Add year" / "Add role · company" as placeholders. I know from our past conversations that your roles include ZOHO, Rocket Finance, and Tradala Trade Solutions / Xyra Labs — I didn't hardcode them because I don't know the correct chronological order or exact dates, and didn't want to guess wrong on your own timeline. Slot them in in the right order.
4. **Works — third project** — the first two slots (Kalakruthi Costumes, ReviewFlow AI) are filled in from what you've shared with me. The third is an open placeholder for whatever you want to show next.
5. **About → Experience** — "Add years of experience" is a placeholder; put in a real number or drop the row.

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
