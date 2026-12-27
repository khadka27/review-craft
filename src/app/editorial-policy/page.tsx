import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, BookOpen, Scale, CheckCircle2, Globe } from "lucide-react";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Editorial Policy & Review Integrity Standards | ReviewCraft",
  description:
    "How ReviewCraft designs UI/UX prototyping documentation, verifies FTC, UK CMA, Canadian, and Australian ACCC compliance guidance, and separates simulated design mockups from deceptive practices.",
  openGraph: {
    title: "Editorial Policy & Review Integrity Standards | ReviewCraft",
    description:
      "ReviewCraft editorial standards covering accurate UX documentation, accessibility QA, and international consumer-protection alignment.",
    url: buildCanonicalUrl("/editorial-policy"),
    type: "website",
  },
  alternates: {
    canonical: buildCanonicalUrl("/editorial-policy"),
  },
};

export default function EditorialPolicyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${buildCanonicalUrl("/editorial-policy")}#webpage`,
    url: buildCanonicalUrl("/editorial-policy"),
    name: "Editorial Policy & Review Integrity Standards",
    description:
      "Editorial quality, UX accuracy, accessibility QA, and anti-deception standards published by ReviewCraft.",
    isPartOf: { "@id": `${buildCanonicalUrl("/")}#website` },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-xs uppercase tracking-wider mb-4">
            <Scale size={14} /> Editorial &amp; Integrity Standards
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-950 tracking-tight mb-4">
            Editorial Policy &amp; Review Integrity Standards
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            How ReviewCraft researches, writes, updates, and safeguards UI/UX prototyping tools and ethical design guides for designers, developers, and educators.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-10 space-y-8 text-gray-700 leading-7">
          <section>
            <h2 className="text-2xl font-bold text-gray-950 mb-3 flex items-center gap-2">
              <ShieldCheck size={22} className="text-emerald-600" />
              1. Prototyping Positioning &amp; Anti-Deception Principle
            </h2>
            <p className="mb-3">
              Every template, example gallery, and article on ReviewCraft is created strictly for{" "}
              <strong>UI/UX wireframing, frontend component testing, accessibility QA, client presentations, and ethical training</strong>. We explicitly reject publishing simulated feedback onto live merchant profiles, app stores, marketplace listings, or consumer directories.
            </p>
            <p>
              To preserve clarity for product teams across international jurisdictions, our guides reference primary regulatory guidance rather than vague summaries:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-1.5 text-sm sm:text-base">
              <li><strong>United States:</strong> FTC Final Rule on Consumer Reviews and Testimonials (effective October 21, 2024).</li>
              <li><strong>United Kingdom:</strong> Digital Markets, Competition and Consumers (DMCC) Act &amp; CMA guidance on fake reviews (updated April 2025).</li>
              <li><strong>Australia:</strong> ACCC Consumer Law rules prohibiting fabricated or misleading customer reviews, including AI-generated endorsements.</li>
              <li><strong>Canada &amp; Europe:</strong> Competition Bureau guidance, AODA/WCAG accessibility standards, and GDPR transparency requirements.</li>
            </ul>
          </section>

          <section className="border-t border-gray-100 pt-8">
            <h2 className="text-2xl font-bold text-gray-950 mb-3 flex items-center gap-2">
              <BookOpen size={22} className="text-indigo-600" />
              2. Guide Verification, Accessibility &amp; Technical Accuracy
            </h2>
            <p className="mb-3">
              Engineering and UI articles in our{" "}
              <Link href="/guides" className="text-indigo-600 font-semibold hover:underline">
                UI/UX Guides Hub
              </Link>{" "}
              and{" "}
              <Link href="/blog" className="text-indigo-600 font-semibold hover:underline">
                Design &amp; Compliance Blog
              </Link>{" "}
              are reviewed against practical frontend criteria:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {[
                {
                  title: "WCAG AA Contrast & Semantics",
                  desc: "Code snippets and star-rating patterns document ARIA labels, keyboard focus states, and high-contrast palettes.",
                },
                {
                  title: "Edge-Case QA Focus",
                  desc: "Examples explicitly demonstrate long names, CJK/RTL text, 1-star states, and 390px mobile breakpoint testing.",
                },
                {
                  title: "Platform Independence",
                  desc: "Templates describe layout anatomy objectively without claiming affiliation with Google, Amazon, Meta, Trustpilot, or payment networks.",
                },
                {
                  title: "Meaningful Freshness Policy",
                  desc: "Each guide displays an explicit revision date and is updated only when UI patterns, accessibility guidance, or consumer rules materially change—never via synthetic date bumping.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-bold text-gray-950 text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-indigo-600 shrink-0" />
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-gray-100 pt-8">
            <h2 className="text-2xl font-bold text-gray-950 mb-3 flex items-center gap-2">
              <Globe size={22} className="text-indigo-600" />
              3. Regional Documentation &amp; Localization Policy
            </h2>
            <p>
              Our country-specific resources ({" "}
              <Link href="/us" className="text-indigo-600 font-semibold hover:underline">United States</Link>,{" "}
              <Link href="/gb" className="text-indigo-600 font-semibold hover:underline">United Kingdom</Link>,{" "}
              <Link href="/ca" className="text-indigo-600 font-semibold hover:underline">Canada</Link>, and{" "}
              <Link href="/au" className="text-indigo-600 font-semibold hover:underline">Australia</Link>
              ) are written separately with local legal references, currency formats, and real regional examples-never auto-redirected by IP or duplicated as thin doorway pages.
            </p>
          </section>

          <section className="border-t border-gray-100 pt-8">
            <h2 className="text-2xl font-bold text-gray-950 mb-3">
              4. Corrections &amp; Responsible Reporting
            </h2>
            <p className="text-sm sm:text-base">
              Found an outdated compliance reference, accessibility defect, or misuse report? Reach our editorial team via our{" "}
              <Link href="/contact" className="text-indigo-600 font-semibold hover:underline">
                Contact Page
              </Link>{" "}
              or review our{" "}
              <Link href="/acceptable-use" className="text-indigo-600 font-semibold hover:underline">
                Acceptable Use Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
