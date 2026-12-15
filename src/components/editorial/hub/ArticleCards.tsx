import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { ArticleCover } from "@/components/editorial/ArticleCover";
import type { EditorialHubItem } from "./ArticleSearch";

export const FeaturedArticle: React.FC<{ item: EditorialHubItem }> = ({ item }) => {
  return (
    <article className="group border-b border-[#E4E4E7] pb-10 sm:pb-12">
      <Link
        href={item.href}
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl"
      >
        {/* 55-60% Cover Visual Left */}
        <div className="lg:col-span-7 overflow-hidden rounded-xl">
          <ArticleCover
            slug={item.slug}
            title={item.title}
            category={item.category}
            className="transition-transform duration-300 group-hover:scale-[1.015]"
          />
        </div>

        {/* 40-45% Editorial Copy Right */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#71717A]">
            <span className="font-semibold text-[#7C3AED] uppercase tracking-wider">
              {item.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {item.publishedAt}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#18181B] group-hover:text-[#7C3AED] tracking-[-0.02em] leading-[1.18] transition-colors">
            {item.title}
          </h2>

          <p className="text-sm sm:text-base text-[#52525B] leading-[1.65]">
            {item.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#71717A] flex items-center gap-2">
              <span className="font-medium text-[#18181B]">{item.author.name}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {item.readTime}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] group-hover:translate-x-0.5 transition-transform">
              <span>Read article</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export const ArticleCard: React.FC<{ item: EditorialHubItem }> = ({ item }) => {
  return (
    <article className="group flex flex-col">
      <Link
        href={item.href}
        className="flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl"
      >
        <div className="overflow-hidden rounded-xl mb-4">
          <ArticleCover
            slug={item.slug}
            title={item.title}
            category={item.category}
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-[#71717A] mb-2">
          <span className="font-medium text-[#7C3AED]">{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>{item.readTime}</span>
        </div>

        <h3 className="text-lg sm:text-[19px] font-semibold text-[#18181B] group-hover:text-[#7C3AED] tracking-[-0.015em] leading-[1.35] transition-colors mb-2">
          {item.title}
        </h3>

        <p className="text-sm text-[#52525B] leading-[1.6] line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>

        <div className="pt-3 border-t border-[#E4E4E7] flex items-center justify-between text-xs text-[#71717A]">
          <span className="truncate">
            {item.author.name} · {item.publishedAt}
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
        </div>
      </Link>
    </article>
  );
};
