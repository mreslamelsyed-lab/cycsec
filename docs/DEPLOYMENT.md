# Deployment

## Hosting choice
Vercel Hobby is personal/non-commercial only. For a commercial site use Vercel Pro, Cloudflare Pages + Workers, Render or Railway.

## Build requirements
- Node 20+; `npm run build` must reach fonts.googleapis.com (next/font/google).
- Note: `next@14.2.5` is pinned. `npm install` reports a security advisory for this version; plan an upgrade to a patched Next.js 14.x before production.

## Steps (Vercel)
1. Import the repo, framework preset Next.js.
2. Set the environment variables below.
3. Deploy, then deploy Firebase rules (`docs/FIREBASE_SETUP.md`).

## Production env vars
- `NEXT_PUBLIC_FIREBASE_*` (6 values), `FIREBASE_ADMIN_SERVICE_ACCOUNT`
- `AI_PROVIDER` (`anthropic` | `openai-compatible` | `mock`), `AI_API_KEY`, `AI_MODEL`, `AI_BASE_URL` (openai-compatible only)
- `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (and wire the widget — see CLOUDFLARE_SETUP §6)
- `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_COMPANY_*`

## Post-deploy checks
- `curl -i https://yourdomain/api/chat` → 405
- Register, grant admin (`docs/ADMIN_SETUP.md`), confirm `/admin` redirects when signed out
- Submit the contact form; confirm a `contactSubmissions` document appears
- Play the game signed in; confirm a `gameSessions` document appears
