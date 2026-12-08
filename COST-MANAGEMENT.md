# CYSECX — Cost & Usage Management

Free-tier limits change; verify current values on each provider's pricing page before relying on them.

| Service | Plan | Notes |
|---|---|---|
| Vercel | Hobby | **Non-commercial use only.** Use Vercel Pro, Cloudflare Pages/Workers, Render or Railway for production. |
| Cloudflare | Free | CDN/DNS/Turnstile free; free WAF/rate-limiting rule counts are limited (Pro for full managed rules). |
| Firebase Auth | Spark | Free MAU limit applies for email/password. |
| Firestore | Spark | Daily read/write quotas; enable budget alerts. |
| Firebase Storage | Spark | Only needed if uploads are enabled (not built). |
| AI provider | Free tier | Rate-capped; app ships with a mock provider. |

## Action items
- [ ] Enable Firebase budget alerts
- [ ] Cloudflare rate-limit rule on `/api/*`
- [ ] Turnstile on the contact form (widget not wired yet — see docs/CLOUDFLARE_SETUP.md)
- [ ] Log AI token usage per session (not implemented)
