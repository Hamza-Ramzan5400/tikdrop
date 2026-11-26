# TikDrop — TikTok Video Downloader (Without Watermark)

A free, no-sign-up TikTok downloader built with Next.js: paste a TikTok link and download the video in HD MP4 without a watermark, as standard MP4, as MP3 audio, or save slideshow photos. Built for SEO, with AdSense-ready pages (ad slots are placeholders until approval — no ad code is included yet).

Design note: TikDrop deliberately does **not** copy competitor layouts (e.g. ssstik.io). It uses its own identity — warm cream background, deep emerald + lime + coral, and a split hero with the tool card on the right.

## Setup

```bash
npm install
cp .env.example .env.local   # no secrets are required for the free provider
npm run dev                  # http://localhost:3000
```

Scripts: `npm run dev` · `npm run build` · `npm start` · `npm test` (Vitest unit tests)

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | for production | Canonical URL / sitemap base, e.g. `https://your-domain.com` |
| `TIKWM_API_URL` | no | Override the TikWM endpoint (defaults to `https://www.tikwm.com/api/`) |

Never commit `.env*` files (covered by `.gitignore`, except `.env.example`).

## Deploy to Vercel

1. Push this repo to GitHub and import it in Vercel (framework auto-detected as Next.js).
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
3. Deploy. No database or extra services are needed.
4. Before launch: replace the placeholder contact email in `app/contact/page.tsx`, and submit the site to Google Search Console.

## How it works / folder structure

```
app/                  Next.js App Router pages + API routes
  page.tsx            Home: split hero + tool, Use Cases, Format Lab, device guide, FAQ (+ JSON-LD)
  api/resolve/        POST {url} → validated, rate-limited, cached resolve via the provider
  api/proxy/          GET ?url=&name=&ext= → streams an allowlisted CDN file as a download
  privacy-policy/ terms/ dmca/ contact/   Legal pages (AdSense readiness)
  sitemap.ts robots.ts
components/           Reusable UI: Header, Footer, DownloaderTool, ResultCard, Faq, DeviceGuide, AdSlot, LegalPage
lib/
  validate.ts         Strict TikTok URL validation (tiktok.com, vm./vt. short links)
  cache.ts            10-minute in-memory cache (signed URLs expire)
  rate-limit.ts       Per-IP fixed-window rate limiter
  proxy-allowlist.ts  SSRF guard: only *.tiktokcdn.com / *.tiktokcdn-us.com / *.tikwm.com / *.ibyteimg.com over https
  providers/          MediaProvider interface + TikWM implementation (mapTikwmResponse is pure + tested)
tests/                Vitest tests + TikWM fixtures (success, photo, and failure cases)
```

## Swapping the download provider

Downloads go through the `MediaProvider` interface in `lib/providers/types.ts`. To use a paid API later, add a new file in `lib/providers/` implementing `resolve()` and point `lib/providers/index.ts` at it — no UI or API-route changes needed.

## Security notes

- **No accounts, no database, no passwords** — by design. That makes SQL injection and password storage not applicable; the attack surface is inputs, and all inputs are validated server-side.
- All TikTok URLs are validated against a host allowlist before any fetch.
- The download proxy only fetches https URLs on TikTok CDN / TikWM hosts, rejects credentials-in-URL, and rate-limits per IP (SSRF protection).
- User-facing errors are generic and friendly; detailed errors are logged server-side only.
- Security headers (nosniff, frame, referrer) are set in `next.config.mjs`.

## Known risks / limitations

- **Free TikWM API:** ~1 request/second, no SLA — it can be slow, rate-limit, or go down. TikDrop caches results (10 min), retries with backoff, and shows a clear "service busy" message. For serious traffic, swap in a paid provider (see above).
- **Signed URL expiry:** TikTok CDN links expire; if a download fails as expired, the user re-runs the tool. The proxy surfaces this with a clear message.
- **Scale:** the in-memory cache and rate limiter are per-instance. At 10k+ users on multiple serverless instances they still protect each instance, but a shared store (e.g. Redis / Upstash) would make limits global — noted as the next step, not silently assumed.
- **Legal / ToS:** downloading tools sit in a grey area of TikTok's Terms of Service; content belongs to creators. The site includes Terms, DMCA and responsible-use notices, but get legal advice before commercial launch.
- **AdSense:** slots are placeholders only. Downloader tools must comply with Google's policies at application time; approval is not guaranteed.
