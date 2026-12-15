"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, CornerDownLeft } from "lucide-react";

export interface EditorialHubItem {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  lastUpdated?: string;
  readTime: string;
  featured?: boolean;
  tags?: string[];
  coverImage?: string;
  author: {
    name: string;
    role: string;
  };
  relatedTools: { name: string; href: string; slug?: string }[];
}

const SEARCH_ALIAS_EXPANSIONS: Record<string, string[]> = {
  twitter: ["x", "tweet"],
  x: ["twitter"],
  insta: ["instagram"],
  ig: ["instagram"],
  "ms teams": ["microsoft teams", "teams"],
  teams: ["microsoft teams"],
  bsky: ["bluesky"],
  a11y: ["wcag", "accessibility", "contrast"],
  wcag: ["accessibility", "aoda", "contrast"],
  ftc: ["compliance", "fake reviews", "legal"],
  ecom: ["ecommerce", "e-commerce", "amazon", "shopify", "temu", "shein"],
  chat: ["messaging", "whatsapp", "signal", "slack", "imessage", "discord"],
};

function fuzzySubsequenceScore(haystack: string, needle: string): number {
  let hi = 0;
  let ni = 0;
  while (hi < haystack.length && ni < needle.length) {
    if (haystack[hi] === needle[ni]) ni++;
    hi++;
  }
  return ni === needle.length ? 1 : 0;
}

export function matchesEditorialQuery(item: EditorialHubItem, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const haystack = [
    item.title,
    item.description,
    item.category,
    ...(item.tags ?? []),
    ...item.relatedTools.map((t) => `${t.name} ${t.slug ?? ""} ${t.href}`),
  ]
    .join(" ")
    .toLowerCase();

  const terms = q.split(/\s+/).filter(Boolean);
  const expanded = [q, ...(SEARCH_ALIAS_EXPANSIONS[q] ?? [])];

  if (expanded.some((term) => haystack.includes(term))) return true;
  if (terms.every((t) => haystack.includes(t) || (SEARCH_ALIAS_EXPANSIONS[t] ?? []).some((a) => haystack.includes(a)))) {
    return true;
  }
  if (q.length >= 4 && fuzzySubsequenceScore(haystack, q) > 0) return true;
  return false;
}

interface ArticleSearchProps {
  query: string;
  onQueryChange: (next: string) => void;
  items: EditorialHubItem[];
  suggestions?: string[];
}

export const ArticleSearch: React.FC<ArticleSearchProps> = ({
  query,
  onQueryChange,
  items,
  suggestions = ["WCAG", "Mobile Chat", "Pinterest", "FTC Compliance", "Glassdoor", "Amazon"],
}) => {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const quickMatches = query.trim()
    ? items.filter((item) => matchesEditorialQuery(item, query)).slice(0, 6)
    : [];

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      onQueryChange("");
      setFocused(false);
      inputRef.current?.blur();
      return;
    }
    if (!quickMatches.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % quickMatches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + quickMatches.length) % quickMatches.length);
    } else if (e.key === "Enter" && focused && quickMatches[activeIndex]) {
      e.preventDefault();
      router.push(quickMatches[activeIndex].href);
    }
  };

  return (
    <div className="relative w-full max-w-xl">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 160)}
          onKeyDown={handleKeyDown}
          onChange={(e) => {
            onQueryChange(e.target.value);
            setActiveIndex(0);
          }}
          placeholder="Search articles, platforms and guides..."
          aria-label="Search articles, platforms and guides"
          className="w-full h-11 pl-10 pr-20 rounded-xl border border-[#E4E4E7] bg-white text-sm text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-colors"
        />

        <div className="absolute right-2.5 flex items-center gap-1.5">
          {query ? (
            <button
              type="button"
              onClick={() => {
                onQueryChange("");
                inputRef.current?.focus();
              }}
              aria-label="Clear article search"
              className="p-1 rounded-md text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-[#E4E4E7] bg-[#FAFAFA] text-[11px] font-medium text-[#71717A]">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-medium text-[#71717A] mr-1">Popular:</span>
        {suggestions.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onQueryChange(tag)}
            className="px-2 py-0.5 rounded-md text-[11.5px] font-medium text-[#52525B] bg-[#F4F4F5] hover:bg-[#EDE9FE] hover:text-[#7C3AED] transition-colors cursor-pointer"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Command Palette Quick Jump Results when focused + typing */}
      {focused && query.trim().length > 0 && quickMatches.length > 0 && (
        <div
          role="listbox"
          aria-label="Matching guides and articles"
          className="absolute left-0 right-0 top-12 z-30 rounded-xl border border-[#E4E4E7] bg-white shadow-lg p-1.5 space-y-0.5"
        >
          {quickMatches.map((match, idx) => (
            <button
              key={match.slug}
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              onMouseDown={(e) => {
                e.preventDefault();
                router.push(match.href);
              }}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-3 transition-colors ${
                idx === activeIndex ? "bg-[#F5F3FF] text-[#18181B]" : "hover:bg-[#FAFAFA]"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#18181B] truncate">{match.title}</div>
                <div className="text-[11px] text-[#71717A] truncate">
                  {match.category} · {match.readTime}
                </div>
              </div>
              <CornerDownLeft className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
