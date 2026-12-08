# Known Limitations (not implemented / not verified)

## Not built
- Admin sub-pages and CRUD APIs (leads, pricing, game questions, chatbot KB, settings). `/admin` lists them as "Not implemented yet".
- Turnstile widget in the contact form (required before production — see docs/CLOUDFLARE_SETUP.md §6).
- Creation of `users/{uid}` documents (rules exist, no code writes them).
- Logout/auth state in the site header (logout only exists as a link on `/login`).
- Firebase App Check client initialisation; Storage upload UI; email notifications for new leads.
- Chat persistence to Firestore (chat history is browser localStorage only).
- Data-retention job for contact submissions.
- `firebase.json`; `security.txt` page; automated tests (Vitest/Playwright).

## Behaviour to be aware of
- In development, `/api/contact` returns success without saving anything when Firebase Admin is not configured (the UI still says "Message received").
- Rate limiting is in-memory per instance.
- Mock AI replies are only used when `AI_PROVIDER=mock` (or unset); the widget does not label them.
- Privacy/Terms are placeholders pending legal review.

## Security
- No third-party penetration test. Pinned `next@14.2.5` has a published advisory — upgrade before production.
