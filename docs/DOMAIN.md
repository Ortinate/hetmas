# Domain Glossary, Module Boundaries & Merge-Danger Map

## 1. Ubiquitous Language & Entry-Point Map

| Canonical Term | Exact Domain Meaning | Banned Synonyms (Do Not Use) | Entry Points (Plain Paths) |
| :--- | :--- | :--- | :--- |
| `ServiceDivision` | One of Hetmas's 18 multidisciplinary divisions (`5.1`–`5.18`) defining `slug`, `code`, `cluster`, `track`, `highlights`, `subSections`, and optional `complianceNote`. | `ServiceOffering`, `CapabilityCategory`, `BusinessUnit` | `src/data/companyProfile.ts`, `src/pages/ServicesPage.tsx` |
| `DivisionTrack` | Two-value union (`'industrial' \| 'commercial'`) separating the 16 core B2B engineering/industrial divisions from the 2 `Commercial Ventures` (`mineral-water`, `printing-press`). | `BusinessLine`, `ServiceTier`, `SubsidiaryType` | `src/data/companyProfile.ts`, `src/pages/ServicesPage.tsx` |
| `ServiceClusterId` | The 5-value filter union (`all`, `engineering`, `access-lifting`, `industrial-hseq`, `logistics-commercial`) grouping divisions. | `ServiceCategory`, `DisciplineGroup`, `SectorFilter` | `src/data/companyProfile.ts`, `src/pages/ServicesPage.tsx` |
| `ServiceSubSection` | A titled technical deliverable group (`title` + `items[]`) nested inside a `ServiceDivision` and rendered on `/services/:slug`. | `ScopeBlock`, `WorkPackage`, `DeliverableGroup` | `src/data/companyProfile.ts`, `src/pages/ServiceDetailPage.tsx` |
| `COMPANY_INFO` | Singleton corporate identity record (legal name, 2019 incorporation, Atuabo head office, phone/WhatsApp/email, vision, mission, overview). | `CompanyMetadata`, `OrgProfile`, `SiteConfig` | `src/data/companyProfile.ts`, `src/components/Header.tsx` |
| `ExecutionStep` | One of the 8 sequential project delivery stages (Client Requirement Assessment through Client Review and Continuous Improvement). | `DeliveryPhase`, `WorkflowStage`, `ProjectMilestone` | `src/data/companyProfile.ts`, `src/pages/HseqPage.tsx` |
| `CoreValue` | One of Hetmas's 9 corporate principles (Integrity through Teamwork) pairing title and operational description. | `CompanyPrinciple`, `GuidingEthos`, `CorporatePillar` | `src/data/companyProfile.ts`, `src/pages/AboutPage.tsx` |
| `TARGET_INDUSTRIES` | The 13 economic and industrial sectors served across Ghana and West Africa. | `ClientSectors`, `MarketVerticals`, `ServedMarkets` | `src/data/companyProfile.ts`, `src/pages/HomePage.tsx` |
| `HSE_HIGH_RISK_AREAS` | The 8 high-risk site activities governed by JSA and permit-to-work controls. | `SafetyHazards`, `CriticalControls`, `PermitActivities` | `src/data/companyProfile.ts`, `src/pages/HseqPage.tsx` |
| `MANAGEMENT_ROLES` | The 12 leadership, supervisory, and operational roles defining Hetmas's functional structure. | `LeadershipTeam`, `OrgChartRoles`, `StaffPositions` | `src/data/companyProfile.ts`, `src/pages/AboutPage.tsx` |
| `REGULATORY_COMPLIANCE_ITEMS` | The 10 Ghanaian statutory, industry, and accreditation obligations governing operations and tender prequalification. | `Certifications`, `LegalPermits`, `VendorCredentials` | `src/data/companyProfile.ts`, `src/pages/HseqPage.tsx` |
| `FormValues` | Quote / Technical Consultation inquiry payload (`fullName`, `company`, `email`, `phone`, `service`, `message`) submitted via the configured inquiry transport. | `LeadSubmission`, `QuoteRequestDTO`, `TenderApplication` | `src/components/ContactForm.tsx`, `src/lib/inquiryTransport.ts` |

## 2. Strategic Module Boundaries

- **Domain & Content (`src/data/*`):** Pure TypeScript types and immutable corporate/service/QA data; zero React, DOM, or CSS imports.
- **Transport & Utilities (`src/lib/*`):** Pure browser-safe routing helpers, scroll/reduced-motion helpers, and the inquiry submission transport adapter.
- **Reusable Layout & UI (`src/components/*`):** `Header`, `Footer`, `ContactForm`, `WhatsAppCta`, and shared structural primitives; unidirectional props only.
- **Route Pages (`src/pages/*`):** `HomePage`, `ServicesPage`, `ServiceDetailPage`, `HseqPage`, `AboutPage`, `ContactPage`, `NotFoundPage` coordinated by a thin `src/App.tsx` shell.
- **Styling & Legacy Compatibility (`src/index.css`, `index.html`, `tailwind.config.js`, `postcss.config.js`, `vite.config.ts`, `vercel.json`):** Architectural corporate theme tokens, WCAG 2.2 accessibility, SPA rewrites, and `Android >= 5` / `Chrome >= 49` / `iOS >= 10` compilation.

## 3. Repo Merge-Danger Map

- **Two-Way Doors (Autonomous Builder Slices):** Replacing under-construction visuals with the corporate light/steel design system, splitting `App.tsx` into `src/pages/*`, restoring universal Flexbox (no CSS Grid / no flex `gap`) layouts, fixing WCAG 2.2 contrast/ARIA/focus bugs, adding deterministic verification checks.
- **One-Way Doors (Require Explicit Human Approval):**
  - **Outbound Inquiry Transport & WhatsApp (`src/lib/inquiryTransport.ts`, `src/components/ContactForm.tsx`, `api/*`):** Live external form submission & WhatsApp Business routing on `+233244207992` (ADR-0002).
  - **Legal, Statutory & Accreditation Copy (`src/data/companyProfile.ts`, `index.html`):** Regulatory representations, ISO advisory disclaimers, and keeping Reg/TIN numbers private on request (commit `834d7d1`).
  - **Public URLs, SEO & Hosting (`vercel.json`, `index.html`):** Multi-page SPA rewrites, canonical URLs, Open Graph metadata, and live domain routing (`www.hetmas.com`).
  - **Legacy Browser Floor (`vite.config.ts`, `.browserslistrc`, `postcss.config.js`, `tailwind.config.js`):** Strict `Android >= 5` / `Chrome >= 49` / `iOS >= 10` contract (ADR-0001).
