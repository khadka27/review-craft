import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedToolView } from "@/components/i18n/LocalizedViews";
import { EUROPEAN_TRANSLATIONS } from "@/lib/i18n/translations";
import {
  EUROPEAN_LOCALES,
  buildHreflangLanguages,
  isPublishedEuropeanLocale,
} from "@/lib/seo/i18n-routes";
import { buildCanonicalUrl } from "@/lib/seo/site";

const TOOL_SLUG = "testimonial-card-generator" as const;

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
  const tool = bundle.tools[TOOL_SLUG];
  const canonical = buildCanonicalUrl(`/${locale}/${TOOL_SLUG}`);

  return {
    title: { absolute: tool.seoTitle },
    description: tool.seoDescription,
    alternates: {
      canonical,
      languages: buildHreflangLanguages(TOOL_SLUG),
    },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      url: canonical,
      locale: bundle.intlLocale.replace("-", "_"),
      type: "website",
    },
  };
}

export default async function LocalizedTestimonialCardGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isPublishedEuropeanLocale(locale)) {
    notFound();
  }

  return <LocalizedToolView locale={locale} toolSlug={TOOL_SLUG} />;
}
