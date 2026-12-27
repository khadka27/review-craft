import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedReviewsDirectoryView } from "@/components/i18n/LocalizedViews";
import { EUROPEAN_TRANSLATIONS } from "@/lib/i18n/translations";
import {
  EUROPEAN_LOCALES,
  buildHreflangLanguages,
  isPublishedEuropeanLocale,
} from "@/lib/seo/i18n-routes";
import { buildCanonicalUrl } from "@/lib/seo/site";

export function generateStaticParams() {
  return EUROPEAN_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isPublishedEuropeanLocale(locale)) {
    notFound();
  }

  const bundle = EUROPEAN_TRANSLATIONS[locale];
  const canonical = buildCanonicalUrl(`/${locale}/platforms/reviews`);

  return {
    title: { absolute: bundle.directory.seoTitle },
    description: bundle.directory.seoDescription,
    alternates: {
      canonical,
      languages: buildHreflangLanguages("reviews-directory"),
    },
    openGraph: {
      title: bundle.directory.seoTitle,
      description: bundle.directory.seoDescription,
      url: canonical,
      locale: bundle.intlLocale.replace("-", "_"),
      type: "website",
    },
  };
}

export default async function LocalizedReviewsDirectoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isPublishedEuropeanLocale(locale)) {
    notFound();
  }

  return <LocalizedReviewsDirectoryView locale={locale} />;
}
