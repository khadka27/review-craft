# ReviewCraft 7 / 28 / 90-Day SEO & Distribution Plan

## Privacy-Safe Measurement Events
Events tracked in [src/utils/analytics.ts](file:///home/khadka27/Desktop/review-craft/src/utils/analytics.ts) strictly respect cookie consent and omit user-entered text, personal data, and custom free-form strings:
- `editor_start`: fired when an editor route mounts or interactive editing begins (`platform`, `template_type`, `locale`).
- `sample_loaded`: fired on sample preset / test-matrix switch (`platform`, `sample_id`, `locale`).
- `language_change`: fired when switching locale via `LanguageSwitcher` (`from_locale`, `to_locale`, `content_id`).
- `export_download`: fired on mockup image export (`platform`, `export_format`, `screen_mode`, `has_exif`, `locale`).

## Google Core Update Comparison Protocol (Dec 2026 & Jan 2027)
- **December 2026 Core Update Window**: In Google Search Console, compare **Nov 25 – Dec 1, 2026** (pre-update baseline) against **Dec 19 – Dec 25, 2026** (post-December 2–18 Core Update and Dec 8–9 Spam Update), controlling for Thanksgiving and Christmas holiday seasonality across clicks, impressions, CTR, average position, and country split.
- **January 2027 Core Update Preparation** (announced Dec 16, 2026): Prioritize complex long-tail query clarity, interactive live previews, multilingual quality (`/de`, `/fr`, `/es`, `/it`), E-E-A-T editorial transparency (`/editorial-policy`), and **meaningful content freshness only** (never auto-bump unchanged guide/post dates).

## Review Schedule

### Day 7 — Technical Verification & Crawl Hygiene
1. Verify Google Search Console & Bing Webmaster Tools sitemaps show 0 fetch/parse errors and exclude `/login`, `/render-card`, `/home`, and `/platforms/reviews`.
2. Inspect coverage for `/`, `/review-card-generator`, `/google-review-mockup`, `/testimonial-card-generator`, and `/de`, `/fr`, `/es`, `/it` home pages to confirm Google/Bing recognize canonical and `hreflang` clusters.
3. Run `pnpm seo:check` in CI before deploys to ensure zero broken internal links or duplicate metadata.

### Day 28 — Impressions, CTR & Market Mix Check
1. Review GSC country breakdown (USA, UK, Germany, France, Spain, Italy, Canada, Australia) separately from existing India payment sandbox demand.
2. Compare CTR and average position across the 6 English intent routes (`/review-card-generator`, `/google-review-mockup`, `/testimonial-card-generator`, `/star-rating-component-generator`, `/review-ui-testing`, `/review-design-system`) and the 3 new testing guides.
3. Identify any localized route (`/de`, `/fr`, `/es`, `/it`) with impressions but low CTR and refine meta titles/descriptions using native search phrasing.
4. Check Core Web Vitals (LCP / INP / CLS) on `/` and `/review-design-system` for mobile (`390px`) and desktop.

### Day 90 — Content Consolidation & Next-Market Decision
1. Evaluate engagement metrics (`editor_start` to `export_download` completion rate) by `locale` and `sample_id`.
2. Decide whether German, French, Spanish, and Italian warrant expanding localization to `/guides/how-to-test-a-review-card-on-mobile` or whether Dutch (`nl`) and Polish (`pl`) backlog hubs should be translated next.
3. Merge or canonicalize any overlapping intent templates if Search Console shows impressions splitting across two near-identical URLs.

## Honest Distribution Channels (Zero Spam, Real Utility)
1. **UI Design Systems & Component Kits (Figma / Storybook Docs)**: Reference [the Review Card Design System & Responsive Test Matrix](/review-design-system) as an online stress-test companion alongside typography and token specs.
2. **Frontend & Visual Regression QA Communities**: Share [the Mobile Viewport Review Card QA Guide](/guides/how-to-test-a-review-card-on-mobile) and [the Deterministic UI Copy Bank](/guides/sample-review-text-for-ui-testing) with engineers writing Playwright/Storybook overflow checks at `320px` and `390px`.
3. **Ethical Social Proof & Accessibility Standards**: Share [the SaaS Testimonial Layout Guide](/guides/how-to-design-a-saas-testimonial-section) in design engineering and accessibility (`WCAG` star-rating `aria-label`) discussions, emphasizing transparent prototyping vs. deceptive fabrication.
