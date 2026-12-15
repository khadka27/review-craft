"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Search, Sparkles, X } from "lucide-react";
import { CATEGORY_LABELS, PLATFORM_REGISTRY } from "@/config/platforms";
import { CATEGORY_DIRECTORIES } from "@/config/category-directories";
import type { PlatformCategory, PlatformRegistryEntry } from "@/types/platform";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { trackOutboundTemplateClick } from "@/utils/analytics";

const FEATURED_SHORTCUT_IDS = [
  "google",
  "amazon",
  "trustpilot",
  "chat-whatsapp",
  "instagram",
  "chat-messenger",
  "chat-telegram",
  "chat-discord",
  "youtube",
  "shopify",
  "airbnb",
  "appstore",
];

const INITIAL_GRID_IDS = [
  "google",
  "amazon",
  "trustpilot",
  "yelp",
  "chat-whatsapp",
  "chat-messenger",
  "chat-instagram",
  "chat-discord",
  "instagram",
  "twitter",
  "tiktok",
  "youtube",
  "shopify",
  "airbnb",
  "g2",
  "appstore",
];

const PLATFORM_SEARCH_ALIASES: Record<string, string[]> = {
  google: ["google business", "google maps", "gbp", "local guide"],
  "google-au": ["google australia", "au review"],
  twitter: ["x", "tweet", "x social"],
  "chat-x-dm": ["x dm", "twitter dm", "x messages"],
  "chat-messenger": ["facebook messenger", "messenger", "fb messenger"],
  "chat-instagram": ["instagram dm", "instagram messages", "ig dm"],
  instagram: ["ig", "insta"],
  facebook: ["fb"],
  "chat-whatsapp": ["whatsapp", "wa"],
  "chat-telegram": ["telegram", "tg"],
  "chat-discord": ["discord"],
  "chat-microsoft-teams": ["ms teams", "teams"],
  "chat-google-chat": ["gchat"],
  "product-hunt": ["ph", "producthunt"],
  "reviews-io": ["reviewsio"],
  "payment-googlepay": ["gpay", "google pay"],
  "payment-phonepay": ["phonepe", "phone pay"],
  "payment-payid": ["payid", "au bank"],
  "payment-afterpay": ["bnpl", "au"],
};

function boundedDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length] ?? 3;
}

function matchesSearch(entry: PlatformRegistryEntry, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const aliases = PLATFORM_SEARCH_ALIASES[entry.id] ?? [];
  const catLabel = CATEGORY_LABELS[entry.category]?.toLowerCase() ?? "";
  const haystack = [
    entry.name.toLowerCase(),
    entry.id.toLowerCase(),
    entry.slug.toLowerCase(),
    entry.summary.toLowerCase(),
    catLabel,
    ...(entry.isRegionalVariant ? [entry.isRegionalVariant.toLowerCase()] : []),
    ...aliases,
  ];

  if (haystack.some((h) => h.includes(q))) return true;

  if (q.length >= 4) {
    const words = haystack.flatMap((h) => h.split(/[\s/,-]+/)).filter((w) => w.length >= 3);
    if (words.some((w) => boundedDistance(q, w.slice(0, q.length + 1)) <= 2)) {
      return true;
    }
  }
  return false;
}

