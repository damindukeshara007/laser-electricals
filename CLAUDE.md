# CLAUDE.md — LASER Electricals & Engineering Service

## 1. Core Identity & Ground Truth (NEVER Hallucinate)
- **Legal Business Name:** LASER Electricals & Engineering Service
- **Government Registration No:** G/14/3964
- **Leadership:** Led by an NVQ Certified Master Electrician with 25+ years of field experience
- **Address:** No. 65, Summer Garden, Narigama, Hikkaduwa, Galle District, Southern Province, Sri Lanka
- **Phone / WhatsApp:** +94 77 432 8065 | +94 71 492 5693
- **Email:** laserhikka@gmail.com
- **Flagship Specialization:** Telecommunication & Broadcast Engineering
- **Verified Sri Lankan Broadcast Clients:** Sirasa TV, Siyatha TV, Supreme TV, Shraddha TV
- **Verified Overseas Experience:** Dubai (UAE), Maldives, Myanmar
- **Core Disciplines:**
  1. Telecommunication & Broadcast Engineering (Flagship)
  2. Electrical Wiring (Internal/External, 3-Phase Distribution)
  3. Lightning Protection & Copper Earthing Systems
  4. CCTV & Security Systems
  5. Plumbing & Sanitation Engineering
  6. Scheduled & Emergency Maintenance Services

## 2. Anti-"AI Slop" Visual & UX Rules (STRICT)
- **Aesthetic:** Swiss-Industrial Technical Blueprint. High-contrast daylight architecture (`#F4F4F2` concrete off-white canvas, `#111315` carbon ink, `#D4D4D0` 1px hairline structural borders, `#D97706` / `#EAB308` high-voltage amber accents).
- **BANNED Patterns:**
  - NO purple/indigo/neon gradients, glassmorphism blur cards, or SaaS-style 3-column feature grids with generic Lucide icons.
  - NO generic AI copy ("elevate", "cutting-edge", "seamless", "holistic", "unlock your potential", "tailored solutions"). Write like a senior electrical & RF transmission engineer.
  - NO fake testimonials, invented team members, or unverified client names.
- **Custom Technical Artifacts:** Build custom inline SVG engineering schematics (3-phase distribution single-line diagram, copper earthing pit cross-section, RF broadcast tower diagram) rather than stock icons.
- **Typography (`next/font/google`):** `Space_Grotesk` (headings), `Inter` (body), `JetBrains_Mono` (Reg No, specs, voltage/resistance metrics, coordinates).
- **Motion (`motion` / Framer Motion):** Crisp mechanical easing `[0.22, 1, 0.36, 1]`. Zero bouncy spring effects. Keep animations in isolated Client Components so all SEO text remains Server-Rendered.

## 3. Tech Stack, Performance & Security
- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS v4).
- **Performance:** Static-first rendering (`export const dynamic = 'force-static'` on marketing/service pages). Zero layout shift.
- **Security:**
  - Configure strict `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` in `next.config.ts`.
  - Validate all quote form inputs server-side using `zod` + honeypot + rate limiting.

## 4. SEO, AEO & GEO Engineering Rules
- **Dedicated Intent Routes:**
  - `/` (Authority Hub & Broadcast/Telecom Flagship)
  - `/services/telecom-broadcast-engineering` ("Best telecommunication engineering in Sri Lanka")
  - `/services/electrical-contractors-galle` ("Best electrical service in Galle & Hikkaduwa")
  - `/services/lightning-protection-earthing` ("Lightning protection & copper earthing Sri Lanka")
  - `/services/cctv-plumbing-maintenance` ("Commercial CCTV, plumbing & AMC maintenance Galle")
  - `/projects` (Broadcast networks & UAE / Maldives / Myanmar track record)
  - `/about` (25+ years NVQ Master Electrician credentials & Gov Reg G/14/3964)
  - `/contact` (Site inspection & quote request + Hikkaduwa coordinates)
- **AEO (Answer Engine Optimization):** Every service page must include an `<h2>` FAQ section using real buyer questions, each answered immediately in a standalone 40–60 word fact-dense paragraph citing `G/14/3964`, NVQ certification, and specific technical standards, accompanied by `FAQPage` JSON-LD.
- **GEO (Generative Engine Optimization):**
  - Include structured HTML `<table>` specification comparisons on every service page so LLMs can parse technical capabilities cleanly.
  - Generate `public/llms.txt` (under 10KB, structured Markdown index of business credentials, services, clients, and routes) and `app/robots.ts` explicitly allowing `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended`.
  - Inject comprehensive `ElectricalContractor`, `ProfessionalService`, `Person` (Founder), `Service`, and `BreadcrumbList` JSON-LD schemas on every route.