# ReviewCraft SEO Owner Launch & Verification Checklist

Perform these manual steps **after deploying to production** on `https://www.fakereviewgenerator.com`.

## 1. Environment Variables (Production Server / Hosting)
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://www.fakereviewgenerator.com`
- [ ] Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` from Google Search Console HTML-tag verification (only the `content` token).
- [ ] Set `NEXT_PUBLIC_BING_SITE_VERIFICATION` from Bing Webmaster Tools HTML meta verification.
- [ ] Optional: Set `NEXT_PUBLIC_YANDEX_VERIFICATION` if submitting to Yandex Webmaster.
- [ ] Keep `INDEXNOW_ENABLED=false` in local, CI, and preview environments.
- [ ] In production only, set:
  - `INDEXNOW_KEY=38aa8c7cc8ef47458e867463400dcc6e` (matches `public/38aa8c7cc8ef47458e867463400dcc6e.txt`)
  - `INDEXNOW_SECRET_TOKEN=<strong-random-32+-char-secret>`
  - `INDEXNOW_ENABLED=true`

## 2. Verify Live Production Endpoints Before Indexing Pings
- [ ] `https://www.fakereviewgenerator.com/robots.txt` returns `200 OK` and lists `Sitemap: https://www.fakereviewgenerator.com/sitemap.xml` plus `Disallow: /login`, `/render-card`, `/api/`, `/admin/`.
- [ ] `https://www.fakereviewgenerator.com/sitemap.xml` returns `200 OK` with no duplicates and includes `/`, `/review-card-generator`, `/review-design-system`, and `/de`, `/fr`, `/es`, `/it` routes.
- [ ] `https://www.fakereviewgenerator.com/38aa8c7cc8ef47458e867463400dcc6e.txt` returns `200 OK` with exact key body.
- [ ] `https://www.fakereviewgenerator.com/home` returns HTTP `301`/`308` -> `/`.
- [ ] `https://www.fakereviewgenerator.com/platforms/business-reviews` returns HTTP `301`/`308` -> `/platforms/reviews`.
- [ ] `https://www.fakereviewgenerator.com/login` and `/render-card` return `<meta name="robots" content="noindex, nofollow" />`.

## 3. Search Engine Console Registrations
- [ ] **Google Search Console**: Add domain or URL-prefix property (`https://www.fakereviewgenerator.com`), confirm verification token, and submit `https://www.fakereviewgenerator.com/sitemap.xml`.
- [ ] **Bing Webmaster Tools**: Verify site (directly or via GSC import), confirm `sitemap.xml`, and verify IndexNow API key visibility. (Feeds Bing, Yahoo, DuckDuckGo, and Ecosia discovery.)
- [ ] **Yandex Webmaster** (optional secondary): Verify site and submit `sitemap.xml`.

## 4. IndexNow Rollout (Post-Deploy Only)
1. First run a local/production dry-run check (sends **0** network calls):
   ```bash
   pnpm submit:indexnow
   ```
2. Once production deployment is live and verified, run a live submission:
   ```bash
   INDEXNOW_ENABLED=true node scripts/submit-indexnow.mjs --submit
   ```
   Or trigger the authenticated API endpoint from CI:
   ```bash
   curl -X POST https://www.fakereviewgenerator.com/api/indexnow \
     -H "Authorization: Bearer $INDEXNOW_SECRET_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"all": true}'
   ```
