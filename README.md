# BeeForReal — Photography Studio Website

A marketing/advertising website for BeeForReal Photography Studio. No backend,
payments, or authentication — this is a static, deployable frontend built to
showcase the studio, its services, and its work, and to collect booking
inquiries (form is UI-only until wired to an email service).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Framer Motion

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Cloudflare Pages (or Vercel,
Netlify, etc.) — same flow as the portfolio and Tafa's Cakes projects.

## What's real vs. placeholder

- **Images**: every photo on the site is a stable placeholder (via
  picsum.photos, seeded so links never break) — see `src/data/images.ts`.
  Swap in real BeeForReal photography before launch.
- **Contact form**: submits nowhere yet. Wire it to Resend, Formspree, or a
  small serverless function to actually receive inquiries.
- **Map**: uses a keyless Google Maps embed pointed at "Benoni, Gauteng" —
  update the query string in `src/components/Contact.tsx` with the real
  studio address.
- **WhatsApp/phone/email/socials**: placeholder numbers and handles in
  `src/components/Contact.tsx` and `src/components/Footer.tsx`.

## Features included

- Cinematic loading screen (animated 6-blade aperture, echoing the honeycomb/
  bee motif in the brand name)
- Live color customizer (floating panel, CSS-variable driven, with 6 presets)
- Sticky glass navbar that shrinks on scroll, with an Experience Mode switch
- **Standard Website** mode: hero, promo banners, about, team, filterable
  masonry gallery with lightbox + EXIF-style metadata, services, an
  interactive booking flow, pricing, testimonials, contact
- **Gallery Experience** mode: a scroll-driven 3D corridor walkthrough of the
  portfolio, built with CSS 3D transforms + Framer Motion (no Three.js
  dependency, so it stays light and reliable)
- **Booking system** (`#booking`): 5-step flow — session type, date/time,
  package + extras, contact details, review — ending in a confirmation
  screen with a reference number and an "Add to calendar" (.ics) download.
  No payment or account required; requests land in the admin dashboard.
- **Admin CMS** at `/admin` (no login, as requested): manage Bookings,
  Gallery, Team, Services, Pricing, Testimonials, homepage Banners, and the
  site's colors, plus a Backup & Data tab to export/import/reset content as
  JSON. Edits made here are picked up by the public site's data on next
  load, since both read from the same `ContentContext`.
- Fully responsive, keyboard-focusable, and respects `prefers-reduced-motion`
- `robots.txt` + `sitemap.xml` stubs for SEO in `public/`

## About the admin CMS — important limitations

There's no backend or database in this build, so the CMS persists content to
**this browser's `localStorage` only**:

- Edits made in `/admin` are **not visible to other visitors** and don't sync
  across devices or browsers — they only affect what *you* see, on the
  device you edited from.
- Clearing browser data, using a different browser, or visiting in a private/
  incognito window will show the original placeholder content.
- **Use the Backup & Data tab to export a JSON backup after making edits**,
  and re-import it if you switch devices or clear your browser.
- The dashboard has no login — anyone who knows or guesses `/admin` can edit
  content on their own browser (though, again, this can't affect what other
  visitors see). Don't rely on this for anything sensitive; add real
  authentication before treating it as a production content system.
- For real, server-synced content management, this would need a small
  backend (an API + database) similar to the Tafa's Cakes project's
  Express/Prisma/Supabase setup — the CMS's data shape (`ContentContext`)
  is already structured to make that swap straightforward later.

To preview the admin dashboard locally without deploying, visit `/admin`
directly (works with `npm run dev` and once deployed to Cloudflare Pages —
a `public/_redirects` file handles the routing). In the single-file preview
HTML, append `#/admin` to the URL instead.


## Not included (by request)

Payments and user authentication/login — booking and admin CMS are both in
place, but neither collects payment nor requires an account. All of this can
be layered on later (Tafa's Cakes uses a similar Express/Prisma/Supabase
pattern that would extend cleanly here — including turning the CMS's
localStorage into real server-synced storage).
