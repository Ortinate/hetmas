# ADR 0002: Inquiry Form Delivery Transport & WhatsApp Business Channel

- **Status:** Accepted
- **Date:** 2026-12-19

## Context
Hetmas's previous `ContactForm` only generated a local `mailto:` draft, causing drop-offs on mobile and webmail-only devices. In Ghana's industrial and contracting market, both live online RFQ submission and direct WhatsApp Business inquiries are primary conversion channels. Switching to live external transport touches PII and outbound email delivery (One-Way Door).

## Options Considered
1. **Client-side `mailto:` only:** Zero backend setup, but unreliable on mobile/webmail browsers.
2. **Vercel Serverless API (`/api/inquiry`) supporting Resend or Web3Forms via environment variables + graceful `mailto:` and WhatsApp Business (`+233244207992`) fallback:** Reliable server-side validation, spam honeypot, zero exposed client secrets, and transparent fallback when env vars are unset in preview/dev.
3. **Direct third-party form URL hardcoded in client code:** Exposes keys/endpoints in browser source.

## Decision
Adopt **Option 2**:
- Implement `api/inquiry.ts` (Vercel serverless Node/Web handler) validating `FormValues`, rejecting honeypot submissions, and forwarding inquiries via `RESEND_API_KEY` (to `INQUIRY_TO_EMAIL` / `info@hetmas.com`) or `WEB3FORMS_ACCESS_KEY`.
- If neither env var is configured yet, return HTTP `503` with `{ ok: false, code: 'TRANSPORT_UNCONFIGURED' }` so the UI never fakes delivery and instead presents one-click **Send via Email (`mailto:`)** and **Send via WhatsApp Business (`https://wa.me/233244207992`)** with the visitor's inquiry prefilled.
- Encapsulate client submission inside `src/lib/inquiryTransport.ts` and expose a one-tap WhatsApp Business CTA across Contact and Header/Footer touchpoints.

## Consequences
- Procurement teams get a real network RFQ flow in production as soon as `RESEND_API_KEY` or `WEB3FORMS_ACCESS_KEY` is added in Vercel Project Settings, and zero dead ends before then.
- Registration and TIN numbers remain private on tender prequalification request (preserving commit `834d7d1`).
