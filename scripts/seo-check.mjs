#!/usr/bin/env node

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const BASE_URL = (process.env.SEO_BASE_URL || "http://127.0.0.1:3005").replace(/\/+$/, "");
const EXPECTED_ORIGIN = "https://www.fakereviewgenerator.com";

function loadTsModuleSet() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "rc-seo-unit-"));
  const targets = [
    ["src/lib/seo/site.ts", "lib/seo/site.cjs"],
    ["src/lib/seo/i18n-routes.ts", "lib/seo/i18n-routes.cjs"],
    ["src/lib/indexnow.ts", "lib/indexnow.cjs"],
  ];

  for (const [srcRel, outRel] of targets) {
    const raw = fs.readFileSync(path.join(projectRoot, srcRel), "utf8");
    const rewritten = raw
      .replace(/from\s+["']@\/lib\/seo\/site["']/g, 'from "./site.cjs"')
      .replace(/from\s+["']\.\/site["']/g, 'from "./site.cjs"')
      .replace(/from\s+["']@\/lib\/seo\/site["']/g, 'from "./seo/site.cjs"');

    // Use explicit path fixes per module so both indexnow -> seo/site and i18n-routes -> site resolve cleanly.
    const normalizedSrc =
      srcRel === "src/lib/indexnow.ts"
        ? raw.replace(/from\s+["']@\/lib\/seo\/site["']/g, 'from "./seo/site.cjs"')
        : raw.replace(/from\s+["'](\.|@\/lib\/seo)\/site["']/g, 'from "./site.cjs"');

    const { outputText } = ts.transpileModule(normalizedSrc, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    });

    const outPath = path.join(tmpDir, outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outputText, "utf8");
  }

  const req = createRequire(import.meta.url);
  return {
    site: req(path.join(tmpDir, "lib/seo/site.cjs")),
    i18n: req(path.join(tmpDir, "lib/seo/i18n-routes.cjs")),
    indexnow: req(path.join(tmpDir, "lib/indexnow.cjs")),
    cleanup: () => fs.rmSync(tmpDir, { recursive: true, force: true }),
  };
}

async function runUnitTests() {
  const mods = loadTsModuleSet();
  try {
    // 1. Canonical & safeJsonLd XSS protection
    assert.equal(mods.site.getSiteOrigin(), EXPECTED_ORIGIN);
    assert.equal(mods.site.buildCanonicalUrl("/"), `${EXPECTED_ORIGIN}/`);
    assert.equal(mods.site.buildCanonicalUrl("/studio/"), `${EXPECTED_ORIGIN}/studio`);

    const serialized = mods.site.safeJsonLd({
      headline: '</script><script>alert("xss")</script>',
    });
    assert.ok(!serialized.includes("</script>"), "safeJsonLd must escape </script>");
    assert.ok(serialized.includes("\\u003c/script\\u003e"), "safeJsonLd should emit \\u003c");
    assert.equal(
      JSON.parse(serialized).headline,
      '</script><script>alert("xss")</script>'
    );

    // 2. hreflang completeness + incomplete-locale suppression fixture
    const homeHreflang = mods.i18n.buildHreflangLanguages("home");
    for (const key of ["en", "de", "fr", "es", "it", "x-default"]) {
      assert.ok(homeHreflang[key], `Missing hreflang key ${key} for home`);
    }
    assert.equal(homeHreflang["x-default"], `${EXPECTED_ORIGIN}/`);

    const incompleteFixture = mods.i18n.buildHreflangLanguages("home", {
      de: { path: "/de", published: false },
    });
    assert.equal(
      incompleteFixture.de,
      undefined,
      "Unpublished translation override must be omitted from hreflang"
    );
    assert.equal(mods.i18n.isPublishedEuropeanLocale("nl"), false);
    assert.equal(mods.i18n.isPublishedEuropeanLocale("pl"), false);
    assert.equal(mods.i18n.isPublishedEuropeanLocale("de"), true);

    // 3. IndexNow validation, dry-run default, manifest diffing, and bounded retry
    assert.equal(mods.indexnow.normalizeUrl("https://evil.example/guides"), null);
    assert.equal(mods.indexnow.normalizeUrl("https://www.fakereviewgenerator.com/guides?utm=1"), null);
    assert.equal(mods.indexnow.normalizeUrl("https://www.fakereviewgenerator.com/guides#top"), null);
    assert.equal(
      mods.indexnow.normalizeUrl("/guides/"),
      "https://www.fakereviewgenerator.com/guides"
    );

    const manifestTmp = path.join(os.tmpdir(), `rc-indexnow-${Date.now()}.json`);
    let fetchCalls = 0;
    const mockFetch429Then200 = async () => {
      fetchCalls += 1;
      if (fetchCalls === 1) {
        return new Response("rate limited", { status: 429 });
      }
      return new Response("", { status: 200 });
    };

    try {
      // Dry run must perform zero network calls
      const dryResult = await mods.indexnow.submitToIndexNow(
        [
          "https://www.fakereviewgenerator.com/guides",
          "https://evil.example/spam",
          "https://www.fakereviewgenerator.com/guides?ref=ad",
        ],
        { dryRun: true, manifestPath: manifestTmp, fetchFn: mockFetch429Then200 }
      );
      assert.equal(dryResult.dryRun, true);
      assert.equal(fetchCalls, 0);
      assert.equal(dryResult.submittedUrls.length, 1);
      assert.equal(dryResult.rejectedUrls.length, 2);

      // Live call with 429 -> 200 retry + manifest save
      const liveResult = await mods.indexnow.submitToIndexNow(
        ["https://www.fakereviewgenerator.com/guides"],
        {
          dryRun: false,
          manifestPath: manifestTmp,
          fetchFn: mockFetch429Then200,
          retryDelayMs: 5,
        }
      );
      assert.equal(liveResult.success, true);
      assert.equal(liveResult.status, 200);
      assert.equal(fetchCalls, 2, "Should retry once after 429");

      // Second call without change should skip due to diff manifest
      const diffSkip = await mods.indexnow.submitToIndexNow(
        ["https://www.fakereviewgenerator.com/guides"],
        {
          dryRun: false,
          manifestPath: manifestTmp,
          fetchFn: mockFetch429Then200,
          retryDelayMs: 5,
        }
      );
      assert.equal(diffSkip.submittedCount, 0);
      assert.equal(diffSkip.skippedCount, 1);
      assert.equal(fetchCalls, 2, "Unchanged URL must not hit IndexNow again");
    } finally {
      fs.rmSync(manifestTmp, { force: true });
    }

    console.log("  [PASS] Offline unit assertions (safeJsonLd, i18n-routes, IndexNow)");
  } finally {
    mods.cleanup();
  }
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'");
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function parseHeadTags(html) {
  const htmlLangMatch = html.match(/<html[^>]*\blang=["']([^"']+)["']/i);
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch =
    html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const canonicalMatch =
    html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
    html.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  const robotsMatch =
    html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']robots["']/i);
  const viewportMatch = html.match(/<meta[^>]*name=["']viewport["']/i);

  const hreflangMap = {};
  const linkTags = html.match(/<link\b[^>]*rel=["']alternate["'][^>]*>/gi) || [];
  for (const tag of linkTags) {
    const hl = tag.match(/hreflang=["']([^"']+)["']/i);
    const href = tag.match(/href=["']([^"']+)["']/i);
    if (hl && href) {
      hreflangMap[hl[1].toLowerCase()] = href[1];
    }
  }

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    stripTags(m[1])
  );

  const jsonLdScripts = [
    ...html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ].map((m) => m[1]);

  return {
    htmlLang: htmlLangMatch?.[1] || "",
    titleCount: (html.match(/<title\b/gi) || []).length,
    title: titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : "",
    description: descMatch ? decodeHtmlEntities(descMatch[1].trim()) : "",
    canonical: canonicalMatch ? canonicalMatch[1].trim() : "",
    robots: robotsMatch ? robotsMatch[1].toLowerCase() : "",
    hasViewport: Boolean(viewportMatch),
    hreflangMap,
    h1s: h1Matches,
    jsonLdScripts,
  };
}

async function fetchManual(urlPath, opts = {}) {
  return fetch(`${BASE_URL}${urlPath}`, { redirect: "manual", ...opts });
}

async function runHttpAudit() {
  // 1. Documentation files check
  for (const docFile of [
    "docs/seo/routes.csv",
    "docs/seo/audit.md",
    "docs/seo/keywords.csv",
    "docs/seo/monitoring.md",
    "docs/seo/launch.md",
  ]) {
    const full = path.join(projectRoot, docFile);
    assert.ok(fs.existsSync(full), `Missing ${docFile}`);
    assert.ok(fs.statSync(full).size > 100, `Empty ${docFile}`);
  }

  // 2. robots.txt checks
  const robotsRes = await fetchManual("/robots.txt");
  assert.equal(robotsRes.status, 200, "robots.txt must return 200");
  const robotsTxt = await robotsRes.text();
  assert.ok(robotsTxt.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`));
  assert.ok(robotsTxt.includes("Disallow: /login"));
  assert.ok(robotsTxt.includes("Disallow: /render-card"));
  assert.ok(robotsTxt.includes("Disallow: /api/"));

  // 3. sitemap.xml checks
  const sitemapRes = await fetchManual("/sitemap.xml");
  assert.equal(sitemapRes.status, 200, "sitemap.xml must return 200");
  const sitemapXml = await sitemapRes.text();
  const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  assert.ok(locs.length >= 100, `Expected 100+ sitemap URLs, got ${locs.length}`);
  assert.equal(new Set(locs).size, locs.length, "sitemap.xml contains duplicate <loc> URLs");
  for (const loc of locs) {
    assert.ok(loc.startsWith(EXPECTED_ORIGIN), `Non-canonical sitemap URL: ${loc}`);
    assert.ok(!loc.endsWith("/login") && !loc.endsWith("/render-card"), `noindex URL leaked: ${loc}`);
  }
  for (const required of [
    `${EXPECTED_ORIGIN}/`,
    `${EXPECTED_ORIGIN}/review-card-generator`,
    `${EXPECTED_ORIGIN}/review-design-system`,
    `${EXPECTED_ORIGIN}/guides/how-to-test-a-review-card-on-mobile`,
    `${EXPECTED_ORIGIN}/de`,
    `${EXPECTED_ORIGIN}/fr`,
    `${EXPECTED_ORIGIN}/es`,
    `${EXPECTED_ORIGIN}/it`,
  ]) {
    assert.ok(locs.includes(required), `Missing required URL in sitemap: ${required}`);
  }

  // 4. Permanent redirects, noindex, and 404 verification
  const homeRedirect = await fetchManual("/home");
  assert.ok([301, 308].includes(homeRedirect.status), `/home expected 301/308, got ${homeRedirect.status}`);
  assert.equal(homeRedirect.headers.get("location"), "/");

  const reviewsRedirect = await fetchManual("/platforms/business-reviews");
  assert.ok(
    [301, 308].includes(reviewsRedirect.status),
    `/platforms/business-reviews expected 301/308, got ${reviewsRedirect.status}`
  );
  assert.equal(reviewsRedirect.headers.get("location"), "/platforms/reviews");

  for (const noindexRoute of ["/login", "/render-card"]) {
    const res = await fetchManual(noindexRoute);
    assert.equal(res.status, 200, `${noindexRoute} status`);
    const head = parseHeadTags(await res.text());
    assert.ok(head.robots.includes("noindex"), `${noindexRoute} missing noindex meta tag`);
  }

  for (const missingRoute of [
    "/platform/does-not-exist-xyz",
    "/guides/does-not-exist-xyz",
    "/blog/does-not-exist-xyz",
    "/nl",
    "/pl",
    "/xx",
  ]) {
    const res = await fetchManual(missingRoute);
    assert.equal(res.status, 404, `Expected 404 for ${missingRoute}, got ${res.status}`);
  }

  // 5. Protected /api/indexnow check (must reject unauthenticated POST)
  const indexnowPost = await fetchManual("/api/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ all: true }),
  });
  assert.ok(
    [401, 503].includes(indexnowPost.status),
    `Unauthenticated POST /api/indexnow must return 401/503, got ${indexnowPost.status}`
  );

  // 6. Crawl every sitemap URL for 200 OK, canonical, title, description, H1, JSON-LD, viewport
  const titles = new Map();
  const descriptions = new Map();
  const routesToCrawl = locs.map((u) => new URL(u).pathname || "/");
  const failures = [];
  const jsonLdIssues = [];

  const CONCURRENCY = 10;
  for (let i = 0; i < routesToCrawl.length; i += CONCURRENCY) {
    const batch = routesToCrawl.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (routePath) => {
        const res = await fetchManual(routePath);
        if (res.status !== 200) {
          failures.push(`${routePath} -> HTTP ${res.status}`);
          return;
        }
        const html = await res.text();
        const head = parseHeadTags(html);

        if (!head.hasViewport) failures.push(`${routePath} -> missing viewport meta`);
        if (!head.title) failures.push(`${routePath} -> missing <title>`);
        if (head.titleCount !== 1) failures.push(`${routePath} -> titleCount=${head.titleCount}`);
        if (!head.description) failures.push(`${routePath} -> missing meta description`);
        if (head.h1s.length !== 1 || !head.h1s[0]) {
          failures.push(`${routePath} -> invalid H1 count=${head.h1s.length}`);
        }

        const normalizeHref = (url) => url.replace(/\/+$/, "");
        const expectedCanonical = normalizeHref(
          `${EXPECTED_ORIGIN}${routePath === "/" ? "" : routePath}`
        );
        if (normalizeHref(head.canonical) !== expectedCanonical) {
          failures.push(
            `${routePath} -> canonical mismatch (${head.canonical} !== ${expectedCanonical})`
          );
        }

        if (titles.has(head.title)) {
          failures.push(
            `${routePath} -> duplicate title with ${titles.get(head.title)}: ${head.title}`
          );
        } else {
          titles.set(head.title, routePath);
        }

        if (descriptions.has(head.description)) {
          failures.push(
            `${routePath} -> duplicate description with ${descriptions.get(head.description)}`
          );
        } else {
          descriptions.set(head.description, routePath);
        }

        for (const rawJson of head.jsonLdScripts) {
          try {
            const parsed = JSON.parse(rawJson);
            const flat = JSON.stringify(parsed);
            if (flat.includes('"@type":"AggregateRating"') || flat.includes('"@type":"Review"')) {
              jsonLdIssues.push(`${routePath} -> forbidden AggregateRating/Review schema`);
            }
          } catch (err) {
            jsonLdIssues.push(`${routePath} -> invalid JSON-LD: ${err.message}`);
          }
        }
      })
    );
  }

  assert.deepEqual(failures, [], `SEO crawl failures:\n${failures.join("\n")}`);
  assert.deepEqual(jsonLdIssues, [], `JSON-LD failures:\n${jsonLdIssues.join("\n")}`);

  // 7. Reciprocal HTML hreflang & dynamic <html lang> check across all 5 localized clusters
  const clusters = [
    ["/", "/de", "/fr", "/es", "/it"],
    [
      "/platforms/reviews",
      "/de/platforms/reviews",
      "/fr/platforms/reviews",
      "/es/platforms/reviews",
      "/it/platforms/reviews",
    ],
    [
      "/review-card-generator",
      "/de/review-card-generator",
      "/fr/review-card-generator",
      "/es/review-card-generator",
      "/it/review-card-generator",
    ],
    [
      "/google-review-mockup",
      "/de/google-review-mockup",
      "/fr/google-review-mockup",
      "/es/google-review-mockup",
      "/it/google-review-mockup",
    ],
    [
      "/testimonial-card-generator",
      "/de/testimonial-card-generator",
      "/fr/testimonial-card-generator",
      "/es/testimonial-card-generator",
      "/it/testimonial-card-generator",
    ],
  ];
  const langs = ["en", "de", "fr", "es", "it"];

  for (const cluster of clusters) {
    for (let idx = 0; idx < cluster.length; idx++) {
      const routePath = cluster[idx];
      const expectedLang = langs[idx];
      const res = await fetchManual(routePath);
      assert.equal(res.status, 200);
      const head = parseHeadTags(await res.text());
      assert.equal(
        head.htmlLang,
        expectedLang,
        `${routePath} <html lang> expected "${expectedLang}", got "${head.htmlLang}"`
      );
      const normalizeAlt = (u) => (u ? u.replace(/\/+$/, "") : "");
      assert.equal(
        normalizeAlt(head.hreflangMap["x-default"]),
        normalizeAlt(`${EXPECTED_ORIGIN}${cluster[0]}`),
        `${routePath} missing x-default`
      );
      for (let j = 0; j < langs.length; j++) {
        assert.equal(
          normalizeAlt(head.hreflangMap[langs[j]]),
          normalizeAlt(`${EXPECTED_ORIGIN}${cluster[j]}`),
          `${routePath} missing reciprocal hreflang=${langs[j]}`
        );
      }
      assert.equal(head.hreflangMap.nl, undefined, "Unpublished nl must not appear in hreflang");
      assert.equal(head.hreflangMap.pl, undefined, "Unpublished pl must not appear in hreflang");
    }
  }

  console.log(
    `  [PASS] Crawled ${routesToCrawl.length} sitemap URLs: 0 duplicate titles, 0 duplicate descriptions, 100% canonical & hreflang parity.`
  );
  return { crawledCount: routesToCrawl.length };
}

async function main() {
  console.log(`[seo:check] Running offline unit checks + crawl against ${BASE_URL}...`);
  await runUnitTests();
  const summary = await runHttpAudit();
  console.log(`[seo:check] All acceptance checks passed (${summary.crawledCount} pages verified).`);
}

main().catch((err) => {
  console.error("[seo:check] FAILED:", err);
  process.exit(1);
});
