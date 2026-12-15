import React from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { SeoPlatformContent } from "@/content/types";

const BASE_URL = "https://www.fakereviewgenerator.com";

export function buildPlatformJsonLd(content: SeoPlatformContent) {
  const canonicalUrl = `${BASE_URL}${content.canonicalPath}`;
  const isFinancial = content.kind === "financial-education";

  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `${content.name} - ReviewCraft`,
      applicationCategory: isFinancial ? "EducationalApplication" : "DesignApplication",
      operatingSystem: "Web",
      url: canonicalUrl,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: content.metaDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: content.categoryLabel,
          item: `${BASE_URL}${content.categoryRoute}`,
        },
        { "@type": "ListItem", position: 3, name: content.name, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to Use ${content.name}`,
      description: content.heroDescription,
      step: content.howToSteps.map((s, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: s.name,
        text: s.text,
      })),
    },
    ...(content.faqs.length > 0
      ? [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        },
      ]
      : []),
  ];
}

export const PlatformSeoSection: React.FC<{
  content: SeoPlatformContent;
  surface?: "light" | "dark";
}> = ({ content, surface = "light" }) => {
  const isDark = surface === "dark";

  const cardClass = isDark
    ? "rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 text-slate-200"
    : "rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 text-slate-800 shadow-xs";
  const subCardClass = isDark
    ? "rounded-xl border border-slate-800 bg-slate-950/60 p-5"
    : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-5";
  const headingClass = isDark ? "text-xl sm:text-2xl font-bold text-white" : "text-xl sm:text-2xl font-bold text-slate-950";
  const bodyClass = isDark ? "text-sm sm:text-base text-slate-300 leading-relaxed" : "text-sm sm:text-base text-slate-600 leading-relaxed";
  const badgeClass = isDark
    ? "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/25"
    : "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200/80";

  return (
    <div className="mt-12 space-y-8 max-w-6xl mx-auto">
      {/* 4. Platform Overview */}
      <section className={cardClass} aria-labelledby="seo-overview-heading">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={badgeClass}>{content.primaryTopic}</span>
          {content.secondaryTopics.map((topic) => (
            <span
              key={topic}
              className={
                isDark
                  ? "inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-slate-800 text-slate-300"
                  : "inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-slate-100 text-slate-700"
              }
            >
              {topic}
            </span>
          ))}
        </div>
        <h2 id="seo-overview-heading" className={`${headingClass} mb-4`}>
          {content.name} Overview &amp; Scope
        </h2>
        <div className="space-y-3">
          {content.platformIntro.map((paragraph, i) => (
            <p key={i} className={bodyClass}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* 5. How to Use */}
      <section className={cardClass} aria-labelledby="seo-howto-heading">
        <h2 id="seo-howto-heading" className={`${headingClass} mb-5`}>
          How to Use {content.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {content.howToSteps.map((step, idx) => (
            <div key={step.name} className={subCardClass}>
              <div className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center mb-3">
                {idx + 1}
              </div>
              <h3 className={`text-sm font-bold mb-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                {step.name}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 & 7. Features + Legitimate Use Cases */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClass}>
          <h2 className={`${headingClass} mb-4 flex items-center gap-2`}>
            <Sparkles className="w-5 h-5 text-indigo-500 shrink-0" />
            <span>Platform-Specific Features</span>
          </h2>
          <ul className="space-y-2.5">
            {content.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                <span className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={cardClass}>
          <h2 className={`${headingClass} mb-4 flex items-center gap-2`}>
            <Layers className="w-5 h-5 text-indigo-500 shrink-0" />
            <span>Design, QA &amp; Educational Use Cases</span>
          </h2>
          <div className="space-y-3">
            {content.useCases.map((uc) => (
              <div key={uc.title} className={subCardClass}>
                <h3 className={`text-sm font-bold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {uc.title}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {uc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Clearly Identified Fictional Examples */}
      <section className={cardClass} aria-labelledby="seo-examples-heading">
        <h2 id="seo-examples-heading" className={`${headingClass} mb-2`}>
          Clearly Labeled Fictional UI Examples
        </h2>
        <p className={`text-xs sm:text-sm mb-5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          These sample scenarios demonstrate typography wrapping, contrast states, and component structure using invented names.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {content.examples.map((ex) => (
            <article key={ex.title} className={subCardClass}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded">
                  {ex.context}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-amber-600">
                  {ex.label}
                </span>
              </div>
              <h3 className={`text-sm font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                {ex.title}
              </h3>
              <ul className={`space-y-1 text-xs mb-3 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                {ex.lines.map((line, i) => (
                  <li key={i} className="leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
              <p className={`text-[11px] border-t pt-2 ${isDark ? "border-slate-800 text-slate-400" : "border-slate-200 text-slate-500"}`}>
                {ex.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 9. Educational Deep-Dive & Technical Reference Table */}
      <section className={cardClass} aria-labelledby="seo-education-heading">
        <h2 id="seo-education-heading" className={`${headingClass} mb-4`}>
          {content.educationalSection.heading}
        </h2>
        <div className="space-y-3 mb-6">
          {content.educationalSection.paragraphs.map((p, i) => (
            <p key={i} className={bodyClass}>
              {p}
            </p>
          ))}
        </div>

        {content.educationalSection.table && (
          <div className="overflow-x-auto mb-6 rounded-xl border border-slate-200/20">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <caption className="sr-only">{content.educationalSection.table.caption}</caption>
              <thead>
                <tr className={isDark ? "bg-slate-800/90 text-slate-100" : "bg-slate-100 text-slate-900"}>
                  {content.educationalSection.table.headers.map((h) => (
                    <th key={h} className="py-2.5 px-3.5 font-semibold border-b border-slate-200/20">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={isDark ? "divide-y divide-slate-800 text-slate-300" : "divide-y divide-slate-200 text-slate-700"}>
                {content.educationalSection.table.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2.5 px-3.5 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className={subCardClass}>
          <h3 className={`text-sm font-bold mb-2.5 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{content.educationalSection.guidanceTitle}</span>
          </h3>
          <ul className="space-y-1.5">
            {content.educationalSection.guidancePoints.map((pt) => (
              <li key={pt} className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                • {pt}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10 & 12. Related Tools & Related Articles Clusters */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClass}>
          <h2 className={`text-lg font-bold mb-3 ${isDark ? "text-white" : "text-slate-950"}`}>
            Related {content.categoryLabel} Tools
          </h2>
          <div className="space-y-2.5">
            {content.relatedPlatforms.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 border transition-colors ${isDark
                    ? "border-slate-800 bg-slate-950/50 hover:border-indigo-500/60 text-slate-200"
                    : "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800"
                  }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{rel.name}</div>
                  {rel.summary && (
                    <div className={`text-xs truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {rel.summary}
                    </div>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 shrink-0 text-indigo-500" />
              </Link>
            ))}
          </div>
        </div>

        <div className={cardClass}>
          <h2 className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-950"}`}>
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <span>Supporting Guides &amp; Articles</span>
          </h2>
          <div className="space-y-2.5">
            {content.relatedArticles.map((art) => (
              <Link
                key={art.href}
                href={art.href}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 border transition-colors ${isDark
                    ? "border-slate-800 bg-slate-950/50 hover:border-indigo-500/60 text-slate-200"
                    : "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800"
                  }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{art.name}</div>
                  {art.summary && (
                    <div className={`text-xs truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {art.summary}
                    </div>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 shrink-0 text-indigo-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Unique Frequently Asked Questions */}
      <section className={cardClass} aria-labelledby="seo-faq-heading">
        <h2 id="seo-faq-heading" className={`${headingClass} mb-5`}>
          Frequently Asked Questions - {content.name}
        </h2>
        <div className="space-y-3">
          {content.faqs.map((faq) => (
            <details
              key={faq.q}
              className={`group rounded-xl border px-4 py-3 ${isDark ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50/60"
                }`}
            >
              <summary className={`cursor-pointer font-semibold text-sm sm:text-base list-none flex items-center justify-between gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                <span>{faq.q}</span>
                <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90 text-slate-400" />
              </summary>
              <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
        <div className={`mt-5 pt-4 border-t text-xs flex flex-wrap items-center justify-between gap-2 ${isDark ? "border-slate-800 text-slate-400" : "border-slate-200 text-slate-500"}`}>
          <span>Last reviewed: {content.lastReviewed}</span>
          <span>
            Educational UI prototyping resource - see{" "}
            <Link href="/acceptable-use" className="underline hover:text-indigo-500">
              Acceptable Use Policy
            </Link>
          </span>
        </div>
      </section>
    </div>
  );
};
