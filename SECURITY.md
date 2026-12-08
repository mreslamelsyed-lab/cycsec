# CYSECX — Security Architecture

> Status: MVP. No independent penetration test has been performed. Do not describe this as "security audited".

## Authentication & authorization
- **Firebase Auth** (email/password + Google) on the client; the ID token is exchanged at `POST /api/auth/session` for an
  httpOnly `__session` cookie (Firebase session cookie, 5 days, `secure` in production, `sameSite=lax`).
- **Admin = Firebase custom claim `admin: true`**, set with the Admin SDK (`scripts/grant-admin.mjs`). The same claim is used by
  `firebase/firestore.rules` (`request.auth.token.admin`) and by `src/lib/auth-server.ts`.
- `src/middleware.ts` only checks that a session cookie *exists* (UX redirect). Real authorization happens server-side in
  `getSessionUser()` / `requireAdmin()` using `verifySessionCookie(cookie, true)` (revocation checked).
- Claim changes reach the user's token on refresh (up to 1 hour); use `revokeRefreshTokens(uid)` to force it.

## Data protection
- Firestore rules are default-deny. Contact submissions, game sessions, achievements, chat records are **server-written only**.
- Users cannot change their own `role`, `uid` or `email`.
- Game scores are computed on the server from submitted answers; client scores are never trusted.
- No passwords, tokens or card data are stored by this app.
- A data-retention job is **not implemented**; define a retention period in the privacy policy before launch.

## API security
- POST endpoints validate with Zod, cap sizes, and return generic errors (no stack traces).
- Contact: service allow-list, in-memory rate limit (secondary), Turnstile verification that **fails closed in production**.
- Chat: strict user/assistant alternation enforced server-side; provider misconfiguration returns an "unavailable" message.
- In-memory rate limiting is per-instance; use a Cloudflare rate-limit rule as the primary control.

## Secrets
Server-only: `FIREBASE_ADMIN_SERVICE_ACCOUNT`, `AI_API_KEY`, `TURNSTILE_SECRET_KEY`. Only `NEXT_PUBLIC_*` values reach the browser.

## Headers
See `next.config.mjs`: HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, CSP.
The CSP restricts origins (`default-src 'self'`, limited `connect-src`/`frame-src`, `object-src 'none'`) but currently allows
`'unsafe-inline'` scripts/styles, which Next.js needs without a nonce setup. `'unsafe-eval'` is added **only in development**.

## CyX safety
System prompt and knowledge base are server-side. User messages are capped at 2,000 characters; no tool execution; 20 requests / 10 min / IP (per instance).

## Reporting vulnerabilities
Replace `security@cysecx.example` with a real address and publish a `security.txt` (not included yet).
