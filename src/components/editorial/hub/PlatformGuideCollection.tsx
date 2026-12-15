import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PLATFORM_REGISTRY } from "@/config/platforms";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import type { EditorialHubItem } from "./ArticleSearch";

interface PlatformGuideCollectionProps {
  items: EditorialHubItem[];
  onFilterPlatform?: (platformName: string) => void;
}

export const PlatformGuideCollection: React.FC<PlatformGuideCollectionProps> = ({
  items,
  onFilterPlatform,
}) => {
  // Derive real collections dynamically from PLATFORM_REGISTRY only where actual published content exists
  const collections = PLATFORM_REGISTRY.map((entry) => {
    const cleanId = entry.id.replace(/^chat-/, "").replace(/^payment-/, "");
    const cleanName = entry.name.replace(/\s+(Chat|Sandbox)$/i, "");
    const matching = items.filter((item) => {
      const hay = [
        item.title,
        item.description,
        ...(item.tags ?? []),
        ...item.relatedTools.map((t) => `${t.href} ${t.slug ?? ""} ${t.name}`),
      ]
        .join(" ")
        .toLowerCase();
      return (
        item.relatedTools.some(
          (t) =>
            t.href === entry.route ||
            t.slug === cleanId ||
            t.slug === entry.id
        ) ||
        (cleanName.length >= 3 && hay.includes(cleanName.toLowerCase()))
      );
    });
    return {
      entry,
      cleanName,
      count: matching.length,
      topArticle: matching[0],
    };
  })
    .filter((c) => c.count > 0 && c.topArticle)
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  if (collections.length === 0) return null;

  return (
    <section aria-labelledby="platform-collections-heading" className="pt-12 border-t border-[#E4E4E7]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-1">
            Platform Guides
          </p>
          <h2
            id="platform-collections-heading"
            className="text-2xl sm:text-[28px] font-bold text-[#18181B] tracking-tight"
          >
            Guides by Platform
          </h2>
          <p className="text-sm text-[#52525B] mt-1">
            Browse documentation and prototyping walkthroughs mapped directly from published articles.
          </p>
        </div>

        <Link
          href="/platforms"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] shrink-0"
        >
          <span>Explore all categories</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {collections.map(({ entry, cleanName, count, topArticle }) => (
          <div
            key={entry.id}
            className="rounded-xl border border-[#E4E4E7] bg-white p-4 hover:border-[#7C3AED]/60 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <PlatformLogo
                platform={entry.id}
                size={32}
                theme="light"
                withContainer
                decorative
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={entry.route}
                    className="text-sm font-semibold text-[#18181B] hover:text-[#7C3AED] truncate transition-colors"
                  >
                    {cleanName}
                  </Link>
                  <span className="text-[11px] font-medium text-[#71717A] tabular-nums shrink-0">
                    {count} {count === 1 ? "guide" : "guides"}
                  </span>
                </div>
                <p className="text-xs text-[#52525B] line-clamp-2 mt-1 leading-relaxed">
                  {entry.summary}
                </p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#F4F4F5] flex items-center justify-between text-xs">
              {onFilterPlatform ? (
                <button
                  type="button"
                  onClick={() => onFilterPlatform(cleanName)}
                  className="font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Filter guides</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link
                  href={topArticle!.href}
                  className="font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1"
                >
                  <span>Explore guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}

              <Link
                href={entry.route}
                className="text-[#71717A] hover:text-[#18181B] font-medium transition-colors"
              >
                Open tool
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
