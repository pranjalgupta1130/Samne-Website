# Samne: Official Website

> **"Your brand. Inside every rickshaw ride."**

Official web application for **Samne** (`samne.in`), an in-cabin illuminated auto-rickshaw transit advertising platform operating across Mumbai's Western Suburbs. Samne places backlit passenger-facing frames inside auto-rickshaws at eye level (not exterior transit wraps), combining 18 to 24 minute ride dwell times with geotagged installation proof and QR scan tracking.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) `14.2.35` (App Router, React `18.3.1`)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with self-hosted `Plus Jakarta Sans` (`next/font/google`)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) with `useReducedMotion()` support
- **Icons:** [Lucide React](https://lucide.dev/)
- **CMS Schemas:** [Sanity](https://www.sanity.io/) schema definitions (`src/sanity/schemas/`)
- **Email & Persistence:** [Resend](https://resend.com/) transactional email (`src/lib/mailer.ts`) and Vercel KV / Upstash Redis REST adapter (`src/lib/storage.ts`)
- **Deployment:** [Vercel](https://vercel.com/)

---

## Architecture & Key Routes

### Public App Router Pages

- **`/`:** Homepage featuring the value hero, interactive day/night cabin format visualizer, dwell-time metrics, featured campaigns, pilot configurator, and FAQ preview with `Organization`/`LocalBusiness` and `FAQPage` JSON-LD.
- **`/format`:** In-cabin illuminated frame specifications, interior vs. exterior comparison, day/night visibility simulator, and four-step verification loop.
- **`/campaigns` & `/campaigns/[slug]`:** Verified case studies (`stuck-in-traffic`, `mk-ghare-jewellery`) with geotagged metrics and expandable campaign breakdowns.
- **`/brands`:** Media buyer comparison matrix, 50-auto / 100-auto / custom pilot configurator, and media-kit inquiry flow.
- **`/about`:** Founder narrative, operational ethics, and driver-partner revenue model.
- **`/insights` & `/insights/[slug]`:** Editorial field notes and dynamically published team posts (`BlogPosting` JSON-LD, topic filtering, and search).
- **`/contact`:** Pre-filled campaign planner, validated enquiry form with bot honeypot, Resend email delivery, WhatsApp handoff (`+91 75066 98348`), and direct founder contact (`Dillan Kacheria`).
- **`/privacy` & `/terms`:** Legal and data transparency pages.

### Official Team Portal & API Modules

- **`/login` (`OfficialPortal.tsx`):** Hidden from search indexing (`noindex, nofollow`) and discreetly linked in the footer. Enforces `@samne.in` domain-first gating, per-account salted `scrypt` credentials (`src/lib/official-accounts.ts`), signed `HttpOnly` session cookies invalidated on passcode rotation (`src/lib/auth.ts`), Change Passcode, 6-digit Forgot/Reset Passcode, an Insights composer with two-step Delete confirmation, and a Case Studies publisher with two-step Delete confirmation. See [docs/SEO_PUBLISHING_PLAYBOOK.md](docs/SEO_PUBLISHING_PLAYBOOK.md) for the weekly `/insights` cadence and article template.
- **API Endpoints:** `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/change-password`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET`/`POST /api/insights`, `DELETE /api/insights/[slug]`, `GET`/`POST /api/campaigns`, `DELETE /api/campaigns/[slug]`, and `POST /api/contact` with sliding-window IP rate limiting (`src/lib/rate-limit.ts`).
- **SEO & Security:** Dynamic `src/app/sitemap.ts`, `src/app/robots.ts` (disallowing `/login` and `/api/`), canonical/Open Graph helpers in `src/lib/seo.ts`, and HTTP security headers in `next.config.mjs`.
- **Transactional Email (`src/lib/mailer.ts`):** Uses Resend when configured to send official recovery codes and `/contact` enquiry notifications, with clean local-development terminal fallbacks when no API key is set.

---

## 12-Phase Implementation Roadmap

1. **Phase 1: Project Initialization & Guardrails:** Repository scaffolding, Next.js `14.2.35`, React `18.3.1`, TypeScript, and Tailwind CSS setup.
2. **Phase 2: Design System & Accessibility Tokens:** Strict black-and-yellow palette (`#050505`, `#222222`, `#171717`, `#F9D447`, `#F5F5F5`, `#A6A6A6`), self-hosted typography, `min-h-[44px]` touch targets, and focus-visible rings.
3. **Phase 3: Global Shell & Navigation:** Responsive `Navbar`, mobile drawer, `Footer`, and persistent `FloatingWhatsAppButton`.
4. **Phase 4: Homepage & Format Visualizer:** Hero section, interactive day/night cabin visualizer, dwell-time comparison, and real in-rickshaw photography.
5. **Phase 5: In-Auto Format Deep Dive:** `/format` architecture, glare-balanced day/night comparison, and four-step geotagged verification workflow.
6. **Phase 6: Campaigns & Case Studies:** `/campaigns` and `/campaigns/[slug]` showcasing `Stuck in Traffic?` and `M K Ghare Jewellers`.
7. **Phase 7: Brand Advertisers & Pilot Configurator:** `/brands` media buyer comparison matrix and 50-auto / 100-auto / custom fleet configurator.
8. **Phase 8: About & Driver-Partner Model:** `/about` founder story, boots-on-the-ground ethics, and driver compensation model.
9. **Phase 9: Insights Hub & Dynamic Publishing:** `/insights`, `/insights/[slug]`, and `/login` official team portal with authenticated publishing and deletion.
10. **Phase 10: Contact, Attribution & Email Delivery:** `/contact` planner, honeypot protection, rate limiting, and Resend transactional email integration.
11. **Phase 11: SEO, Structured Data & Legal Pages:** Dynamic `sitemap.xml`, `robots.txt`, JSON-LD schemas (`Organization`/`LocalBusiness`, `BlogPosting`, `FAQPage`), `/privacy`, and `/terms`.
12. **Phase 12: Security Hardening & Production Validation:** HTTP security headers, per-account salted `scrypt` credentials, session invalidation, recovery attempt caps, and production build checks.

---

## Sanity CMS Schemas (Reference Only)

Schema definitions are located in `src/sanity/schemas/index.ts` and export `schemaTypes`. They are currently reference schemas not wired to a live Sanity client (`@sanity/client` / `next-sanity` are not installed); live `/insights` and `/campaigns` publishing and deletion run via `src/lib/storage.ts` (`src/lib/insights-store.ts` and `src/lib/campaigns-store.ts`):

- **`campaign`:** Case study metadata, corridor/format tags, verified metrics, learnings, and media assets.
- **`insight`:** Editorial articles, categories, excerpts, key takeaways, structured sections, and author metadata.
- **`faq`:** Categorized advertiser, operations, measurement, and driver partner questions and answers.
- **`announcement`:** Time-bound operational or campaign notices.
- **`team`:** Leadership and operations team member profiles.

---

## Local Development & Deployment Overview

```bash
# Install dependencies
npm install

# Run TypeScript typecheck
npx tsc --noEmit

# Build for production
npm run build

# Start production server locally
npm run start
```

### Environment Configuration

Copy `.env.example` to `.env.local` for local development or configure the corresponding keys in Vercel Project Settings:

- **Site URL:** `NEXT_PUBLIC_SITE_URL` (`https://samne.in` in production)
- **Official Auth:** `SAMNE_ADMIN_PASSWORD` and `SAMNE_AUTH_SECRET` (`>= 32` characters required in production)
- **Persistent Serverless Storage:** `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) for persisting passcode updates and published insights across Vercel cold starts
- **Transactional Email:** `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_NOTIFICATION_EMAIL` (with `samne.in` SPF, DKIM, and DMARC records verified in Resend)
- **Optional Integrations:** `NEXT_PUBLIC_LINKEDIN_POST_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, and Sanity CMS variables (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`)
