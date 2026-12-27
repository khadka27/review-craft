import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, ArrowRight, BookOpen, Lightbulb } from "lucide-react";
import { ReviewGeneratorPage } from "@/components/ReviewGeneratorPage";
import { INTENT_PAGES, type IntentSlug } from "@/lib/intent-pages-data";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";
import { buildHreflangLanguages, resolveContentIdFromPath } from "@/lib/seo/i18n-routes";
import { DesignSystemTestMatrix } from "@/components/seo/DesignSystemTestMatrix";

export function getIntentPageMetadata(slug: IntentSlug): Metadata {
  const page = INTENT_PAGES[slug];
  const canonicalPath = `/${page.slug}`;
  const contentId = resolveContentIdFromPath(canonicalPath);

  return {
    title: { absolute: page.seoTitle },
    description: page.seoDescription,
    alternates: {
      canonical: buildCanonicalUrl(canonicalPath),
      ...(contentId ? { languages: buildHreflangLanguages(contentId) } : {}),
    },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: buildCanonicalUrl(canonicalPath),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.seoDescription,
    },
  };
}

export function IntentLandingPage({ slug }: { slug: IntentSlug }) {
  const page = INTENT_PAGES[slug];
  const canonicalUrl = buildCanonicalUrl(`/${page.slug}`);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: page.h1,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: canonicalUrl,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: page.seoDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: page.badge, item: canonicalUrl },
      ],
    },
  ];

  const siblingPages = Object.values(INTENT_PAGES).filter((p) => p.slug !== slug);

  return (
    <div className="bg-[#F8FAFC]">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
        />
      ))}

      {/* Visible Breadcrumb + Positioning Notice */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-600 mb-3">
          <Link href="/" className="hover:text-indigo-600 font-medium">
            Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="font-semibold text-gray-900">{page.badge}</span>
        </nav>

        <div className="rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2 text-center text-xs text-amber-900">
          <strong>UI Prototyping &amp; Testing Notice:</strong> Generates fictional sample review cards directly in your browser for Figma mockups, React QA, and decks - never post to live listings.
        </div>
      </div>

      {/* Live Interactive Generator Workspace */}
      <ReviewGeneratorPage
        initialPlatform={page.initialPlatform}
        lockPlatform={page.lockPlatform}
        initialReviewData={page.initialSample}
        draftStorageKey={`rc_draft_${page.slug}`}
        pageViewName={`intent_${page.slug}`}
        heroTitle={page.h1}
        heroDescription={page.heroDescription}
        extraContent={
          <div className="mt-10 space-y-10">
            {slug === "review-design-system" && <DesignSystemTestMatrix />}

            {page.steps && page.steps.length > 0 && (
              <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-950 mb-5">
                  How to prototype with this tool
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {page.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                        Step {idx + 1}
                      </span>
                      <h3 className="font-bold text-gray-950 text-sm sm:text-base">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{step.detail}</p>
                    </div>
                  ))}
                </div>
                {page.designTip && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs sm:text-sm text-indigo-950">
                    <Lightbulb className="h-4 w-4 shrink-0 text-indigo-700 mt-0.5" aria-hidden="true" />
                    <p>
                      <strong>Design &amp; QA tip:</strong> {page.designTip}
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* Overview */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-4">
                {page.overviewHeading}
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                {page.overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* Engineering & UX Checklist */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-5">
                {page.checklistHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {page.checklistItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                  >
                    <h3 className="font-bold text-gray-950 text-sm sm:text-base flex items-center gap-2 mb-1.5">
                      <CheckCircle2 size={16} className="text-indigo-600 shrink-0" />
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Guides */}
            <section className="bg-indigo-50/70 rounded-2xl border border-indigo-100 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-950 mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-indigo-600" />
                Related Design &amp; Accessibility Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {page.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-xl bg-white border border-indigo-100 p-4 hover:border-indigo-300 shadow-xs transition-colors flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                        {link.tag}
                      </span>
                      <div className="font-bold text-sm text-gray-950 mt-1">{link.label}</div>
                    </div>
                    <span className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1">
                      Read more <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {page.faqs.map((faq) => (
                  <div key={faq.q} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                    <h3 className="font-bold text-gray-950 text-sm sm:text-base mb-1">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Editorial & Methodology Integrity Note (E-E-A-T) */}
            <section className="bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-gray-950">
                  Editorial &amp; Prototyping Verification Standards
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  ReviewCraft templates use clearly labeled fictional fixtures for UI/UX prototyping, WCAG contrast QA, and ethical demos.
                </p>
              </div>
              <Link
                href="/editorial-policy"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 hover:border-indigo-400 hover:text-indigo-700 transition-colors"
              >
                Read Editorial Policy <ArrowRight size={13} />
              </Link>
            </section>

            {/* Explore Sibling Intent Tools */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-gray-950 mb-4">
                More Review UI Prototyping Workspaces
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {siblingPages.map((sib) => (
                  <Link
                    key={sib.slug}
                    href={`/${sib.slug}`}
                    className="px-3.5 py-2 rounded-xl border border-gray-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 text-xs sm:text-sm font-semibold text-gray-800 hover:text-indigo-700 transition-colors"
                  >
                    {sib.badge} (/{sib.slug})
                  </Link>
                ))}
              </div>
            </section>
          </div>
        }
      />
    </div>
  );
}
