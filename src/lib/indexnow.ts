import crypto from "crypto";
import fs from "fs";
import path from "path";
import { getSiteOrigin } from "@/lib/seo/site";

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation?: string;
  urlList: string[];
}

export interface IndexNowManifest {
  version: 1;
  updatedAt: string;
  entries: Record<string, string>;
}

export interface IndexNowSubmissionOptions {
  dryRun?: boolean;
  force?: boolean;
  lastModifiedByUrl?: Record<string, string>;
  manifestPath?: string;
  maxRetries?: number;
  retryDelayMs?: number;
  timeoutMs?: number;
  fetchFn?: typeof fetch;
}

export interface IndexNowResult {
  success: boolean;
  dryRun: boolean;
  status: number;
  message: string;
  submittedCount: number;
  skippedCount: number;
  rejectedUrls: string[];
  submittedUrls: string[];
}

const DEFAULT_MANIFEST_PATH = path.resolve(
  process.cwd(),
  "docs/seo/.indexnow-manifest.json"
);

export function isIndexNowEnabled(): boolean {
  return process.env.INDEXNOW_ENABLED === "true";
}

export function getIndexNowKey(): string {
  return process.env.INDEXNOW_KEY || "38aa8c7cc8ef47458e867463400dcc6e";
}

/**
 * Strictly validates and normalizes a URL for IndexNow submission.
 * Rejects empty values, query strings, fragments, and off-domain URLs.
 */
