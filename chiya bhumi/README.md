# The Ember House — Contemporary Restaurant Website

A complete, responsive, production-ready restaurant website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Custom CSS / CSS Modules** (no Tailwind CSS), and **Lucide React**.

> **Note:** All restaurant contact details, chef profiles, testimonials, menus, and reservation/contact submissions are **fictional demonstration content**. No live bookings or emails are sent.

## Pages Included

- `/` — Home (Announcement bar, hero with masked entrance & rotating scroll badge, quick-glance info bar, marquee ticker, philosophy, signature dishes, winter tasting menu, atmosphere & pillars, sample testimonials, hours & location, CTA banner, footer)
- `/about` — Our Story (Brand narrative, sourcing, fictional Executive Chef profile, values, timeline)
- `/menu` — Interactive Menu (6 categories, dietary filters `V`/`VG`/`GF`/`DF`, featured badges, URL query filtering `?category=`)
- `/gallery` — Responsive Gallery & Keyboard-Accessible Lightbox (category filters, `ArrowLeft`/`ArrowRight`/`Escape`)
- `/reservations` — Table Reservation UI (client-side validation, Monday closure rule, loading state, honest demo confirmation summary)
- `/contact` — Contact & Location (validated inquiry form, demo confirmation state, hours, social links, styled demo map placeholder)

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Free Deployment

### Option 1: Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Visit [vercel.com](https://vercel.com) → **Add New Project** → select the repository.
3. Keep the detected Next.js preset (`vercel.json` is preconfigured) and click **Deploy**.

### Option 2: Netlify
1. Push this project to GitHub.
2. Visit [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. `netlify.toml` is preconfigured with `npm run build` and `@netlify/plugin-nextjs`. Click **Deploy site**.

## Going Live (Backend Integration Points)

- Update fictional details and prices inside `src/data/restaurant.ts`.
- Update `metadataBase` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` to your live domain.
- Connect `src/components/ReservationForm.tsx` to `POST /api/reservations` (Resy, OpenTable, SevenRooms, or a database).
- Connect `src/components/ContactForm.tsx` to `POST /api/contact` (Resend, Postmark, or SendGrid).
- Replace the styled map placeholder on `/contact` with your live Google Maps or Mapbox embed.
