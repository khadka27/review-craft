"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
import AdUnit from "@/components/AdUnit";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { ArticleSearch, matchesEditorialQuery, type EditorialHubItem } from "./ArticleSearch";
import { ArticleCard, FeaturedArticle } from "./ArticleCards";
import { PlatformGuideCollection } from "./PlatformGuideCollection";

interface EditorialDirectoryHubProps {
  breadcrumbLabel: string;
  eyebrow?: string;
  heading: string;
  description: string;
  items: EditorialHubItem[];
  pageSize?: number;
  searchSuggestions?: string[];
  /** Quick tool strip at bottom tailored to the section */
  featuredTools?: Array<{ id: string; name: string; href: string; summary: string }>;
}

const DEFAULT_TOOLS = [
  { id: "google", name: "Google Reviews", href: "/platform/google", summary: "Maps review & owner reply UI" },
  { id: "whatsapp", name: "WhatsApp Chat", href: "/chat/whatsapp", summary: "Bubble grouping & composer UI" },
  { id: "pinterest", name: "Pinterest Pin", href: "/platform/pinterest", summary: "Vertical 2:3 Pin layout preview" },
  { id: "glassdoor", name: "Glassdoor", href: "/platform/glassdoor", summary: "Employer Pros/Cons card UI" },
];

export const EditorialDirectoryHub: React.FC<EditorialDirectoryHubProps> = ({
  breadcrumbLabel,
  eyebrow = "THE REVIEWCRAFT JOURNAL",
  heading,
  description,
  items,
  pageSize = 9,
  searchSuggestions,
  featuredTools = DEFAULT_TOOLS,
}) => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [sortBy, setSortBy] = useState<"newest" | "updated">("newest");
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All Articles", ...unique];
  }, [items]);

  const sortedAndFiltered = useMemo(() => {
    const filtered = items.filter((item) => {
      if (activeCategory !== "All Articles" && item.category !== activeCategory) {
        return false;
      }
      return matchesEditorialQuery(item, query);
    });

    return [...filtered].sort((a, b) => {
      const dateA = sortBy === "updated" ? a.lastUpdated || a.publishedAt : a.publishedAt;
      const dateB = sortBy === "updated" ? b.lastUpdated || b.publishedAt : b.publishedAt;
      return dateB.localeCompare(dateA);
    });
  }, [items, activeCategory, query, sortBy]);

  const showFeatured = activeCategory === "All Articles" && query.trim() === "" && page === 1;
  const featuredItem = useMemo(
    () => (showFeatured ? items.find((i) => i.featured) ?? sortedAndFiltered[0] : undefined),
    [showFeatured, items, sortedAndFiltered]
  );

  const listItems = useMemo(() => {
    if (!featuredItem) return sortedAndFiltered;
    return sortedAndFiltered.filter((i) => i.slug !== featuredItem.slug);
  }, [sortedAndFiltered, featuredItem]);

  const totalPages = Math.max(1, Math.ceil(listItems.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedItems = listItems.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const handleQueryChange = (q: string) => {
    setQuery(q);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-white text-[#18181B]">
      {/* Left-aligned Compact Editorial Hero */}
      <header className="border-b border-[#E4E4E7] bg-[#FAFAFA]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#71717A] mb-5 flex items-center gap-2">
            <Link href="/" className="hover:text-[#18181B] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#18181B]">{breadcrumbLabel}</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#7C3AED] mb-2.5">
              {eyebrow}
            </p>
            <h1 className="text-[32px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.08] text-[#18181B]">
              {heading}
            </h1>
            <p className="mt-3.5 text-base sm:text-lg text-[#52525B] leading-[1.6] max-w-2xl">
              {description}
            </p>

            <div className="mt-6">
              <ArticleSearch
                query={query}
                onQueryChange={handleQueryChange}
                items={items}
                suggestions={searchSuggestions}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Ad Slot clearly separated above articles */}
        <AdUnit variant="banner" />

        {/* Horizontal Category Navigation + Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E4E4E7] pb-3">
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none"
          >
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#F5F3FF] text-[#7C3AED] font-semibold"
                      : "text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs text-[#52525B]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#71717A]" />
            <label htmlFor="editorial-sort-select" className="sr-only">
              Sort articles
            </label>
            <select
              id="editorial-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "newest" | "updated")}
              className="rounded-lg border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#18181B] focus:outline-none focus:border-[#7C3AED]"
            >
              <option value="newest">Newest published</option>
              <option value="updated">Recently updated</option>
            </select>
          </div>
        </div>

        {/* Featured Article Hero */}
        {featuredItem && <FeaturedArticle item={featuredItem} />}

        {/* Latest / Filtered Articles Grid */}
        <section aria-labelledby="articles-grid-heading" className="space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="articles-grid-heading"
              className="text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight"
            >
              {query.trim()
                ? `Search results (${sortedAndFiltered.length})`
                : activeCategory !== "All Articles"
                  ? `${activeCategory} (${sortedAndFiltered.length})`
                  : "Latest Articles"}
            </h2>
            {listItems.length > 0 && (
              <span className="text-xs text-[#71717A] tabular-nums">
                Page {safePage} of {totalPages}
              </span>
            )}
          </div>

          {pagedItems.length === 0 ? (
            <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] py-14 px-6 text-center max-w-lg mx-auto">
              <p className="text-base font-semibold text-[#18181B]">
                No matching guides or articles found
              </p>
              <p className="mt-1.5 text-sm text-[#52525B]">
                Try searching for another keyword like &ldquo;WCAG&rdquo;, &ldquo;Chat&rdquo;, or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All Articles");
                  setPage(1);
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {pagedItems.map((item) => (
                <ArticleCard key={item.slug} item={item} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Article pagination" className="pt-4 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4E4E7] text-xs font-medium text-[#18181B] disabled:opacity-40 hover:bg-[#F4F4F5] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const active = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    aria-current={active ? "page" : undefined}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#7C3AED] text-white"
                        : "border border-[#E4E4E7] text-[#52525B] hover:bg-[#F4F4F5]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4E4E7] text-xs font-medium text-[#18181B] disabled:opacity-40 hover:bg-[#F4F4F5] cursor-pointer disabled:cursor-not-allowed"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          )}
        </section>

        {/* Platform Guide Collections dynamically backed by PLATFORM_REGISTRY */}
        <PlatformGuideCollection
          items={items}
          onFilterPlatform={(platformName) => {
            setActiveCategory("All Articles");
            setQuery(platformName);
            setPage(1);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />

        {/* Related Interactive Tools Strip */}
        <section aria-labelledby="hub-related-tools-heading" className="pt-12 border-t border-[#E4E4E7]">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2
                id="hub-related-tools-heading"
                className="text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight"
              >
                Try Interactive Prototyping Tools
              </h2>
              <p className="text-sm text-[#52525B] mt-1">
                Apply layout patterns from these guides directly inside our browser mockup workspace.
              </p>
            </div>
            <Link
              href="/studio"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9]"
            >
              <span>Open Multi-Device Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 hover:bg-white hover:border-[#7C3AED] transition-all flex items-center gap-3"
              >
                <PlatformLogo platform={tool.id} size={32} theme="light" withContainer decorative />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#18181B] group-hover:text-[#7C3AED] truncate transition-colors">
                    {tool.name}
                  </div>
                  <div className="text-xs text-[#71717A] truncate">{tool.summary}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AdUnit variant="native" />
      </main>
    </div>
  );
};
