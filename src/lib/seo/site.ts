export const DEFAULT_PRODUCTION_ORIGIN = "https://www.fakereviewgenerator.com";

/**
 * Resolves the trusted canonical origin. Never reads request host headers so
 * preview hosts cannot poison canonical links, sitemaps, or JSON-LD IDs.
 */
export function getSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return DEFAULT_PRODUCTION_ORIGIN;
  try {
    const url = new URL(configured);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return DEFAULT_PRODUCTION_ORIGIN;
    }
    return `${url.protocol}//${url.host}`.replace(/\/+$/, "");
  } catch {
    return DEFAULT_PRODUCTION_ORIGIN;
  }
}

export function normalizePathname(pathname: string): string {
  const clean = (pathname || "/").split("?")[0].split("#")[0].trim();
  if (!clean || clean === "/") return "/";
  const withLeading = clean.startsWith("/") ? clean : `/${clean}`;
  return withLeading.replace(/\/+$/, "") || "/";
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return `${getSiteOrigin()}${normalized === "/" ? "/" : normalized}`;
}

/**
 * Safely serializes JSON-LD so user-supplied or localized content can never
 * break out of a <script type="application/ld+json"> element.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function getVerificationMetadata():
  | { google?: string; other?: Record<string, string> }
  | undefined {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  const yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim();

  const other: Record<string, string> = {};
  if (bing) other["msvalidate.01"] = bing;
  if (yandex) other["yandex-verification"] = yandex;

  if (!google && Object.keys(other).length === 0) {
    return undefined;
  }

  return {
    ...(google ? { google } : {}),
    ...(Object.keys(other).length > 0 ? { other } : {}),
  };
}
