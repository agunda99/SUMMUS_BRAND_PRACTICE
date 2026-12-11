# Summus Brand Practice

Marketing website for **Summus Brand Practice**: the Full-Spectrum Framework, services, free diagnostic, insights and downloads.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Zod + React Hook Form

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run check` | Lint, typecheck and build in one go (also runs in CI) |

Requires Node.js 20.9 or newer (`.nvmrc` pins 22).

## Environment variables

Copy `.env.example` to `.env.local` for development, and add the same values in your host's settings for production.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public address. Used for canonical links, the sitemap, `robots.txt` and share images. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Delivers contact-form enquiries to your inbox through [Resend](https://resend.com). Until set, the form falls back to opening an email draft. |
| `NEXT_PUBLIC_BOOKING_URL` | Cal.com / Calendly link. Shows a booking section on `/contact`. Leave empty to hide it. |

## Brand assets

All logo files live in `public/brand/` (served at `/brand/...`); `public/brand/brand-guide.png` is the one-page usage guide.

| File | Use |
|---|---|
| `summus-logo.svg` / `-reversed.svg` | Primary lockup for light / dark backgrounds |
| `summus-wordmark.svg` / `-reversed.svg` | Compact lockup without the descriptor, for small spaces |
| `summus-logo-black.svg` / `-white.svg` | One-colour versions |
| `summus-logo-stacked.svg` / `-reversed.svg` | Vertical lockup |
| `summus-mark*.svg` | The contour S on its own |
| `favicon.svg`, `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `icon-*.png` | Browser tab, home-screen and app icons (wired up automatically) |

In code, use `components/layout/Logo.tsx` (inline SVG, `variant="light" | "dark"`, `compact`). Its path data is in `components/layout/logo-paths.ts`. Typefaces are converted to outlines, so the logo has no font dependency.

## Where things live

```
app/                 Routes, layouts, metadata, share images, API route
components/          UI, motion and page building blocks
  layout/            Header, footer, PageHero, intro
  motion/            Reveal, scroll-spy, scroll-lit text
  framework/ home/ diagnostic/ …
lib/content/         ALL site copy and data (edit wording here, not in pages)
lib/                 Scoring, PDF generation, schemas
```

**Editing copy:** change text in `lib/content/*`. Key files: `site.ts` (home page, navigation), `framework.ts` (the eight layers), `services.ts`, `approach.ts`, `about.ts`, `insights.ts`, `cases.ts`, `tiebreak.ts`, `diagnostic-copy.ts`.

## Design system in one paragraph

Dark "ink" stages (`bg-ink`) with `aurora`, `grid-lines` and `grain` layers frame the heroes, process sections and calls to action; white and light-grey sections carry the reading content. Small uppercase labels automatically use the monospace font. Every inner page starts with `PageHero`. Motion is layered: CSS scroll-driven effects first (zero JavaScript), Framer Motion where interaction needs it, and everything switches off for visitors who prefer reduced motion. Content is always visible with JavaScript disabled.

## Before you launch

| # | Task | Where |
|---|------|-------|
| 1 | Add Resend keys so enquiries reach your inbox. | `.env.local` / host settings |
| 2 | Add your booking link (optional). | `NEXT_PUBLIC_BOOKING_URL` |
| 3 | Set your real domain. | `NEXT_PUBLIC_SITE_URL` |
| 4 | Replace the illustrative case studies with approved client work. Numbers and quotes only show when `verified: true`. | `lib/content/cases.ts` |
| 5 | Add real, approved testimonials (the section stays hidden until you do). | `lib/content/testimonials.ts` |
| 6 | Add real team names and bios (the About page shows roles until you do). | `lib/content/team.ts` |
| 7 | Set real publication dates on the articles. | `lib/content/insights.ts` |
| 8 | Have a lawyer review the privacy policy and terms. | `app/legal/*` |
| 9 | Add rate limiting for `/api/contact` at your host (for example Vercel Firewall). | host settings |

## Deploying

Works on any Node host. On [Vercel](https://vercel.com): import the repository, add the environment variables above, and deploy. `.github/workflows/ci.yml` runs lint, typecheck and build on every push and pull request.

## Notes for contributors

- `cacheComponents` is enabled: avoid `new Date()`, `Date.now()` and `Math.random()` in server components. The footer year is handled by `CopyrightYear`.
- Keep American English and plain language. Do not invent statistics, clients or quotes.
- Client components (`Card`, `HoloStack`, `LayerStoryPanel`) can only receive plain data from server components, so never pass them objects that contain functions such as the layer `icon`.