export function normalizeUrl(
  urlOrPath: string,
  baseUrl: string = getSiteOrigin()
): string | null {
  try {
    const trimmed = urlOrPath.trim();
    if (!trimmed) return null;

    const baseParsed = new URL(baseUrl);
    let parsed: URL;
    if (/^https?:\/\//i.test(trimmed)) {
      parsed = new URL(trimmed);
    } else if (trimmed.startsWith("/")) {
      parsed = new URL(trimmed, baseParsed);
    } else {
      return null;
    }

    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }

    // Reject query strings and hash fragments to keep IndexNow payloads strictly canonical.
    if (parsed.search || parsed.hash) {
      return null;
    }

    // Only accept exact domain (with optional www normalization against baseParsed).
    const hostBare = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const baseBare = baseParsed.hostname.replace(/^www\./, "").toLowerCase();
    if (hostBare !== baseBare) {
      return null;
    }

    parsed.protocol = baseParsed.protocol;
    parsed.hostname = baseParsed.hostname;
    parsed.port = baseParsed.port;

    if (parsed.pathname.length > 1 && parsed.pathname.endsWith("/")) {
      parsed.pathname = parsed.pathname.replace(/\/+$/, "");
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

export function computeUrlSignature(url: string, lastModified = ""): string {
  return crypto
    .createHash("sha256")
    .update(`${url}|${lastModified}`)
    .digest("hex")
    .slice(0, 16);
}

export function loadIndexNowManifest(
  manifestPath: string = DEFAULT_MANIFEST_PATH
): IndexNowManifest {
  try {
    if (fs.existsSync(manifestPath)) {
      const raw = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      if (raw && typeof raw.entries === "object") {
        return {
          version: 1,
          updatedAt: String(raw.updatedAt || ""),
          entries: raw.entries,
        };
      }
    }
  } catch {
    // Fall back cleanly to empty manifest if corrupted.
  }
  return { version: 1, updatedAt: "", entries: {} };
}

export function saveIndexNowManifest(
  manifest: IndexNowManifest,
  manifestPath: string = DEFAULT_MANIFEST_PATH
): void {
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

export function diffIndexNowUrls(
  urls: string[],
  manifest: IndexNowManifest,
  lastModifiedByUrl: Record<string, string> = {},
  force = false
): { changedUrls: string[]; unchangedUrls: string[] } {
  const changedUrls: string[] = [];
  const unchangedUrls: string[] = [];

  for (const url of urls) {
    const signature = computeUrlSignature(url, lastModifiedByUrl[url] || "");
    if (!force && manifest.entries[url] === signature) {
      unchangedUrls.push(url);
    } else {
      changedUrls.push(url);
    }
  }

  return { changedUrls, unchangedUrls };
}

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function postBatchWithRetry(
  payload: IndexNowPayload,
  fetchFn: typeof fetch,
  maxRetries: number,
  retryDelayMs: number,
  timeoutMs: number
): Promise<number> {
  let attempt = 0;

  while (true) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetchFn("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (response.status === 200 || response.status === 202) {
        return response.status;
      }

      const retryable = response.status === 429 || response.status >= 500;
      if (retryable && attempt < maxRetries) {
        const delay = retryDelayMs * Math.pow(2, attempt);
        attempt += 1;
        await sleep(delay);
        continue;
      }

      const errorText = await response.text().catch(() => "Unknown error");
      throw new Error(
        `IndexNow API error (HTTP ${response.status}): ${errorText || response.statusText}`
      );
    } catch (error) {
      const isAbortOrNetwork =
        error instanceof Error &&
        !/^IndexNow API error \(HTTP [4][0-8]\d\)/.test(error.message) &&
        !/^IndexNow API error \(HTTP 49\d\)/.test(error.message);
      if (isAbortOrNetwork && attempt < maxRetries) {
        const delay = retryDelayMs * Math.pow(2, attempt);
        attempt += 1;
        await sleep(delay);
        continue;
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
}

/**
 * Validates, deduplicates, diffs, and optionally submits canonical URLs to IndexNow.
 * Defaults to dryRun unless INDEXNOW_ENABLED=true or dryRun: false is explicitly set.
 */
export async function submitToIndexNow(
  urls: string[],
  options: IndexNowSubmissionOptions = {}
): Promise<IndexNowResult> {
  const apiKey = getIndexNowKey();
  const siteUrl = getSiteOrigin();
  const dryRun = options.dryRun ?? !isIndexNowEnabled();
  const force = options.force ?? false;
  const maxRetries = options.maxRetries ?? 2;
  const retryDelayMs = options.retryDelayMs ?? 400;
  const timeoutMs = options.timeoutMs ?? 10000;
  const fetchFn = options.fetchFn ?? fetch;
  const manifestPath = options.manifestPath ?? DEFAULT_MANIFEST_PATH;
  const lastModifiedByUrl = options.lastModifiedByUrl ?? {};

  const hostUrl = new URL(siteUrl);
  const host = hostUrl.hostname;
  const keyLocation = `${siteUrl}/${apiKey}.txt`;

  const validSet = new Set<string>();
  const rejectedUrls: string[] = [];

  for (const rawUrl of urls) {
    const normalized = normalizeUrl(rawUrl, siteUrl);
    if (!normalized) {
      rejectedUrls.push(rawUrl);
    } else {
      validSet.add(normalized);
    }
  }

  const normalizedUrls = Array.from(validSet);
  const manifest = loadIndexNowManifest(manifestPath);
  const { changedUrls, unchangedUrls } = diffIndexNowUrls(
    normalizedUrls,
    manifest,
    lastModifiedByUrl,
    force
  );

  if (changedUrls.length === 0) {
    return {
      success: true,
      dryRun,
      status: 200,
      message: "No new or changed canonical URLs to submit.",
      submittedCount: 0,
      skippedCount: unchangedUrls.length,
      rejectedUrls,
      submittedUrls: [],
    };
  }

  if (dryRun) {
    return {
      success: true,
      dryRun: true,
      status: 0,
      message: `Dry-run complete: ${changedUrls.length} URL(s) queued, 0 network requests sent.`,
      submittedCount: 0,
      skippedCount: unchangedUrls.length,
      rejectedUrls,
      submittedUrls: changedUrls,
    };
  }

  const BATCH_SIZE = 10000;
  let totalSubmitted = 0;
  let lastStatus = 200;

  for (let i = 0; i < changedUrls.length; i += BATCH_SIZE) {
    const batch = changedUrls.slice(i, i + BATCH_SIZE);
    const payload: IndexNowPayload = {
      host,
      key: apiKey,
      keyLocation,
      urlList: batch,
    };

    lastStatus = await postBatchWithRetry(
      payload,
      fetchFn,
      maxRetries,
      retryDelayMs,
      timeoutMs
    );
    totalSubmitted += batch.length;
  }

  const updatedEntries = { ...manifest.entries };
  for (const url of changedUrls) {
    updatedEntries[url] = computeUrlSignature(url, lastModifiedByUrl[url] || "");
  }
  saveIndexNowManifest(
    {
      version: 1,
      updatedAt: new Date().toISOString(),
      entries: updatedEntries,
    },
    manifestPath
  );

  return {
    success: true,
    dryRun: false,
    status: lastStatus,
    message:
      lastStatus === 200
        ? "URLs submitted and processed successfully."
        : "URLs submitted and accepted for processing.",
    submittedCount: totalSubmitted,
    skippedCount: unchangedUrls.length,
    rejectedUrls,
    submittedUrls: changedUrls,
  };
}
