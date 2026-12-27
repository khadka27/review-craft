import { buildCanonicalUrl, normalizePathname } from "./site";

export const DEFAULT_LOCALE = "en" as const;
export const EUROPEAN_LOCALES = ["de", "fr", "es", "it"] as const;
export type EuropeanLocale = (typeof EUROPEAN_LOCALES)[number];
export type SiteLocale = typeof DEFAULT_LOCALE | EuropeanLocale;

export type LocalizedContentId =
  | "home"
  | "reviews-directory"
  | "review-card-generator"
  | "google-review-mockup"
  | "testimonial-card-generator";

export interface LocaleDescriptor {
  code: SiteLocale;
  hreflang: string;
  label: string;
  nativeName: string;
  intlLocale: string;
  published: boolean;
}

export const SITE_LOCALES: Record<SiteLocale, LocaleDescriptor> = {
  en: {
    code: "en",
    hreflang: "en",
    label: "English",
    nativeName: "English",
    intlLocale: "en-US",
    published: true,
  },
  de: {
    code: "de",
    hreflang: "de",
    label: "German",
    nativeName: "Deutsch",
    intlLocale: "de-DE",
    published: true,
  },
  fr: {
    code: "fr",
    hreflang: "fr",
    label: "French",
    nativeName: "Français",
    intlLocale: "fr-FR",
    published: true,
  },
  es: {
    code: "es",
    hreflang: "es",
    label: "Spanish",
    nativeName: "Español",
    intlLocale: "es-ES",
    published: true,
  },
  it: {
    code: "it",
    hreflang: "it",
    label: "Italian",
    nativeName: "Italiano",
    intlLocale: "it-IT",
    published: true,
  },
};

export const LOCALIZED_ROUTE_CLUSTERS: Record<
  LocalizedContentId,
  Record<SiteLocale, { path: string; published: boolean }>
> = {
  home: {
    en: { path: "/", published: true },
    de: { path: "/de", published: true },
    fr: { path: "/fr", published: true },
    es: { path: "/es", published: true },
    it: { path: "/it", published: true },
  },
  "reviews-directory": {
    en: { path: "/platforms/reviews", published: true },
    de: { path: "/de/platforms/reviews", published: true },
    fr: { path: "/fr/platforms/reviews", published: true },
    es: { path: "/es/platforms/reviews", published: true },
    it: { path: "/it/platforms/reviews", published: true },
  },
  "review-card-generator": {
    en: { path: "/review-card-generator", published: true },
    de: { path: "/de/review-card-generator", published: true },
    fr: { path: "/fr/review-card-generator", published: true },
    es: { path: "/es/review-card-generator", published: true },
    it: { path: "/it/review-card-generator", published: true },
  },
  "google-review-mockup": {
    en: { path: "/google-review-mockup", published: true },
    de: { path: "/de/google-review-mockup", published: true },
    fr: { path: "/fr/google-review-mockup", published: true },
    es: { path: "/es/google-review-mockup", published: true },
    it: { path: "/it/google-review-mockup", published: true },
  },
  "testimonial-card-generator": {
    en: { path: "/testimonial-card-generator", published: true },
    de: { path: "/de/testimonial-card-generator", published: true },
    fr: { path: "/fr/testimonial-card-generator", published: true },
    es: { path: "/es/testimonial-card-generator", published: true },
    it: { path: "/it/testimonial-card-generator", published: true },
  },
};

export function isPublishedEuropeanLocale(locale: string): locale is EuropeanLocale {
  if (!EUROPEAN_LOCALES.includes(locale as EuropeanLocale)) return false;
  return SITE_LOCALES[locale as EuropeanLocale].published;
}

export function detectLocaleFromPathname(pathname: string): SiteLocale {
  const normalized = normalizePathname(pathname);
  const seg = normalized.split("/").filter(Boolean)[0] ?? "";
  if (isPublishedEuropeanLocale(seg)) {
    return seg;
  }
  return DEFAULT_LOCALE;
}

/**
 * Resolves the stable content cluster from any English or localized URL path,
 * returning null if the route does not belong to a translated cluster.
 */
export function resolveContentIdFromPath(pathname: string): LocalizedContentId | null {
  const normalized = normalizePathname(pathname);
  if (normalized === "/platforms/reviews") {
    return "reviews-directory";
  }
  for (const [contentId, cluster] of Object.entries(LOCALIZED_ROUTE_CLUSTERS)) {
    for (const entry of Object.values(cluster)) {
      if (entry.published && entry.path === normalized) {
        return contentId as LocalizedContentId;
      }
    }
  }
  return null;
}

/**
 * Emits reciprocal hreflang alternates strictly for published translations,
 * plus x-default pointing to the English canonical URL.
 */
export function buildHreflangLanguages(
  contentId: LocalizedContentId,
  clusterOverride?: Partial<Record<SiteLocale, { path: string; published: boolean }>>
): Record<string, string> {
  const baseCluster = LOCALIZED_ROUTE_CLUSTERS[contentId];
  const merged = { ...baseCluster, ...(clusterOverride ?? {}) };
  const languages: Record<string, string> = {};

  for (const [loc, entry] of Object.entries(merged)) {
    const localeKey = loc as SiteLocale;
    if (!SITE_LOCALES[localeKey]?.published || !entry.published) {
      continue;
    }
    languages[SITE_LOCALES[localeKey].hreflang] = buildCanonicalUrl(entry.path);
  }

  if (merged.en?.published) {
    languages["x-default"] = buildCanonicalUrl(merged.en.path);
  }

  return languages;
}

export function getPublishedLocalizedUrls(): Array<{
  contentId: LocalizedContentId;
  locale: EuropeanLocale;
  path: string;
  url: string;
}> {
  const results: Array<{
    contentId: LocalizedContentId;
    locale: EuropeanLocale;
    path: string;
    url: string;
  }> = [];

  for (const [contentId, cluster] of Object.entries(LOCALIZED_ROUTE_CLUSTERS)) {
    for (const locale of EUROPEAN_LOCALES) {
      const entry = cluster[locale];
      if (entry?.published && SITE_LOCALES[locale].published) {
        results.push({
          contentId: contentId as LocalizedContentId,
          locale,
          path: entry.path,
          url: buildCanonicalUrl(entry.path),
        });
      }
    }
  }

  return results;
}
