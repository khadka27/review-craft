import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import AdUnit from "@/components/AdUnit";
import { GuideReadTracker, TrackedToolLink } from "@/components/GuideReadTracker";
import { extractTocHeadings, getEditorialAccent } from "@/lib/editorial-markdown";
import { ReadingProgressBar } from "./ReadingProgressBar";
import { FloatingNotionToc } from "./FloatingNotionToc";
import { RichMarkdownRenderer } from "./RichMarkdownRenderer";
import { ShareArticleButton } from "./ShareArticleButton";
import { ArticleCover } from "./ArticleCover";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

export interface EditorialArticleItem {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  lastUpdated?: string;
  coverImage?: string;
  author: {
    name: string;
    role: string;
  };
  reviewer?: string;
  tags?: string[];
  keyTakeaways?: string[];
  relatedTools: { name: string; href: string; slug?: string }[];
  content: string;
}

interface EditorialArticleViewProps {
  article: EditorialArticleItem;
  sectionLabel: string;
  sectionHref: string;
  backLabel: string;
  trackerPrefix: string;
  recommendedItems: EditorialArticleItem[];
  prevArticle?: EditorialArticleItem;
  nextArticle?: EditorialArticleItem;
}

export const EditorialArticleView: React.FC<EditorialArticleViewProps> = ({
  article,
  sectionLabel,
  sectionHref,
  backLabel,
  trackerPrefix,
  recommendedItems,
  prevArticle,
  nextArticle,
}) => {
  const accent = getEditorialAccent(article.category);
  const headings = extractTocHeadings(article.content, article.title);
  const initials = article.author.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <ReadingProgressBar />
      <GuideReadTracker contentSlug={article.slug} />

      {/* Top Minimal Editorial Header (Vercel / Linear Style) */}
      <header className="border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12">
          {/* Breadcrumbs + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#111827] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
              <Link href={sectionHref} className="hover:text-[#111827] transition-colors">
                {sectionLabel}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
              <span className="text-[#111827] font-medium truncate max-w-[220px] sm:max-w-md">
                {article.title}
              </span>
            </nav>

            <Link
              href={sectionHref}
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#64748B] hover:text-[#7C3AED] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{backLabel}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              {/* Category Pill & Metadata */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold tracking-wide uppercase ${accent.badgeBg} ${accent.badgeText} ${accent.badgeBorder}`}
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: accent.dotColor }}
                  />
                  {article.category}
                </span>
                <span className="text-[#CBD5E1] text-xs">•</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
                <span className="text-[#CBD5E1] text-xs">•</span>
                <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                  <Calendar className="w-3.5 h-3.5" />
                  Published {article.publishedAt}
                </span>
                {article.lastUpdated && (
                  <>
                    <span className="text-[#CBD5E1] text-xs hidden sm:inline">•</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-medium text-[#475569]">
                      Updated {article.lastUpdated}
                    </span>
                  </>
                )}
              </div>

              {/* Editorial H1 */}
              <h1 className="text-[28px] sm:text-[40px] lg:text-[46px] font-bold text-[#111827] tracking-[-0.025em] leading-[1.12] mb-4">
                {article.title}
              </h1>

              {/* Summary Lead */}
              <p className="text-base sm:text-[18px] text-[#64748B] leading-[1.6] max-w-3xl mb-7">
                {article.description}
              </p>

              {/* Author + Share Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9] flex items-center justify-center text-xs font-bold shrink-0">
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">{article.author.name}</p>
                    <p className="text-xs text-[#64748B]">
                      {article.author.role}
                      {article.reviewer ? ` • Reviewed by ${article.reviewer}` : ""}
                    </p>
                  </div>
                </div>

                <ShareArticleButton canonicalPath={article.href} title={article.title} />
              </div>
            </div>

            {/* Editorial Split Framed Cover Visual */}
            <div className="lg:col-span-5">
              {article.coverImage ? (
                <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] overflow-hidden">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      priority
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>
              ) : (
                <ArticleCover
                  slug={article.slug}
                  title={article.title}
                  category={article.category}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Non-intrusive Top Ad Slot separated from editorial prose */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdUnit variant="banner" />
      </div>

      {/* Three-Column Desktop Reading Workspace (Center Prose first in DOM for mobile/SEO, Left Notion TOC via CSS order) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* CENTER: Main Article Body (~720-760px optimal measure) */}
          <main
            data-article-body="true"
            className="order-1 lg:order-2 lg:col-span-6 xl:col-span-7 max-w-[760px] w-full mx-auto min-w-0"
          >
            {/* Key Takeaways Panel (subtle editorial surface) */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <section
                aria-label="Key Takeaways"
                className="mb-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Key Takeaways</span>
                </div>
                <ul className="space-y-2.5">
                  {article.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#1E293B] leading-relaxed"
                    >
                      <span className="shrink-0 w-5 h-5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9] text-[11px] font-semibold flex items-center justify-center mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Concise Ethical / Prototyping Scope Notice */}
            <div className="mb-8 rounded-xl border border-[#E2E8F0] bg-amber-50/60 px-4 py-3.5 text-xs sm:text-[13px] text-[#475569] flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-[#111827]">
                  Prototyping &amp; Educational Scope:
                </strong>{" "}
                All UI patterns, sample metrics, and wireframe guides on ReviewCraft are intended for UI/UX prototyping, QA testing, and educational presentations - never to misrepresent real feedback or transactions.
              </p>
            </div>

            {/* Rich Article Prose */}
            <article className="min-w-0">
              <RichMarkdownRenderer content={article.content} articleTitle={article.title} />
            </article>

            {/* In-Article Tool Launch Strip */}
            {article.relatedTools.length > 0 && (
              <section className="mt-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                    <h2 className="text-sm font-semibold text-[#111827]">
                      Try Related ReviewCraft Tools
                    </h2>
                  </div>
                  <Link
                    href="/studio"
                    className="text-xs font-medium text-[#7C3AED] hover:text-[#6D28D9]"
                  >
                    Open Studio →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {article.relatedTools.map((tool) => {
                    const toolId = tool.slug || tool.href.split("/").filter(Boolean).pop() || "tool";
                    return (
                      <TrackedToolLink
                        key={tool.href}
                        href={tool.href}
                        fromSlug={`${trackerPrefix}_${article.slug}`}
                        toPlatform={toolId}
                        className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#7C3AED] text-[13px] font-medium text-[#18181B] hover:text-[#7C3AED] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <PlatformLogo platform={toolId} size={22} theme="light" withContainer decorative />
                          <span className="truncate">{tool.name}</span>
                        </span>
                        <ChevronRight className="w-4 h-4 shrink-0 text-[#94A3B8]" />
                      </TrackedToolLink>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex items-center gap-2 flex-wrap">
                <Tag className="w-3.5 h-3.5 text-[#94A3B8]" />
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#475569]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Previous / Next Article Strip */}
            {(prevArticle || nextArticle) && (
              <nav
                aria-label="Article navigation"
                className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {prevArticle ? (
                  <Link
                    href={prevArticle.href}
                    className="group rounded-xl border border-[#E4E4E7] bg-white hover:border-[#7C3AED] p-4 transition-colors"
                  >
                    <span className="text-[11px] font-medium text-[#64748B] flex items-center gap-1 mb-1">
                      <ArrowLeft className="w-3 h-3" /> Previous
                    </span>
                    <span className="text-sm font-semibold text-[#18181B] group-hover:text-[#7C3AED] line-clamp-2">
                      {prevArticle.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextArticle && (
                  <Link
                    href={nextArticle.href}
                    className="group rounded-xl border border-[#E4E4E7] bg-white hover:border-[#7C3AED] p-4 text-left sm:text-right transition-colors"
                  >
                    <span className="text-[11px] font-medium text-[#64748B] inline-flex items-center gap-1 mb-1">
                      Next <ArrowRight className="w-3 h-3" />
                    </span>
                    <span className="block text-sm font-semibold text-[#18181B] group-hover:text-[#7C3AED] line-clamp-2">
                      {nextArticle.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </main>

          {/* LEFT (Visual): Compact Floating Notion-Style Table of Contents */}
          <aside className="order-2 lg:order-1 lg:col-span-3 xl:col-span-2">
            <FloatingNotionToc headings={headings} />
          </aside>

          {/* RIGHT: Sticky Contextual Sidebar (Related Tools + Recommended Reading + Multi-Platform Studio) */}
          <aside className="order-3 lg:col-span-3 space-y-5 lg:sticky lg:top-24">
            {/* Related Tools */}
            {article.relatedTools.length > 0 && (
              <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C3AED] flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Related Mockup Tools</span>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed mb-3.5">
                  Test these UI patterns interactively inside ReviewCraft:
                </p>
                <div className="space-y-2">
                  {article.relatedTools.map((tool) => {
                    const toolId = tool.slug || tool.href.split("/").filter(Boolean).pop() || "tool";
                    return (
                      <TrackedToolLink
                        key={`side-${tool.href}`}
                        href={tool.href}
                        fromSlug={`${trackerPrefix}_side_${article.slug}`}
                        toPlatform={toolId}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#7C3AED] text-xs font-semibold text-[#18181B] hover:text-[#7C3AED] transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <PlatformLogo platform={toolId} size={20} theme="light" withContainer decorative />
                          <span className="truncate">{tool.name}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                      </TrackedToolLink>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recommended Reading List */}
            {recommendedItems.length > 0 && (
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                  Recommended Reading
                </p>
                <ol className="space-y-3">
                  {recommendedItems.slice(0, 3).map((rec, idx) => (
                    <li key={rec.slug} className="group">
                      <Link href={rec.href} className="flex items-start gap-2.5">
                        <span className="text-xs font-semibold text-[#94A3B8] tabular-nums mt-0.5">
                          0{idx + 1}
                        </span>
                        <div>
                          <span className="block text-[13px] font-medium text-[#111827] group-hover:text-[#059669] leading-snug line-clamp-2 transition-colors">
                            {rec.title}
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5 block">
                            {rec.category} • {rec.readTime}
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Workspace Studio Card */}
            <div className="rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center">
                <Layers className="w-4 h-4 text-[#7C3AED]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#18181B]">
                  ReviewCraft Multi-Device Studio
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed mt-1">
                  Switch across 115+ review, chat, social, and sandbox templates with 13 viewport presets.
                </p>
              </div>
              <Link
                href="/studio"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition-colors"
              >
                <span>Open Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Article Footer: Ad Slot + Related Articles */}
      <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <AdUnit variant="native" />

          {recommendedItems.length > 0 && (
            <section>
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
                  Continue Reading
                </h2>
                <Link
                  href={sectionHref}
                  className="text-xs sm:text-sm font-medium text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1"
                >
                  <span>{backLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedItems.slice(0, 3).map((rel) => {
                  const relAccent = getEditorialAccent(rel.category);
                  return (
                    <Link
                      key={rel.slug}
                      href={rel.href}
                      className="group rounded-xl border border-[#E4E4E7] bg-white overflow-hidden hover:border-[#7C3AED] transition-colors flex flex-col justify-between"
                    >
                      {rel.coverImage ? (
                        <div className="relative aspect-[16/10] bg-[#FAFAFA] overflow-hidden border-b border-[#E4E4E7]">
                          <Image
                            src={rel.coverImage}
                            alt={rel.title}
                            fill
                            unoptimized
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div className="p-2.5 pb-0">
                          <ArticleCover
                            slug={rel.slug}
                            title={rel.title}
                            category={rel.category}
                            className="group-hover:scale-[1.01] transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded border text-[10px] font-semibold uppercase tracking-wide ${relAccent.badgeBg} ${relAccent.badgeText} ${relAccent.badgeBorder}`}
                          >
                            {rel.category}
                          </span>
                          <h3 className="text-base font-semibold text-[#18181B] group-hover:text-[#7C3AED] leading-snug line-clamp-2 transition-colors">
                            {rel.title}
                          </h3>
                          <p className="text-xs text-[#64748B] leading-relaxed line-clamp-2">
                            {rel.description}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-[11px] text-[#64748B]">
                          <span>{rel.author.name}</span>
                          <span>{rel.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </footer>
    </div>
  );
};
