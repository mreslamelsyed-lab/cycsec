# CYSECX — Think Beyond Defense

Cybersecurity company site built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Firebase and a
configurable AI assistant (CyX). **This is an MVP: read `docs/KNOWN_LIMITATIONS.md` before deploying.**

## What is implemented
- Marketing site: Home, Services (8), Pricing (custom-quote packages), About, Contact, Privacy/Terms placeholders
- 5-level security awareness game (25 questions) with **server-authoritative scoring** (`/api/game/submit`)
- CyX chat widget on every page (mock provider by default; `anthropic` / `openai-compatible` when configured)
- Contact form -> `/api/contact` (Zod validation, service allow-list, rate limit, Turnstile verification, Firestore via Admin SDK)
- Firebase Auth login (email/password + Google) -> server session cookie (`__session`) -> admin check via custom claim
- `/admin` is protected (middleware cookie gate + server-side `verifySessionCookie` + `admin` claim). **Its sub-pages are not built.**
- Firestore + Storage rules, security headers (CSP/HSTS/etc.), robots/sitemap

## Quick start (demo mode, no credentials)
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```
Demo-mode behaviour:
- Chat uses the deterministic mock provider (`AI_PROVIDER=mock`).
- Contact form validates and returns success, but **nothing is saved** unless `FIREBASE_ADMIN_SERVICE_ACCOUNT` is set
  (in a production build without it, the API returns an error instead — it fails closed).
- Game works for guests; personal best is kept in the browser. Scores are only stored for signed-in users when Firebase Admin is configured.
- `/admin` shows a "not configured" notice if reached with a session cookie but no Admin credentials.

## Verify
```bash
npm run typecheck
npm run lint
npm run build
```
Note: `next/font/google` downloads Inter and Space Grotesk at build time, so `npm run build` needs internet access to fonts.googleapis.com.

## Enabling real services
See `docs/FIREBASE_SETUP.md`, `docs/ADMIN_SETUP.md`, `docs/CLOUDFLARE_SETUP.md`, `docs/DEPLOYMENT.md`, `SECURITY.md`, `COST-MANAGEMENT.md`.

AI provider examples:
```
AI_PROVIDER=openai-compatible
AI_API_KEY=...
AI_BASE_URL=https://api.groq.com/openai/v1
AI_MODEL=<model id>
```
or `AI_PROVIDER=anthropic` with `AI_API_KEY` and `AI_MODEL`.

## Scripts
| Script | Purpose |
|---|---|
| `npm run dev` | Local dev |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (`next lint`) |
| `node scripts/grant-admin.mjs <UID>` | Grant the `admin` custom claim |
