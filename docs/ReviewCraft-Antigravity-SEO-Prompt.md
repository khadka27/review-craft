# ReviewCraft SEO implementation for the United States and Europe

Work directly in the existing ReviewCraft repository as a senior Next.js engineer, technical SEO specialist, content designer and localization engineer. Inspect the project, implement the changes, run the production build and tests, fix regressions, then show evidence. Continue past the audit and planning stage. Preserve unrelated work. Follow repository instructions and use the existing package manager, design system, routing conventions and content source. Avoid framework upgrades and unrelated redesigns.

## Outcome

Help designers, developers, educators and QA teams find the right ReviewCraft tool through Google, Bing and other web search engines, then complete a useful task. Measure qualified organic visits, editor starts and successful exports. Never promise a position, rich result or indexing date.

ReviewCraft is an independent browser-based design tool for fictional review cards, testimonial layouts, social proof prototypes and testing. Keep the distinction between simulated examples and genuine feedback obvious in every language. Retain appropriate usage notices. Never present a simulated review as a real endorsement, claim platform affiliation, invent usage statistics or turn preview ratings into search result stars.

Prioritize US and UK English, then Germany, France, Spain and Italy. Include the Netherlands and Poland in reporting and evaluate Dutch and Polish using demand. Maintain existing markets and translations. Start with https://www.fakereviewgenerator.com as a candidate production origin. Verify it against repository settings, redirects, existing canonical tags, production evidence and accessible Search Console data. Preserve the established preferred host. If signals conflict, implement a configurable origin and document the conflict before changing public redirects.

Work locally through a reviewable patch. Leave production deployment, DNS changes, account verification, external submissions, outreach and destructive migrations pending unless separately authorized. Use mock requests in tests. Never print secrets. If access to a service is unavailable, finish independent work and list the exact missing step.

## 1. Capture the baseline and find conflicts

- Inspect git status, package.json, framework version, App or Pages Router, layout hierarchy, middleware or proxy, deployment settings, CMS, template registry, translations, cache invalidation, existing tests, analytics and consent controls. Reuse existing infrastructure. Detect overlapping SEO libraries, static metadata files, generated routes and CDN rules.
- Inventory public static and dynamic URLs from the actual registry, published content, sitemap and crawlable internal links. Include tools, categories, articles, guides, design resources, informational pages, chat, social, payment and other existing families. Account for locale routes, query parameters, draft previews, generated outputs, image URLs and legacy slugs. Do not guess that a route exists based only on this prompt.
- Read robots.txt and all sitemap files. Record the actual response status and content type. Compare anonymous server HTML, rendered DOM and final response headers. Check representative mobile and desktop pages, a missing slug, HTTP/HTTPS, www/apex, tracking URLs, slash variants, locale switches and shared presets. Use a bounded, low-rate crawl of public pages if available. Do the full crawl against a local production build. Label unreachable production checks as unknown.
- Generate docs/seo/routes.csv with URL, page family, language, target intent, HTTP status, robots directives, canonical, alternate group, title, H1, indexability, sitemap inclusion, internal inlinks, proposed action and rationale. Redact sensitive parameters. Identify broken links, orphan URLs, empty shells, soft 404s, repeated default previews, competing pages and contradictory directives.
- If available, compare the last 28 complete days with the prior 28 and review a longer period for seasonal or low-volume pages. Group Search Console and Bing Webmaster Tools data by country, query, page and device where supported. Separate branded and nonbranded queries. Document missing data. Treat all keywords below as hypotheses. Never invent search volume, ranking difficulty, traffic, backlinks or current positions.
- Record findings in docs/seo/audit.md with severity, evidence, proposed fix and test. Fix blocking crawl, indexing and rendering issues first. Preserve pages with relevant traffic or links while investigating overlaps.

## 2. Give each search intent a clear destination

Use these publicly observed routes as starting points. Verify current paths, functionality and aliases in the repository. Improve established URLs in place. Use the best existing equivalent for a missing path. Do not create a competing route to match this table.

