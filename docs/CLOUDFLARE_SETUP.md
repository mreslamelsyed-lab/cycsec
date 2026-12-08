# Cloudflare Setup (Free plan)

Free-plan limits change — verify on Cloudflare's pricing page.

## 1. DNS
Add the domain, switch nameservers, point records at your host, enable DNSSEC, proxy (orange cloud) public records.

## 2. SSL/TLS
Full (strict), Always Use HTTPS, minimum TLS 1.2.

## 3. Caching
Bypass cache for `/api/*` and `/admin/*`.

## 4. WAF & rate limiting
Enable the free managed ruleset. Add a rate-limit rule, e.g. `http.request.uri.path starts_with "/api/"`, per IP,
30 requests / minute, block for 10 minutes. The in-app limiter is per-instance and only a secondary control.

## 5. Bot Fight Mode
Enable, then test the contact form, chat, game, login and Google sign-in for false positives.

## 6. Turnstile (REQUIRED to finish for production)
1. Cloudflare → Turnstile → add site → copy Site Key to `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and Secret Key to `TURNSTILE_SECRET_KEY`.
2. **The widget is not wired into the contact form.** The API requires a token whenever `TURNSTILE_SECRET_KEY` is set, and in
   production it rejects all submissions if the secret is *missing*. So you must add the widget, e.g.:
   ```tsx
   // layout.tsx
   import Script from 'next/script';
   <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
   // contact-form.tsx, above the submit button
   <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
   ```
   The widget adds a hidden `cf-turnstile-response` form field; the contact form must send it to the API as `turnstileToken`
   (the API reads `turnstileToken` from the JSON body or the `x-turnstile-token` header).

## 7. Not on the free plan
Full managed rules, advanced rate limiting, full Bot Management.
