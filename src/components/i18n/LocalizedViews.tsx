import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Lightbulb, Layers } from "lucide-react";
import { ReviewGeneratorPage } from "@/components/ReviewGeneratorPage";
import { HomeHero } from "@/components/home/HomeHero";
import { PLATFORM_REGISTRY } from "@/config/platforms";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { EUROPEAN_TRANSLATIONS } from "@/lib/i18n/translations";
import type { EuropeanLocale } from "@/lib/seo/i18n-routes";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";
import { formatLocalizedDate } from "@/lib/i18n/formatters";
import type { StudioLocale } from "@/types/editor";

export function LocalizedHomeView({ locale }: { locale: EuropeanLocale }) {
  const bundle = EUROPEAN_TRANSLATIONS[locale];
  const canonicalUrl = buildCanonicalUrl(`/${locale}`);
  const tHome = bundle.home;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${canonicalUrl}#website`,
      name: "ReviewCraft",
      url: canonicalUrl,
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tHome.seoTitle,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: canonicalUrl,
      inLanguage: locale,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: tHome.seoDescription,
    },
  ];

  const featuredTools = [
    {
      href: `/${locale}/review-card-generator`,
      title: bundle.tools["review-card-generator"].h1,
      desc: bundle.tools["review-card-generator"].heroDescription,
      tag: bundle.tools["review-card-generator"].badge,
    },
    {
      href: `/${locale}/google-review-mockup`,
      title: bundle.tools["google-review-mockup"].h1,
      desc: bundle.tools["google-review-mockup"].heroDescription,
      tag: bundle.tools["google-review-mockup"].badge,
    },
    {
      href: `/${locale}/testimonial-card-generator`,
      title: bundle.tools["testimonial-card-generator"].h1,
      desc: bundle.tools["testimonial-card-generator"].heroDescription,
      tag: bundle.tools["testimonial-card-generator"].badge,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <HomeHero
        copy={{
          eyebrow: tHome.eyebrow,
          disclaimerPill: tHome.disclaimerPill,
          h1: tHome.h1,
          description: tHome.description,
          primaryCta: tHome.primaryCta,
          primaryHref: `/${locale}/review-card-generator`,
          secondaryCta: tHome.secondaryCta,
          secondaryHref: `/${locale}/platforms/reviews`,
          studioJumpLabel: tHome.jumpLabel,
          footerNote: tHome.footerNote,
        }}
      />

      <div id="generator-workspace" className="scroll-mt-16">
        <ReviewGeneratorPage
          hideHero
          initialPlatform="ecommerce"
          initialReviewData={bundle.tools["review-card-generator"].initialSample}
          draftStorageKey={`rc_draft_home_${locale}`}
          localeCode={locale}
          uiLabels={bundle.editorLabels}
          containerMaxWidthClass="max-w-[1440px]"
          pageViewName={`home_${locale}`}
        />
      </div>

      {/* Localized Priority Tools Grid */}
      <section className="border-t border-b border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              {tHome.toolsHeading}
            </h2>
            <p className="text-[15px] text-zinc-600">{tHome.toolsSubheading}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featuredTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-violet-300"
              >
                <div className="space-y-2.5">
                  <span className="inline-block rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
                    {tool.tag}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 group-hover:text-violet-700">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{tool.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                  {bundle.directory.openTemplateLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Localized 3-step Workflow */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl mb-8">
            {tHome.workflowHeading}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {tHome.workflowSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 space-y-2"
              >
                <span className="font-mono text-xs font-semibold text-violet-700">0{i + 1}</span>
                <h3 className="text-base font-bold text-zinc-950">{step.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function LocalizedReviewsDirectoryView({ locale }: { locale: EuropeanLocale }) {
  const bundle = EUROPEAN_TRANSLATIONS[locale];
  const dir = bundle.directory;
  const canonicalUrl = buildCanonicalUrl(`/${locale}/platforms/reviews`);

  const reviewTemplates = PLATFORM_REGISTRY.filter(
    (p) => p.category === "business-reviews" || p.category === "ecommerce" || p.category === "software"
  ).slice(0, 24);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: dir.h1,
      description: dir.seoDescription,
      url: canonicalUrl,
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: dir.breadcrumbHome, item: buildCanonicalUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: dir.breadcrumbCurrent, item: canonicalUrl },
      ],
    },
  ];

  const sampleDate = formatLocalizedDate("2026-12-15", bundle.intlLocale as StudioLocale);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#18181B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <section className="border-b border-[#E4E4E7] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#71717A] mb-4 flex items-center gap-2">
            <Link href={`/${locale}`} className="hover:text-[#18181B]">
              {dir.breadcrumbHome}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#18181B]">{dir.breadcrumbCurrent}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              {dir.eyebrow} · {reviewTemplates.length} {dir.toolCountLabel}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B]">
              {dir.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">{dir.intro}</p>
            <p className="text-xs text-[#71717A]">{sampleDate}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div>
          <h2 className="text-xl font-bold text-[#18181B] mb-4">{dir.featuredTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(
              [
                "review-card-generator",
                "google-review-mockup",
                "testimonial-card-generator",
              ] as const
            ).map((slug) => {
              const t = bundle.tools[slug];
              return (
                <Link
                  key={slug}
                  href={`/${locale}/${slug}`}
                  className="rounded-xl border border-[#E4E4E7] bg-white p-5 hover:border-[#6366F1] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                      {t.badge}
                    </span>
                    <h3 className="text-base font-bold text-[#18181B] mt-1">{t.h1}</h3>
                    <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                      {t.heroDescription}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-indigo-700 inline-flex items-center gap-1">
                    {dir.openTemplateLabel}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviewTemplates.map((entry) => (
            <Link
              key={entry.id}
              href={entry.route}
              className="group rounded-xl border border-[#E4E4E7] bg-white p-5 hover:border-[#6366F1] transition-colors flex items-start gap-3.5"
            >
              <PlatformLogo platform={entry.id} size={32} withContainer decorative />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#18181B] group-hover:text-indigo-700 truncate">
                    {entry.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#71717A] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs text-[#52525B] line-clamp-2">{entry.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export function LocalizedToolView({
  locale,
  toolSlug,
}: {
  locale: EuropeanLocale;
  toolSlug: "review-card-generator" | "google-review-mockup" | "testimonial-card-generator";
}) {
  const bundle = EUROPEAN_TRANSLATIONS[locale];
  const tool = bundle.tools[toolSlug];
  const canonicalUrl = buildCanonicalUrl(`/${locale}/${toolSlug}`);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: tool.h1,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: canonicalUrl,
      inLanguage: locale,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: tool.seoDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: bundle.breadcrumbHome, item: buildCanonicalUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: tool.breadcrumbLabel, item: canonicalUrl },
      ],
    },
  ];

  const siblingSlugs = (
    ["review-card-generator", "google-review-mockup", "testimonial-card-generator"] as const
  ).filter((s) => s !== toolSlug);

  return (
    <div className="bg-[#F8FAFC]">
      {schemas.map((s, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(s) }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-600 mb-3">
          <Link href={`/${locale}`} className="hover:text-indigo-600 font-medium">
            {bundle.breadcrumbHome}
          </Link>
          <ChevronRight size={14} className="text-gray-400" aria-hidden="true" />
          <span className="font-semibold text-gray-900">{tool.breadcrumbLabel}</span>
        </nav>

        <div className="rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2 text-center text-xs text-amber-900">
          <strong>{bundle.noticeTitle}</strong> {bundle.noticeBody}
        </div>
      </div>

      <ReviewGeneratorPage
        initialPlatform={tool.initialPlatform}
        lockPlatform={tool.lockPlatform}
        initialReviewData={tool.initialSample}
        draftStorageKey={`rc_draft_${toolSlug}_${locale}`}
        localeCode={locale}
        uiLabels={bundle.editorLabels}
        pageViewName={`intent_${toolSlug}_${locale}`}
        heroTitle={tool.h1}
        heroDescription={tool.heroDescription}
        extraContent={
          <div className="mt-10 space-y-8">
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-5">{tool.stepsTitle}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tool.steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                      0{idx + 1}
                    </span>
                    <h3 className="font-bold text-gray-950 text-sm sm:text-base">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs sm:text-sm text-indigo-950">
                <Lightbulb className="h-4 w-4 shrink-0 text-indigo-700 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>{tool.tipLabel}</strong> {tool.tipText}
                </p>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-gray-950 mb-4">{tool.otherToolsTitle}</h2>
              <div className="flex flex-wrap gap-2.5">
                {siblingSlugs.map((sib) => (
                  <Link
                    key={sib}
                    href={`/${locale}/${sib}`}
                    className="px-3.5 py-2 rounded-xl border border-gray-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 text-xs sm:text-sm font-semibold text-gray-800 hover:text-indigo-700 transition-colors"
                  >
                    {bundle.tools[sib].breadcrumbLabel}
                  </Link>
                ))}
                <Link
                  href={`/${locale}/platforms/reviews`}
                  className="px-3.5 py-2 rounded-xl border border-gray-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 text-xs sm:text-sm font-semibold text-gray-800 hover:text-indigo-700 transition-colors"
                >
                  {bundle.directory.breadcrumbCurrent}
                </Link>
              </div>
            </section>
          </div>
        }
      />
    </div>
  );
}