| Candidate path | Primary query or task | What the visitor should get |
| --- | --- | --- |
| / | review mockup generator | A working example, a short explanation and a choice of tools |
| /platforms/reviews | review UI templates | A browsable template directory with previews and meaningful differences |
| /review-card-generator | review card generator | A neutral component editor for testing names, ratings and text lengths |
| /google-review-mockup | Google review mockup generator | A clearly fictional Maps-style card with a local business design example |
| /testimonial-card-generator | testimonial card generator | A quote, role and attribution layout for a SaaS page without a platform badge |
| /ai-generator | sample review text generator for UI testing | Fictional test copy in varied lengths with a clear path to preview it |
| /studio | multi-device mockup editor | A workspace for comparing devices and layouts, with public instructions if indexable |
| /review-design-system | review component design guide | A practical playground explaining spacing, wrapping, ratings and accessibility |
| /chat | chat UI mockup generator | A separate chat design workflow linked to its own templates |
| /platforms/social-media | social media mockup templates | A separate visual directory for post and feed layouts |

Inspect existing Google, Amazon, Trustpilot, Yelp, G2, App Store and other template routes. Compare dedicated generators with /platform/* pages and regional variants. A shared editor is fine. Check whether the user goal, starting state, example, instructions and output are genuinely distinct. If two URLs meet the same need, choose a destination using search data, links, history and UX. Propose explicit old-to-new mappings. Use permanent redirects for true retired equivalents and canonicals for duplicates that must remain usable. Preserve functional query parameters and shared links. Avoid broad wildcard redirects, automatic mass removals and redirecting missing tools to the homepage.

Create docs/seo/keywords.csv with market, language, intent, query cluster, preferred URL, competing URLs, available evidence, title, next action and success metric. If research access exists, inspect representative localized results or authorized tools for actual search intent. Distinguish mockup creation from reputation management, collecting customer reviews and publishing reviews. Avoid targeting unrelated intent just because a keyword is popular.

## 3. Implement page content and internal links

Write and integrate finished, page-specific copy. Use this English starting copy where accurate. Apply the site title suffix once.

| Page | Search title | H1 |
| --- | --- | --- |
| Home | Review Mockup Generator for UI Design \| ReviewCraft | Create review mockups for your next design |
| Review cards | Review Card Generator for Web and Mobile \| ReviewCraft | Design a review card for web or mobile |
| Google-style card | Google Review Mockup Generator \| ReviewCraft | Preview a Google-style review card |
| Testimonials | Testimonial Card Generator for Landing Pages \| ReviewCraft | Design a testimonial card for a landing page |
| AI tool | Sample Review Text Generator for UI Testing \| ReviewCraft | Generate fictional reviews for UI tests |

Suggested homepage description and opening copy

> Build fictional review cards and testimonial layouts for prototypes, client presentations and UI tests. Choose a template and preview your design in ReviewCraft.

Use “Create a review card” and “Browse templates” as clear links to the correct destinations. Make the primary action easy to reach on a phone. Keep the working tool and preview high on the page. Put deeper guidance below the editor. Preserve the site's colors, typography, responsive layout, dark mode, keyboard support and exports.

For the generic review, Google-style and testimonial tools, replace repeated example text and identical initial states with distinct, deterministic fictional examples. Ensure the actual selected template, preview, accessible labels and export match the page promise. Never overwrite a saved draft, deep link or user-selected preset. For example, test a long product comment on the generic card, a short fictional café visit on the Maps-style card and a two-line quotation with role attribution on the testimonial page. Clearly label each as a sample.

Build shared, accessible content components backed by unique per-page data. Include a concise introduction, an actual example, three useful steps matching real controls, a specific design or QA tip, and relevant related links. Only include FAQs that answer real questions. Verify every claim about pricing, login, privacy, file formats, supported templates and features. Avoid word-count padding, hidden paragraphs, mass-generated variations, keyword lists and the same block on every page.

Implement or improve three practical resources in the existing guide system after checking for equivalents.

1. **How to test a review card on mobile** — show the same fictional text at 320, 390 and 768 px, demonstrate wrapping and provide a visual QA checklist. Link to the review card editor.
2. **How to design a testimonial section for a SaaS landing page** — compare a short quote with a longer one, show attribution and contrast, and link to the testimonial editor.
3. **Sample review text for UI testing** — provide original short, long, multilingual and edge-case test strings with explicit sample labels and controls to try them in a compatible tool. Keep the guide focused on test coverage and the AI tool focused on generation.

Render examples with real components or capture them locally from the working tool. Use fictional data only. Include evidence for factual claims. Keep accurate About, Contact, usage, privacy, terms and editorial information reachable. Use genuine authors and dates only.

Use real HTML links from home to categories, from categories to tools, from guides to relevant tools and back, and between complementary tasks. Add visible breadcrumbs on nested pages. Ensure important pages can be discovered without opening a modal, interacting with a filter or scrolling an infinite list. Preserve useful navigation and use crawlable pagination where required.

## 4. Implement international SEO without duplicate country pages

Preserve existing English URLs as the default for the US, UK and other English-speaking visitors. Keep existing meaningful regional pages. Avoid cloning English pages under /us, /uk, /eu or city paths. Introduce en-US and en-GB variants only where actual product behavior, examples or language justify separate URLs. Use en-GB for UK English.

Use the current i18n architecture. If none exists, leave default English paths intact and use /de, /fr, /es and /it prefixes for localized content. Build the localization system and complete the initial rollout in this task. Start with the homepage, review directory, generic review card tool, Google-style tool and testimonial tool in all four languages. Then extend to the remaining priority tools and guides where complete translations can be delivered. Do not generate empty or English-only locale routes. Report any remaining gaps per URL.

Use these starting phrases for native-language research and copy review. Adapt them to local usage and intent.

| Market | Search phrase to validate | Example heading |
| --- | --- | --- |
| US and UK | review card generator | Create a sample review card |
| Germany | Bewertungskarte erstellen | Eine Bewertungskarte für dein Design erstellen |
| France | créer une maquette d’avis client | Créez une maquette d’avis client |
| Spain | crear una tarjeta de reseña | Diseña una tarjeta de reseña para tu prototipo |
| Italy | creare una scheda recensione | Crea una scheda di recensione per il tuo prototipo |

Translate visible copy, navigation, titles, descriptions, examples, field labels, errors, empty states, buttons, alt text, breadcrumbs, notices and relevant structured data. Format dates and numbers with the correct locale. Test long German labels and accented text in the editor and exported image. Keep the chosen interface language separate from the sample-content language. Flag drafts needing native review and keep incomplete pages out of public routing, sitemaps and alternate lists.

Generate alternate links from a shared stable content ID and the list of published equivalents. For every cluster, emit absolute HTTPS hreflang links including self, all available reciprocal alternates and x-default pointing to the appropriate English equivalent or language selector. Set the HTML lang attribute. Each translated page must canonicalize to itself. Use valid language and optional region codes. Never use EU as a language or UK as a region code. Omit missing translations instead of pointing them at a homepage. Use a single consistent hreflang implementation, preferably HTML. If existing sitemap alternates are retained, verify exact parity.

Provide an accessible language switcher with ordinary links to equivalent pages. Avoid forced redirects by IP, bot, cookie or browser language. Keep each URL stable and ensure locale routing never intercepts assets, robots.txt, sitemaps, verification files, IndexNow keys or API calls.

## 5. Make every public URL predictable for crawlers

Use the Next.js version installed in the repository. For App Router, prefer native metadata, generateMetadata, metadataBase, alternates, robots.ts and sitemap.ts or an existing equivalent. For Pages Router, use its compatible head and rendering patterns. Keep one owner for each tag and endpoint. Avoid two sitemap generators or duplicated layout and page markup.

- Centralize site identity, preferred origin, path normalization, locale equivalents, publication state and indexability in small typed helpers. Use a trusted configured origin. Never derive public canonical URLs from arbitrary request headers or a preview host. Use the same URL builder for canonicals, sitemaps, breadcrumbs, social metadata and IndexNow.
- Render meaningful public content, H1, introduction, example, navigation and key links with SSG, ISR or SSR as appropriate. Keep interactive editor state in client components. Avoid a blank loading screen until hydration. Validate metadata with framework streaming behavior and supported crawler user agents. Serve equivalent content to users and crawlers.
- Give each indexable page one distinct descriptive title, a useful meta description, one primary H1 and one absolute canonical. Check inherited title templates, accidental sitewide homepage canonicals, robots headers and metadata overrides. Add localized Open Graph and social card data, correct URLs, icons and real preview images with dimensions and alt text. Use optimized 1200 × 630 social images where practical. Keep private input out of image URLs and metadata.
- Enforce the preferred HTTPS host and slash convention at one appropriate layer. Use single-hop 301 or 308 redirects where appropriate. Keep existing functional URLs working. Handle unknown dynamic slugs with a true 404 or appropriate 410. Test the HTTP response before any streamed success response. Preserve unique paginated URLs with their own canonical and links.
- For tracking or cosmetic query parameters, use the clean equivalent canonical. Keep filters, generated previews, temporary shares, internal search and unbounded variants out of the sitemap. Choose noindex for crawlable low-value results where appropriate. Do not blanket-canonicalize distinct documents to the homepage. Protect drafts and private material with authorization. Robots directives do not provide access control. Ensure unwanted URLs can be crawled to see noindex. Use suitable X-Robots-Tag headers for non-HTML output if required.
- Serve plain-text robots.txt at the root with the absolute sitemap location. Allow public tools, articles, images and required rendering assets. Inspect bot-specific groups for accidental blocks. Protect preview environments and ensure production cannot inherit staging noindex. Do not weaken firewalls or grant special privileges by user agent.
- Generate valid escaped XML covering only preferred public, indexable, successful URLs and published translations. Exclude redirects, errors, private routes, parameters and duplicates. Derive lastmod from significant content changes or omit it. Do not stamp every URL with each build time. Use sitemap indexes only as needed, respecting 50,000 URLs and 50 MB uncompressed per sitemap. Invalidate cached sitemaps after publication or removal. Confirm no locale redirect or HTML fallback swallows a sitemap.

## 6. Add accurate structured data

Render safe JSON-LD from verified visible content. Use stable absolute identifiers and reference the same entities across pages. Escape unsafe script characters, including less-than signs, and never insert arbitrary editor input into script tags.

- Homepage — WebSite and the actual publisher Organization if supported by real details. Include the official name, URL, logo and verified profiles only.
- Tools — WebApplication or SoftwareApplication for real functionality where appropriate. Use verified pricing or offers only. Omit unsupported properties and distinguish valid Schema.org markup from eligibility for a Google search feature.
- Hubs — CollectionPage and an ItemList matching the actual visible links where useful.
- Nested pages — BreadcrumbList matching visible navigation.
- Real articles — Article or BlogPosting with actual headline, author, image, dates and main page URL where available.

Do not mark up fictional testimonials, sample product ratings, Local Guide examples, simulated receipts or demo data as genuine Review, AggregateRating, Product, LocalBusiness or transaction records. Never invent ratings to satisfy a validator. Avoid sitewide FAQ markup and unsupported rich-result promises. Validate representative pages through Schema.org Validator and Google's Rich Results Test when accessible. Record what was actually tested.

## 7. Connect discovery for Google, Bing and other engines

Implement optional verification support using the existing environment/configuration system. Add placeholder names to .env.example and document them. Preserve all existing verification tokens. Omit unset tags entirely. Do not expose private service keys or commit real credentials.

| Destination | Required work |
| --- | --- |
| Google Search Console | Document DNS verification for a Domain property or supported URL-prefix verification. Provide the final sitemap URL, sample page inspections, declared and selected canonical comparison, and indexing checks. Use normal crawling and sitemaps for ReviewCraft. Do not use the restricted Google Indexing API for ordinary tools or guides. |
| Bing Webmaster Tools | Support verification or verified Search Console import, submit the preferred sitemap once authorized, inspect representative URLs, review crawl errors and monitor IndexNow. |
| Yahoo and DuckDuckGo | Check Bing discovery and general crawler access. Verify current publisher guidance before suggesting additional integrations. Do not assume identical rankings or invent submission endpoints. |
| Ecosia and Qwant | Check current first-party crawler and publisher guidance, language signals, accessible HTML and discovery through supported providers. Avoid unverified API calls. |
| Yandex and additional relevant engines | Document official webmaster verification and sitemap steps where useful. Reuse compatible IndexNow notifications. Keep regional integrations optional based on audience evidence. |

Implement a small server-side or post-deploy IndexNow workflow if an equivalent integration does not already exist. Inspect CDN and CMS integrations to avoid duplicate notifications.

1. Use a stable, valid site verification key, for example a random 32-character hexadecimal string. Serve the exact key as plain text at the canonical host root /{key}.txt with HTTP 200. The key file is intentionally public. Keep deployment and API management credentials private.
2. Build the change set from actual publish, substantial update, move and removal events, or a persisted diff of previously published canonical URLs and meaningful content hashes. On first run, create a baseline and show a dry run. Do not resubmit everything on every build, request or unchanged deploy.
3. Only after a successful production publish, validate ownership and deduplicate same-host URLs. Include previously public URLs when genuinely removed or redirected, plus new destinations where applicable. Confirm actual removal before notifying. Reject off-domain input, fragments, user data, previews, nonpublic routes and unexpected parameters. Never expose a public arbitrary-URL submission route.
4. POST JSON to https://api.indexnow.org/indexnow with host, key, keyLocation and urlList. Use one participating endpoint, at most 10,000 URLs per batch and smaller batches when practical. Use bounded timeouts, redacted logs and idempotent retries. Treat 200 as received and 202 as pending validation. Investigate 400, 403 and 422 errors. Back off on 429 and transient failures. Track failed batches without blocking the public site. Never label a receipt as proof of indexing.
5. Supply a dry-run command, mocked tests and a production enable flag defaulting to off. Document the actual release hook for this project's deployment method. Skip outbound requests in local builds, tests and preview deployments.

## 8. Improve performance without breaking the tool

Measure the homepage, directory, primary generators, a guide and one translated page in a production build before and after changes. Profile real bottlenecks first.

- Keep public text and previews fast. Split heavy image export, ZIP, PDF, canvas, editor and syntax highlighting dependencies where present. Load optional functionality when needed. Avoid bundling every template and locale on every route. Keep essential controls responsive and show feedback while exports load.
- Reserve space for preview frames, fonts, ads and images. Optimize the actual LCP element, avoid lazy loading the hero if it is the LCP image, size responsive assets correctly and minimize unnecessary third-party scripts. Avoid excessive rerenders while typing. Respect reduced motion.
- Preserve deterministic server/client rendering. Verify hydration, font readiness, canvas export, accurate text wrapping, consent behavior and light/dark mode. Keep user-specific state out of shared caches.
- Aim for field performance at the 75th percentile, segmented by mobile and desktop, of LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Record comparable lab runs separately. Report field data as unavailable if absent. Do not treat a Lighthouse score as proof of real-user performance or rankings.

## 9. Measure what matters and build useful references

Reuse existing privacy and consent controls. Avoid a second analytics SDK. If analytics is unavailable, implement a typed, disabled-by-default adapter and a measurement plan. Track tool selection, editor start, sample loaded, successful export and language change using safe, low-cardinality fields such as tool ID and locale. Fire success only after the real action succeeds. Never send review text, names, uploads, prompt data, share tokens or raw query strings. Use aggregate country reporting where available.

Build a useful reference that other designers can cite. Extend the existing design-system page with a responsive review-card test matrix using real components, fictional content, long names, missing avatars, long translations and narrow widths. Give the resource a stable public URL and link it from relevant tools. Document three relevant distribution opportunities based on actual audiences. Do not send outreach, buy links, automate comments or create fake endorsements.

Create docs/seo/monitoring.md with a baseline and a 7, 28 and 90 day review schedule.

- Day 7 — check sitemap reads, crawl errors, excluded URLs, selected canonicals, localized discovery and failed notifications.
- Day 28 — compare equivalent periods by country, device, query cluster and landing page. Track impressions, clicks, CTR, position trends, organic editor starts and successful exports where measurable. Inspect high-impression low-CTR results, mismatched intent and competing URLs before changing titles.
- Day 90 — evaluate whether localized pages attract qualified users, which tasks lead to exports, which guides attract citations and where Dutch or Polish versions would help. Explain limitations of attribution and low sample sizes.

## 10. Acceptance tests and handoff

Add runnable SEO checks to the project's existing testing workflow. Use its installed test runner or a small compatible script. Provide a single documented command such as pnpm seo:check adapted to the actual package manager. Keep checks deterministic and independent of external accounts.

| Test | Passing condition |
| --- | --- |
| Public route crawl | The local production build serves expected public pages, real headings and links. Unknown slugs return the correct status. No unexpected internal 4xx, 5xx or loops. |
| Metadata | Exactly one effective title and canonical per indexable URL. No accidental repeated title suffix, wrong host, staging URL, private data or noindex. Duplicate descriptions and titles are reported with affected URLs. |
| Sitemap and robots | Valid XML, allowed canonical URLs, correct headers, no forbidden routes, truthful dates, no orphaned priority tools. Verify each listed URL against the local build while checking production-origin metadata. |
| Languages | Correct HTML lang, self-canonical, reciprocal alternates, x-default, working equivalent links and no unpublished translations. Test one incomplete translation fixture. |
| Structured data | All JSON-LD parses, IDs resolve consistently, no sample ratings or user text are marked up, and malicious sample text cannot break a script element. |
| IndexNow | A changed page is queued once, an unchanged build queues nothing, removals and moves work, invalid hosts fail, retries are bounded, verification file is correct, preview runs make zero submissions. |
| Product | Fresh navigation loads the relevant example. Drafts and shared presets survive. Language switching, preview, typing, theme changes and real exports work on representative pages. Check 320, 390, 768 and 1440 px widths. |
| Measurement | Events respect consent, contain no sensitive material and record export success once. |

Run lint, type checking, unit tests, production build, production server smoke tests, SEO crawl and relevant browser tests. Fix errors introduced by this work and rerun affected checks. Distinguish pre-existing failures from regressions. If a check is blocked, record the exact blocker, what was verified instead and the command to rerun it. Never report an unexecuted check as passed.

Return a concise completion report with the following items.

1. Prioritized findings, concrete changes and changed file paths.
2. Counts of audited, indexable, redirected, excluded and translated pages by locale. Include a before-and-after example for the homepage and each of the three main generators.
3. Exact commands and actual results, meaningful performance comparisons and unresolved risks.
4. A launch checklist in docs/seo/launch.md with environment variable names, verification method, exact final sitemap and robots URLs, release order, cache refresh, representative URLs to inspect, IndexNow dry run and rollback steps. Separate completed code from owner-only or production actions.
5. Links to the generated audit, route inventory, keyword map, monitoring plan and launch checklist. Summarize any localization review still needed. Stop short of claiming that a page ranks or is indexed without evidence.

## Primary references to consult during implementation

Check current official guidance and the installed framework version before making version-sensitive changes.

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) and [multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Google canonicals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and [structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) and [IndexNow protocol](https://www.indexnow.org/documentation)
- [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) and [sitemap generation](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Core Web Vitals](https://web.dev/articles/vitals), [Schema.org Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results)

Begin now by inspecting the repository. Keep going through implementation and verification. Deliver tested changes and the handoff report in this work session.
