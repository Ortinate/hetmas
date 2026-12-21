# Feature Spec: Hetmas Company Limited Corporate Website Rebuild

## 1. Goal & Non-Goals
- **Goal:** Replace the under-construction visual scaffold and monolithic 724-line `src/App.tsx` with a fresh, architectural industrial-engineering multi-page corporate website (`/`, `/services`, `/services/:slug`, `/hseq`, `/about`, `/contact`) featuring custom monogram + industrial visual plates, real Vercel `/api/inquiry` submission + WhatsApp Business (`+233244207992`), strict **Android 5+ / Chrome 49+ / iOS 10+** compatibility, and WCAG 2.2 AA compliance.
- **Non-Goals:** No invented project metrics, fake client logos, or unverified certifications; no exposing private ORC/TIN numbers publicly; no CMS or database.

## 2. Domain Terms & Linked ADRs
- Canonical domain terms & banned synonyms: `docs/DOMAIN.md`
- Architecture & legacy browser contract: `docs/adr/0001-multi-page-routing-and-legacy-browser-floor.md`
- Inquiry backend & WhatsApp channel: `docs/adr/0002-inquiry-transport-and-whatsapp-channel.md`

## 3. Strategic Interface & Visual Contract
- **Design System (Fresh Architectural Light & Steel — NO hazard stripes, NO blueprint grid/watermark):**
  - Surfaces: Light architectural stone/concrete `#F4F6F8`, pure plate `#FFFFFF`, deep structural slate `#0E1B29`, corporate steel blue `#163A5F` / `#1D4670`, border hairlines `#D8E0E8`.
  - Ink & Contrast (>= 4.5:1 AA): `#0E1B29` primary on light, `#3E5166` secondary on light, `#4F647A` input placeholders (6.0:1), `#FFFFFF` / `#D5E2F0` on dark.
  - Accent (10% discipline): Machined signal amber `#E5A210` / `#F4B41A` with `#0E1B29` ink on primary CTAs; deep bronze `#8A5800` for light-surface accent text (6.1:1); `#157A42` WhatsApp Business CTA.
  - Focus Rings: `#163A5F` on light surfaces, `#F4B41A` on dark surfaces — explicit across `a`, `button`, `input`, `select`, `textarea`.
  - No eyebrow/kicker badges above display `<h1>` headings; no decorative status dots; no `<dialog>.showModal()`.
- **Data Contract (`src/data/companyProfile.ts`):**
  - `DivisionTrack = 'industrial' | 'commercial'` added to `ServiceDivision` (`5.1`–`5.16` `'industrial'`, `5.17`–`5.18` `'commercial'`).
  - Export `INDUSTRIAL_DIVISIONS`, `COMMERCIAL_VENTURES`, `QUALITY_ASSURANCE_ITEMS`, `WHATSAPP_NUMBER_E164 = '233244207992'`, and `getDivisionBySlug(slug: string)`.
- **Router Contract (`src/lib/router.ts`):**
  - Pure History API router (`useRouter()`, `navigate(to: string)`, `<AppLink to="...">`) handling `/`, `/services`, `/services/:slug`, `/hseq`, `/about`, `/contact`, query params (`?service=slug`), `popstate`, document title updates, and `prefers-reduced-motion`-respecting scroll.
- **Inquiry Transport Contract (`src/lib/inquiryTransport.ts` + `api/inquiry.ts`):**
  - `submitInquiry(values: FormValues & { website?: string }): Promise<InquiryResult>` (`{ ok: true; provider: string } | { ok: false; code: 'VALIDATION_ERROR' | 'TRANSPORT_UNCONFIGURED' | 'NETWORK_ERROR'; message: string }`).
  - `buildMailtoUrl(values: FormValues)` and `buildWhatsAppUrl(message?: string)`.
- **Hosting Rewrite (`vercel.json`):** Rewrite non-`/api/*` non-asset paths to `/index.html`.

## 4. Merge Danger & Rollout
- **Two-Way Doors:** Visual system, pages, components, router, tests, CSS legacy compliance.
- **One-Way Doors (Human-Approved):** `/api/inquiry` external email adapter (env-var gated, never fakes sends), WhatsApp Business CTA on `+233244207992`, `vercel.json` routing, preserving private Reg/TIN stance.

## 5. Deterministic & Runtime Proof Criteria
- `node scripts/verify-all.mjs` MUST pass green:
  1. `tsc -b` + `vite build` (both modern ESM + legacy `nomodule` bundles)
  2. Compiled CSS audit: zero `display:grid`, zero flex `gap:`, zero `inset:0`, zero `rgb(r g b / a)`, zero `#RRGGBBAA`, zero `--tw-*-opacity`, has `nomodule` and `<noscript>`
  3. Source audit: zero `hetmas-hazard-bar`, zero `progress-sheen`, zero unguarded `.showModal()`, zero banned synonyms from `docs/DOMAIN.md`, zero `<h1` inside dialogs/drawers
  4. Unit tests (`node --test scripts/verify-all.test.mjs`): division track split (16/2), unique slugs, router path matching, and `/api/inquiry` validation/honeypot/unconfigured-503 behavior.
- Live runtime check: boot production build / preview and inspect real routes (`/`, `/services`, `/services/smpp-services`, `/hseq`, `/about`, `/contact`) plus real form error & submission handling.

## 6. Isolated Implementation Slices
- **Assets:** Pure Swiss typographic wordmark (`HetmasMark.tsx` — no icon beside Hetmas), monochrome `public/favicon.svg`, zero AI-generated placeholder photography.
- **Slice A (`Model: pro`):** `src/data/companyProfile.ts`, `src/lib/router.ts`, `src/lib/inquiryTransport.ts`, `api/inquiry.ts`, `vercel.json`, `scripts/verify-all.test.mjs`.
- **Slice B (`Model: pro`):** `index.html`, `public/favicon.svg`, `src/index.css`, `src/components/HetmasMark.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/ContactForm.tsx`.
- **Slice C1 (`Model: pro`):** `src/pages/HomePage.tsx`, `src/pages/ServicesPage.tsx`, `src/pages/ServiceDetailPage.tsx`.
- **Slice C2 (`Model: flash`):** `src/pages/HseqPage.tsx`, `src/pages/AboutPage.tsx`, `src/pages/ContactPage.tsx`, `src/pages/NotFoundPage.tsx`, thin `src/App.tsx`, delete `src/components/ServiceModal.tsx`.
