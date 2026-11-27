# Arashiro Odontologia Integrada

## Project
Public Brazilian Portuguese dental-clinic landing page. Preserve the existing section sequence, sophisticated editorial identity, and Cormorant Garamond / DM Sans fonts when adapting content. Official brand assets and five clinic photos are in `client/public/brand/` and `client/public/images/`. Do not recreate the logo or reuse former clinics' dentists, contact details, patient stories, or clinical results.

## Frontend
React + TypeScript, Vite, Tailwind, Framer Motion, Lucide, Wouter. Main page: `client/src/pages/Home.tsx`. Theme: `client/src/index.css`. Clinic contacts, hours, gallery captions, and WhatsApp messages: `client/src/config/siteConfig.ts`.

The page includes camera steps (desktop tabs/mobile accordion), category-filtered icon treatment cards, gallery with keyboard-navigable lightbox, and direct WhatsApp scheduling. The user requested replacing the registration form with WhatsApp-only contact; do not restore the form without a new request. Preserve the floating button's navy/champagne colors and use the WhatsApp brand icon. Full street/neighborhood and technical director/CRO still need clinic confirmation; do not invent them. Supplied contact hours are initial briefing values.

## Server and persistence
Express + PostgreSQL with Drizzle. Preserve the existing database and inquiry records.
- `POST /api/leads`: shared Zod validation; name, Brazilian local phone with DDD, supported service, and return period.
- Saves into the existing `inquiries` table, recording the return period in `message`; no migration required.
- `POST /api/inquiries` remains available for compatibility.
- Do not log request or response bodies containing patient contact details.

## Commands
- `npm run dev`: managed Start application workflow, port 5000.
- `npm run check`: TypeScript.
- `npm run build`: production build.
- `npx tsx --test server/leads.test.ts`: lead endpoint validation, persistence contract, and failure tests with isolated fake storage.
