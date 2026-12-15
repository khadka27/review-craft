"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, Sparkles, X } from "lucide-react";
import { CATEGORY_LABELS, PLATFORM_REGISTRY } from "@/config/platforms";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

export interface SelectablePlatformItem {
  id: string;
  name: string;
  categoryLabel: string;
  keywords: string[];
  hasBrandLogo: boolean;
}

const SEARCH_ALIASES: Record<string, string[]> = {
  google: ["google maps", "gbp", "google business", "local guide"],
  "google-au": ["google australia", "au"],
  twitter: ["x", "tweet", "tweets"],
  "chat-x-dm": ["x dm", "twitter dm", "x chat"],
  instagram: ["ig", "insta"],
  "chat-instagram": ["ig dm", "insta dm"],
  facebook: ["fb"],
  "chat-messenger": ["fb messenger", "meta messenger"],
  "chat-whatsapp": ["wa", "whats app"],
  "chat-telegram": ["tg"],
  "chat-discord": ["disc"],
  "chat-microsoft-teams": ["ms teams", "teams", "msteams"],
  "chat-snapchat": ["snap"],
  snapchat: ["snap"],
  bluesky: ["bsky"],
  "product-hunt": ["ph", "producthunt"],
  "reviews-io": ["reviewsio"],
  "payment-googlepay": ["gpay", "google pay"],
  "payment-phonepay": ["phonepe", "phone pay"],
  "payment-paytm": ["paytm"],
  youtube: ["yt"],
  linkedin: ["li"],
  tiktok: ["tt"],
  airbnb: ["abnb"],
  tripadvisor: ["ta"],
};

function boundedEditDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[] = Array.from({ length: cols }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prevDiag = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prevDiag + cost);
      prevDiag = temp;
    }
  }
  return dp[cols - 1] ?? 3;
}

function isFuzzyMatch(query: string, item: SelectablePlatformItem): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const haystack = [item.name.toLowerCase(), item.id.toLowerCase(), item.categoryLabel.toLowerCase(), ...item.keywords];
  if (haystack.some((token) => token.includes(q))) {
    return true;
  }

  // Typo tolerance against words >= 4 chars
  if (q.length >= 4) {
    const words = haystack.flatMap((h) => h.split(/[\s/-]+/)).filter((w) => w.length >= 3);
    if (words.some((word) => boundedEditDistance(q, word.slice(0, q.length + 1)) <= 2)) {
      return true;
    }
  }

  // Ordered subsequence fallback
  const target = item.name.toLowerCase();
  let qi = 0;
  for (let i = 0; i < target.length && qi < q.length; i++) {
    if (target[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

export const ALL_CONTACT_PLATFORMS: SelectablePlatformItem[] = [
  ...PLATFORM_REGISTRY.map((entry) => ({
    id: entry.id,
    name: entry.name,
    categoryLabel: CATEGORY_LABELS[entry.category] ?? entry.category,
    keywords: SEARCH_ALIASES[entry.id] ?? [],
    hasBrandLogo: true,
  })),
  {
    id: "ai-generator",
    name: "AI Review Content Generator",
    categoryLabel: "AI Tools",
    keywords: ["ai", "writer", "copy generator"],
    hasBrandLogo: false,
  },
  {
    id: "star-rating-tool",
    name: "Star Rating Component Generator",
    categoryLabel: "UI Design Utilities",
    keywords: ["stars", "rating component", "a11y", "accessibility"],
    hasBrandLogo: false,
  },
  {
    id: "other-not-listed",
    name: "Other or Not Listed",
    categoryLabel: "General / Custom",
    keywords: ["other", "custom", "not listed", "website", "app"],
    hasBrandLogo: false,
  },
];

interface PlatformSearchSelectProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (platformId: string, platformName: string) => void;
  helperText?: string;
}

export const PlatformSearchSelect: React.FC<PlatformSearchSelectProps> = ({
  id = "contact-platform-select",
  label = "Related platform (optional)",
  value,
  onChange,
  helperText,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const selectedItem = useMemo(
    () => ALL_CONTACT_PLATFORMS.find((p) => p.id === value) ?? null,
    [value]
  );

  const filtered = useMemo(() => {
    const matches = ALL_CONTACT_PLATFORMS.filter((item) => isFuzzyMatch(query, item));
    return matches;
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => searchInputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleOutside);
    }
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const handleSelect = (item: SelectablePlatformItem) => {
    onChange(item.id, item.name);
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filtered[activeIndex];
      if (target) handleSelect(target);
    }
  };

  return (
    <div ref={rootRef} className="relative space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[13px] font-medium text-zinc-900 sm:text-sm"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
          className="flex h-11 sm:h-12 w-full items-center justify-between gap-2 rounded-[10px] border border-zinc-200 bg-white px-3.5 text-left text-sm text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-1"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            {selectedItem ? (
              <>
                {selectedItem.hasBrandLogo ? (
                  <PlatformLogo platform={selectedItem.id} size={20} decorative />
                ) : (
                  <Sparkles className="h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                )}
                <span className="truncate font-medium text-zinc-900">{selectedItem.name}</span>
                <span className="hidden sm:inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-600">
                  {selectedItem.categoryLabel}
                </span>
              </>
            ) : (
              <span className="truncate text-zinc-400">
                Select a platform, tool, or choose &ldquo;Other&rdquo;...
              </span>
            )}
          </span>

          <span className="flex items-center gap-1 shrink-0">
            {selectedItem && (
              <span
                role="button"
                tabIndex={-1}
                aria-label="Clear selected platform"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange("", "");
                }}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
            <ChevronDown
              className={`h-4 w-4 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      {open && (
        <div
          className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl"
          onKeyDown={handleKeyDown}
        >
          <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50/70 px-3 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all 117+ platforms, aliases (e.g. gpay, ig, bsky)..."
              aria-label="Search platforms"
              className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear platform search"
                className="rounded p-0.5 text-zinc-400 hover:text-zinc-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <ul
            id={listboxId}
            role="listbox"
            aria-label="Supported platforms"
            className="max-h-64 overflow-y-auto py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-4 py-6 text-center space-y-2.5">
                <p className="text-sm text-zinc-600">
                  No matching platform found for &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const other = ALL_CONTACT_PLATFORMS.find((p) => p.id === "other-not-listed");
                    if (other) handleSelect(other);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-900 hover:border-violet-300 hover:bg-violet-50/60"
                >
                  Use &ldquo;Other or Not Listed&rdquo;
                </button>
              </li>
            ) : (
              filtered.map((item, idx) => {
                const isSelected = item.id === value;
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={item.id}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-sm transition-colors ${
                      isActive ? "bg-violet-50/90 text-zinc-950" : "text-zinc-800 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {item.hasBrandLogo ? (
                        <PlatformLogo platform={item.id} size={20} decorative />
                      ) : (
                        <Sparkles className="h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                      )}
                      <span className="truncate font-medium">{item.name}</span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-medium text-zinc-500">
                        {item.categoryLabel}
                      </span>
                      {isSelected && (
                        <Check className="h-4 w-4 text-violet-700" aria-hidden="true" />
                      )}
                    </span>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

      {helperText && <p className="text-xs text-zinc-500">{helperText}</p>}
    </div>
  );
};
