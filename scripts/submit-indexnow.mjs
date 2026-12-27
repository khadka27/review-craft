#!/usr/bin/env node

/**
 * IndexNow CLI Submission Script (Diff-based, Dry-run by default)
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs                  # Dry-run diff check
 *   node scripts/submit-indexnow.mjs --submit         # Submit if INDEXNOW_ENABLED=true
 *   node scripts/submit-indexnow.mjs --force --submit # Re-submit all URLs
 *   node scripts/submit-indexnow.mjs https://www.fakereviewgenerator.com/guides
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

function loadEnv() {
  for (const envName of [".env.local", ".env"]) {
    const envPath = path.join(projectRoot, envName);
    if (!fs.existsSync(envPath)) continue;
    const content = fs.readFileSync(envPath, "utf-8");
    for (const line of content.split("\n")) {
      const match = line.match(/^\s*([\w_]+)\s*=\s*(.*)?\s*$/);
      if (match && !process.env[match[1]]) {
        let val = (match[2] || "").trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        process.env[match[1]] = val;
      }
    }
  }
}

loadEnv();

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.fakereviewgenerator.com").replace(/\/+$/, "");
const API_KEY = process.env.INDEXNOW_KEY || "38aa8c7cc8ef47458e867463400dcc6e";
const HOST = new URL(SITE_URL).hostname;
const MANIFEST_PATH = path.join(projectRoot, "docs/seo/.indexnow-manifest.json");

function normalizeCandidate(rawUrl) {
  try {
    const base = new URL(SITE_URL);
    const parsed = /^https?:\/\//i.test(rawUrl) ? new URL(rawUrl) : new URL(rawUrl, base);
    if (parsed.search || parsed.hash) return null;
    if (parsed.hostname.replace(/^www\./, "").toLowerCase() !== base.hostname.replace(/^www\./, "").toLowerCase()) {
      return null;
    }
    parsed.protocol = base.protocol;
    parsed.hostname = base.hostname;
    parsed.port = base.port;
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith("/")) {
      parsed.pathname = parsed.pathname.replace(/\/+$/, "");
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function signature(url, lastMod = "") {
  return crypto.createHash("sha256").update(`${url}|${lastMod}`).digest("hex").slice(0, 16);
}

async function discoverUrlsFromSitemapOrRoutesCsv() {
  const routesCsv = path.join(projectRoot, "docs/seo/routes.csv");
  if (fs.existsSync(routesCsv)) {
    const lines = fs.readFileSync(routesCsv, "utf-8").split(/\r?\n/).slice(1);
    const urls = [];
    for (const line of lines) {
      if (!line.trim()) continue;
      const [route, , indexStatus] = line.split(",");
      if (indexStatus && indexStatus.trim() === "index" && route) {
        const normalized = normalizeCandidate(route.trim());
        if (normalized) urls.push(normalized);
      }
    }
    if (urls.length > 0) return Array.from(new Set(urls));
  }

  return [
    `${SITE_URL}/`,
    `${SITE_URL}/platforms`,
    `${SITE_URL}/platforms/reviews`,
    `${SITE_URL}/review-card-generator`,
    `${SITE_URL}/google-review-mockup`,
    `${SITE_URL}/testimonial-card-generator`,
    `${SITE_URL}/star-rating-component-generator`,
    `${SITE_URL}/review-ui-testing`,
    `${SITE_URL}/review-design-system`,
    `${SITE_URL}/guides`,
    `${SITE_URL}/blog`,
    `${SITE_URL}/de`,
    `${SITE_URL}/fr`,
    `${SITE_URL}/es`,
    `${SITE_URL}/it`,
  ];
}

function loadManifest() {
  try {
    if (fs.existsSync(MANIFEST_PATH)) {
      return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8"));
    }
  } catch {
    // Ignore invalid JSON
  }
  return { version: 1, updatedAt: "", entries: {} };
}

async function submitWithRetry(payload, maxRetries = 2) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    if (res.status === 200 || res.status === 202) {
      return res.status;
    }

    if ((res.status === 429 || res.status >= 500) && attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, 500 * Math.pow(2, attempt)));
      continue;
    }

    const body = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${body || res.statusText}`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const submitFlag = args.includes("--submit");
  const forceFlag = args.includes("--force");
  const dryRun = !submitFlag || process.env.INDEXNOW_ENABLED !== "true";
  const explicitUrls = args
    .filter((a) => !a.startsWith("--"))
    .map(normalizeCandidate)
    .filter(Boolean);

  const candidateUrls =
    explicitUrls.length > 0 ? explicitUrls : await discoverUrlsFromSitemapOrRoutesCsv();

  const manifest = loadManifest();
  const changedUrls = candidateUrls.filter(
    (u) => forceFlag || manifest.entries?.[u] !== signature(u)
  );

  console.log(
    `[IndexNow] Host=${HOST} Candidates=${candidateUrls.length} Changed=${changedUrls.length} Mode=${
      dryRun ? "DRY_RUN" : "LIVE"
    }`
  );

  if (changedUrls.length === 0) {
    console.log("[IndexNow] No changed URLs since last manifest. Exiting cleanly.");
    return;
  }

  if (dryRun) {
    console.log("[IndexNow] Dry-run only (set INDEXNOW_ENABLED=true and pass --submit to send):");
    for (const u of changedUrls.slice(0, 15)) console.log(`  - ${u}`);
    if (changedUrls.length > 15) console.log(`  ... +${changedUrls.length - 15} more`);
    return;
  }

  const payload = {
    host: HOST,
    key: API_KEY,
    keyLocation: `${SITE_URL}/${API_KEY}.txt`,
    urlList: changedUrls.slice(0, 10000),
  };

  const status = await submitWithRetry(payload);
  const updatedEntries = { ...(manifest.entries || {}) };
  for (const u of payload.urlList) updatedEntries[u] = signature(u);
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(
    MANIFEST_PATH,
    `${JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), entries: updatedEntries }, null, 2)}\n`
  );
  console.log(`[IndexNow] Submitted ${payload.urlList.length} URL(s), HTTP ${status}.`);
}

main().catch((err) => {
  console.error("[IndexNow] Failed:", err);
  process.exit(1);
});
