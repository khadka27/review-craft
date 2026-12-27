import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  CATEGORY_DIRECTORIES,
  getCategoryDirectoryBySlug,
} from "@/config/category-directories";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";
import { buildHreflangLanguages } from "@/lib/seo/i18n-routes";
import { PLATFORM_REGISTRY } from "@/config/platforms";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORY_DIRECTORIES.map((dir) => ({
    category: dir.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const dir = getCategoryDirectoryBySlug(category);

  if (!dir) {
    notFound();
  }

  const isReviewsDir = dir.slug === "reviews";

  return {
    title: { absolute: dir.seoTitle },
    description: dir.metaDescription,
    alternates: {
      canonical: buildCanonicalUrl(`/platforms/${dir.slug}`),
      ...(isReviewsDir
        ? { languages: buildHreflangLanguages("reviews-directory") }
        : {}),
    },
    openGraph: {
      title: dir.seoTitle,
      description: dir.metaDescription,
      url: buildCanonicalUrl(`/platforms/${dir.slug}`),
      type: "website",
    },
  };
}

export default async function CategoryDirectoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const dir = getCategoryDirectoryBySlug(category);

  if (!dir) {
    notFound();
  }

  const platforms = PLATFORM_REGISTRY.filter((p) => p.category === dir.category);
  const canonicalBase = "https://www.fakereviewgenerator.com";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${canonicalBase}/` },
        { "@type": "ListItem", position: 2, name: "Platforms", item: `${canonicalBase}/platforms` },
        {
          "@type": "ListItem",
          position: 3,
          name: dir.name,
          item: `${canonicalBase}/platforms/${dir.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: dir.name,
      numberOfItems: platforms.length,
      itemListElement: platforms.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: `${canonicalBase}${item.route}`,
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#18181B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-[#E4E4E7] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#71717A] mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-[#18181B]">Home</Link>
            <span>/</span>
            <Link href="/platforms" className="hover:text-[#18181B]">Platforms</Link>
            <span>/</span>
            <span className="text-[#18181B]">{dir.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 mb-3">
              {platforms.length} Platform Generators
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
              {dir.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              {dir.heroIntro}
            </p>
          </div>

          {/* Horizontal Category Switcher */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORY_DIRECTORIES.map((tab) => {
              const active = tab.slug === dir.slug;
              return (
                <Link
                  key={tab.slug}
                  href={`/platforms/${tab.slug}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#6366F1] text-white border-[#6366F1]"
                      : "bg-white text-[#52525B] border-[#E4E4E7] hover:border-[#6366F1] hover:text-[#18181B]"
                  }`}
                >
                  {tab.name.replace(/ UI Mockups| Mockup Tools| Review UI/g, "")}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {platforms.map((item) => (
            <Link
              key={item.id}
              href={item.route}
              className="group rounded-2xl border border-[#E4E4E7] bg-white p-5 hover:border-[#6366F1] hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <PlatformLogo
                  platform={item.id}
                  size={40}
                  theme="light"
                  withContainer
                  decorative
                />
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold text-[#18181B] group-hover:text-[#6366F1] transition-colors truncate">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#52525B] leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#F4F4F5] text-xs font-semibold text-[#6366F1]">
                <span>Open Mockup Tool</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Category Editorial Context & Linked Guide */}
        <div className="mt-12 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-lg font-bold text-[#18181B]">Design &amp; Interface Architecture Notes</h2>
            <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
              {dir.editorialOverview}
            </p>
          </div>
          <Link
            href={dir.relatedArticle.href}
            className="inline-flex items-center gap-2 rounded-xl bg-[#18181B] px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#3F3F46] transition-colors shrink-0"
          >
            <BookOpen className="w-4 h-4 text-indigo-300" />
            <span>{dir.relatedArticle.title}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