export const HomePlatformDiscovery: React.FC = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<PlatformCategory | "all">("all");
  const [showAll, setShowAll] = useState(false);

  const featuredShortcuts = useMemo(
    () =>
      FEATURED_SHORTCUT_IDS.map((id) => PLATFORM_REGISTRY.find((p) => p.id === id)).filter(
        (p): p is PlatformRegistryEntry => Boolean(p)
      ),
    []
  );

  const categoryTabs = useMemo(() => {
    const counts = new Map<PlatformCategory, number>();
    for (const item of PLATFORM_REGISTRY) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    const order: PlatformCategory[] = [
      "business-reviews",
      "messaging",
      "social-media",
      "ecommerce",
      "software",
      "travel",
      "entertainment",
      "employment",
      "local-services",
      "financial-sandbox",
      "invoices",
    ];
    return order
      .filter((cat) => (counts.get(cat) ?? 0) > 0)
      .map((cat) => ({
        id: cat,
        label: CATEGORY_LABELS[cat],
        count: counts.get(cat) ?? 0,
      }));
  }, []);

  const filteredEntries = useMemo(() => {
    const base = PLATFORM_REGISTRY.filter((entry) => {
      if (activeCategory !== "all" && entry.category !== activeCategory) return false;
      return matchesSearch(entry, query);
    });

    if (!query.trim() && activeCategory === "all" && !showAll) {
      const prioritySet = new Set(INITIAL_GRID_IDS);
      const priorityItems = INITIAL_GRID_IDS.map((id) => base.find((e) => e.id === id)).filter(
        (e): e is PlatformRegistryEntry => Boolean(e)
      );
      if (priorityItems.length >= 12) return priorityItems;
      return [...priorityItems, ...base.filter((e) => !prioritySet.has(e.id))].slice(0, 16);
    }

    return showAll || query.trim() || activeCategory !== "all" ? base : base.slice(0, 16);
  }, [activeCategory, query, showAll]);

  const totalMatches = useMemo(
    () =>
      PLATFORM_REGISTRY.filter(
        (entry) =>
          (activeCategory === "all" || entry.category === activeCategory) &&
          matchesSearch(entry, query)
      ).length,
    [activeCategory, query]
  );

  return (
    <div id="platforms" className="scroll-mt-20">
      {/* 1. Popular Platform Shortcuts */}
      <section
        aria-labelledby="featured-platforms-heading"
        className="border-t border-b border-zinc-200/80 bg-zinc-50/70 py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
                Featured Platforms
              </p>
              <h2
                id="featured-platforms-heading"
                className="mt-1 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl"
              >
                Start with a familiar platform.
              </h2>
            </div>
            <Link
              href="/platforms"
              className="inline-flex items-center gap-1 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              Browse all {PLATFORM_REGISTRY.length} templates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {featuredShortcuts.map((item) => (
              <Link
                key={item.id}
                href={item.route}
                onClick={() => trackOutboundTemplateClick("homepage_featured_shortcut", item.id)}
                className="group flex items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-2.5 transition-colors hover:border-violet-300 hover:bg-violet-50/30"
              >
                <PlatformLogo platform={item.id} size={28} withContainer decorative />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold text-zinc-900 group-hover:text-violet-700">
                    {item.name}
                  </div>
                  <div className="truncate text-[11px] text-zinc-500">
                    {CATEGORY_LABELS[item.category]}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Searchable Platform Discovery */}
      <section
        id="platform-discovery"
        aria-labelledby="platform-discovery-heading"
        className="scroll-mt-20 border-b border-zinc-200/80 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
                EXPLORE THE ECOSYSTEM
              </p>
              <h2
                id="platform-discovery-heading"
                className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              >
                Find the perfect starting point.
              </h2>
              <p className="text-[15px] leading-relaxed text-zinc-600 sm:text-[16px]">
                Explore platform-inspired interface templates across review, messaging, social
                media, e-commerce and other supported categories.
              </p>
            </div>

            {/* Prominent Search Input */}
            <div className="w-full lg:max-w-md">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search platforms, templates and tools..."
                  aria-label="Search platforms, templates and tools"
                  className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 pl-10 pr-20 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-600/20"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear platform search"
                    className="absolute right-3 rounded-md p-1 text-zinc-400 hover:bg-zinc-200/70 hover:text-zinc-700"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="pointer-events-none absolute right-3 hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 sm:inline-block">
                    {PLATFORM_REGISTRY.length} tools
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Horizontal Scrollable Category Tabs */}
          <div
            role="tablist"
            aria-label="Platform categories"
            className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === "all"
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
              }`}
            >
              <span>All Platforms</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  activeCategory === "all" ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {PLATFORM_REGISTRY.length}
              </span>
            </button>

            {categoryTabs.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-violet-300 hover:text-violet-700"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] ${
                      isSelected ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}

            <Link
              href="/ai-generator"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50/70 px-3.5 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-100/70"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI Generator
            </Link>
          </div>

          {/* Results Grid or Empty State */}
          {filteredEntries.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-10 text-center space-y-3">
              <p className="text-base font-semibold text-zinc-900">
                No platforms matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-sm text-zinc-600">
                Try another search like &ldquo;Google&rdquo;, &ldquo;gpay&rdquo;,
                &ldquo;WhatsApp&rdquo;, or reset filters.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("all");
                  }}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                >
                  Reset filters
                </button>
                <Link
                  href="/contact"
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-300"
                >
                  Request a platform
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredEntries.map((entry) => (
                <Link
                  key={entry.id}
                  href={entry.route}
                  onClick={() => trackOutboundTemplateClick("homepage_platform_grid", entry.id)}
                  className="group flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-4 transition-colors hover:border-violet-300 hover:bg-zinc-50/60"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="shrink-0">
                      <PlatformLogo platform={entry.id} size={36} withContainer decorative />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-[15px] font-semibold text-zinc-950 group-hover:text-violet-700">
                          {entry.name}
                        </h3>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-violet-700"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 line-clamp-2">
                        {entry.summary}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-[11px]">
                    <span className="font-medium text-zinc-500">
                      {CATEGORY_LABELS[entry.category]}
                    </span>
                    <span className="font-medium text-violet-700 opacity-0 transition-opacity group-hover:opacity-100">
                      Open template
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Expand / Full Directory Action Row + Crawlable Category Directory Links */}
          <div className="mt-8 flex flex-col gap-5 border-t border-zinc-200/80 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {!query.trim() && activeCategory === "all" && totalMatches > filteredEntries.length && (
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-violet-300 hover:bg-violet-50/40 cursor-pointer"
                  >
                    Show all {totalMatches} platforms
                    <ChevronDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  </button>
                )}
                {showAll && !query.trim() && activeCategory === "all" && (
                  <button
                    type="button"
                    onClick={() => setShowAll(false)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                  >
                    Show curated view (16)
                  </button>
                )}
                <Link
                  href="/platforms"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  View All Platforms
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-xs text-zinc-500">
                Showing {filteredEntries.length} of {totalMatches} matching interfaces
              </p>
            </div>

            {/* Crawlable Category Directory Links */}
            <nav aria-label="Platform category directories" className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-zinc-500 mr-1">Browse hubs:</span>
              {CATEGORY_DIRECTORIES.map((dir) => (
                <Link
                  key={dir.slug}
                  href={`/platforms/${dir.slug}`}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-violet-300 hover:text-violet-700"
                >
                  {dir.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
};
