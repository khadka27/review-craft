import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldAlert, Globe, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import AdUnit from "@/components/AdUnit";
import {
  HREFLANG_ALTERNATES,
  REGIONAL_HUBS,
  type RegionCode,
} from "@/lib/regional-seo-data";

export function getRegionalMetadata(code: RegionCode): Metadata {
  const hub = REGIONAL_HUBS[code];
  return {
    title: { absolute: hub.seoTitle },
    description: hub.seoDescription,
    alternates: {
      canonical: `/${hub.code}`,
      languages: HREFLANG_ALTERNATES,
    },
    openGraph: {
      title: hub.seoTitle,
      description: hub.seoDescription,
      url: `/${hub.code}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: hub.seoTitle,
      description: hub.seoDescription,
    },
  };
}

export function RegionalHubPage({ code }: { code: RegionCode }) {
  const hub = REGIONAL_HUBS[code];
  const canonicalUrl = `https://www.fakereviewgenerator.com/${hub.code}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: hub.h1,
      description: hub.seoDescription,
      inLanguage: hub.hreflang,
      url: canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.fakereviewgenerator.com/" },
        { "@type": "ListItem", position: 2, name: hub.countryName, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: hub.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  const regionButtons: { code: RegionCode | "global"; label: string; href: string }[] = [
    { code: "global", label: "Global (x-default)", href: "/" },
    { code: "us", label: "🇺🇸 United States", href: "/us" },
    { code: "gb", label: "🇬🇧 United Kingdom", href: "/gb" },
    { code: "ca", label: "🇨🇦 Canada", href: "/ca" },
    { code: "au", label: "🇦🇺 Australia", href: "/au" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 py-8 sm:py-12">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Visible Breadcrumb + Explicit Country Selector (No IP auto-redirect) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
            <Link href="/" className="hover:text-indigo-600 font-medium">Home</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="font-semibold text-gray-900">{hub.flagLabel}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="Region Selector">
            {regionButtons.map((btn) => {
              const active = btn.code === code;
              return (
                <Link
                  key={btn.href}
                  href={btn.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#6366F1] text-white border-[#6366F1]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  {btn.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Hero Banner */}
        <header className="rounded-2xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] p-6 sm:p-10 text-white shadow-md">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-4">
            <Globe size={13} />
            <span>{hub.flagLabel} • {hub.currencyLabel}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            {hub.h1}
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-indigo-50 max-w-3xl leading-relaxed">
            {hub.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/review-card-generator"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#4F46E5] hover:bg-indigo-50 transition-colors"
            >
              Open Review Card Generator <ArrowRight size={15} />
            </Link>
            <Link
              href="/guides/review-ui-design-testing-guide"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200/50 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Read UI Design &amp; Testing Pillar
            </Link>
          </div>
        </header>

        <AdUnit variant="banner" />

        {/* Regulatory Compliance + Accessibility Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 shadow-xs">
            <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2 mb-2">
              <ShieldAlert size={18} className="text-amber-600 shrink-0" />
              {hub.regulatorName}
            </h2>
            <p className="text-sm text-amber-900 leading-relaxed mb-4">
              {hub.regulatorSummary}
            </p>
            <Link
              href={hub.regulatorLink.href}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-950 underline hover:text-amber-700"
            >
              {hub.regulatorLink.label} <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-gray-950 flex items-center gap-2 mb-2">
              <CheckCircle2 size={18} className="text-indigo-600 shrink-0" />
              {hub.accessibilityStandard}
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              {hub.accessibilityNote}
            </p>
            <Link
              href="/guides/accessible-star-rating-components-wcag"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-700"
            >
              Open WCAG Star Rating Guide <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* Recommended Regional Templates Grid */}
        <section>
          <h2 className="text-2xl font-bold text-gray-950 mb-2">
            Recommended Mockup Templates for {hub.countryName}
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Select a layout pattern suited for {hub.countryName} product interfaces, agency proposals, or accessibility QA.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hub.recommendedTemplates.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-base text-gray-950">{item.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">{item.subtitle}</p>
                </div>
                <span className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1">
                  Open Tool <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Localised Examples */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-2xl font-bold text-gray-950 mb-5">
            Localised {hub.countryName} UX Prototyping Scenarios
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {hub.localExamples.map((ex) => (
              <div key={ex.city} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 mb-1">
                  <MapPin size={13} />
                  <span>{ex.city}</span>
                </div>
                <div className="font-bold text-sm text-gray-950 mb-1.5">{ex.sector}</div>
                <p className="text-xs text-gray-600 leading-relaxed">{ex.sampleQuote}</p>
              </div>
            ))}
          </div>
        </section>

        <AdUnit variant="native" />

        {/* Regional FAQs */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-2xl font-bold text-gray-950 mb-5">
            {hub.countryName} Prototyping &amp; Compliance FAQs
          </h2>
          <div className="space-y-4">
            {hub.faqs.map((faq) => (
              <div key={faq.q} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                <h3 className="font-bold text-sm sm:text-base text-gray-950 mb-1">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
