# Anrotex website

Anrotex’s React and Vite website for cloud infrastructure, DevOps, Kubernetes,
CI/CD, and AWS cost optimization services.

## Local development

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Validation

```bash
npm run build
npm run check:seo
npx tsc -b --pretty false
npm test -- --exclude 'src/**/._*'
```

See [the SEO baseline and first-batch rollout notes](docs/seo-baseline-2026-10-06.md)
for the initial search comparison, implemented changes, and production checks.

## Lead-form configuration

Copy `.env.example` to `.env` locally and configure the same values in the
production hosting environment. Never commit `.env` or real credentials.

The production form uses:

- Google Workspace SMTP for delivery.
- `sales@anrotex.com` as both the authenticated sender and enquiry recipient.
- Origin validation and strict server-side field validation.
- A honeypot and a secondary per-instance rate limit for automated abuse.
- Cloudflare Turnstile with both `VITE_TURNSTILE_SITE_KEY` and
  `TURNSTILE_SECRET_KEY` configured before deployment.

The server validates every Turnstile token, its `lead_form` action, and the
approved hostname before delivering an enquiry. Missing configuration never
allows an enquiry through. Production builds reject missing keys and Cloudflare's
public testing keys. Keep the secret server-side; only the site key may have a
`VITE_` prefix. Configure the widget for `anrotex.com` and `www.anrotex.com`.

Vercel Firewall rate-limits `POST` requests to `/api/send` by IP: five requests
per ten-minute fixed window, with the Too Many Requests (429) action. This rule
was published and verified on 3 December 2026. Preserve it when changing hosting
settings; it is not installed by the application build. Vercel's counters are
shared across function instances
within each region; they are not one global counter. The existing in-memory
counter is an additional guard, not a substitute for the hosting rule.

An earlier `.env` remains in Git history. On 3 December 2026, one authorised
TLS authentication check of that historical Zoho credential returned SMTP 535
(rejected); no email was sent. This confirms that it did not authenticate in
that check, not the date or mechanism of revocation. The live form uses Google
Workspace. Never reuse the historical credential or commit replacement secrets.
