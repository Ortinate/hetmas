# ADR 0001: Multi-Page Architecture & Strict Legacy Browser Contract

- **Status:** Accepted
- **Date:** 2026-12-19

## Context
Hetmas Company Limited serves B2B procurement, engineering, oil & gas, mining, and site operations teams in Ghana and West Africa. Procurement officers frequently share specific capability links (`/services/smpp-services`) over email and WhatsApp, and field users access the site from older Android phones (Android 5+ / Chrome 49+ WebViews) and older iOS Safari devices. The initial PR #1 draft consolidated all content into a single 724-line `src/App.tsx` and reintroduced CSS Grid, Flexbox `gap`, and unguarded native `<dialog>.showModal()`, breaking older devices and preventing shareable URLs.

## Options Considered
1. **Single-page site with local modal state:** Simple, zero routing config, but division scopes cannot be bookmarked, shared, or indexed individually.
2. **Multi-page client routing (`Home`, `Services`, `/services/:slug`, `HSEQ`, `About`, `Contact`) with Vercel SPA rewrite + strict Android 5+ layout contract:** Shareable, bookmarkable, SEO-friendly, modular page boundaries, and zero crashes on older devices.
3. **Raise browser floor to Chrome 80+ / iOS 14+:** Easier CSS authoring, but excludes older field Android handsets in the target market.

## Decision
Adopt **Option 2**:
- Split the monolithic `src/App.tsx` into modular route pages (`/`, `/services`, `/services/:slug`, `/hseq`, `/about`, `/contact`) backed by a `vercel.json` SPA rewrite so deep links never 404.
- Enforce a strict **Android 5+ / Chrome 49+ / iOS 10+** runtime contract across all CSS and TSX:
  - Retain `@vitejs/plugin-legacy`, `cssTarget: 'chrome49'`, `postcss-preset-env`, and disabled Tailwind `*Opacity` corePlugins.
  - Ban Flexbox `gap`, CSS Grid multi-column layouts without legacy support, and unguarded `<dialog>.showModal()` across shipping components; use universal Flexbox + explicit margins and accessible ARIA overlays/routes.
- Separate `Mineral Water Production` and `Printing Press` into a distinct `DivisionTrack: 'commercial'` (**Commercial Ventures**) section so primary B2B industrial engineering services lead.

## Consequences
- Every capability division gets a clean, shareable URL (`/services/:slug`) and back-button navigation.
- A deterministic compatibility check can verify compiled CSS/TSX against `display:grid`, flex `gap:`, `rgb(... / ...)`, and unguarded `showModal()`.
- Slight extra discipline required when writing Tailwind spacing (explicit margins/widths instead of `gap-*` / `grid-cols-*`).
