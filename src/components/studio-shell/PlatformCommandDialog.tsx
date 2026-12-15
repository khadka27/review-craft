"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, ArrowRight, Clock, Sparkles, AlertTriangle } from "lucide-react";
import { CATEGORY_LABELS, PLATFORM_REGISTRY } from "@/config/platforms";
import type { PlatformCategory, PlatformRegistryEntry } from "@/types/platform";
import { COMMAND_CATEGORY_TABS, POPULAR_PLATFORM_IDS } from "./tokens";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

interface PlatformCommandDialogProps {
  open: boolean;
  currentPlatformId: string;
  recentIds?: string[];
  hasUnsavedChanges?: boolean;
  onClose: () => void;
  onSelectPlatform: (entry: PlatformRegistryEntry) => void;
}

const SEARCH_ALIASES: Record<string, string[]> = {
  twitter: ["x", "tweet", "x dm"],
  instagram: ["insta", "ig"],
  "microsoft-teams": ["ms teams", "teams", "msteams"],
  "chat-microsoft-teams": ["ms teams", "teams", "msteams"],
  bluesky: ["bsky"],
  snapchat: ["snap"],
  "chat-snapchat": ["snap"],
  "product-hunt": ["ph", "producthunt"],
  "reviews-io": ["reviewsio"],
  googlepay: ["gpay"],
  "payment-googlepay": ["gpay"],
};

export const PlatformCommandDialog: React.FC<PlatformCommandDialogProps> = ({
  open,
  currentPlatformId,
  recentIds = [],
  hasUnsavedChanges = false,
  onClose,
  onSelectPlatform,
}) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PlatformCategory | "all">("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pendingEntry, setPendingEntry] = useState<PlatformRegistryEntry | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setPendingEntry(null);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLATFORM_REGISTRY.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      const aliases = SEARCH_ALIASES[item.id] ?? [];
      return (
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        CATEGORY_LABELS[item.category].toLowerCase().includes(q) ||
        aliases.some((alias) => alias.includes(q) || q.includes(alias))
      );
    });
  }, [query, category]);

  const recentItems = useMemo(
    () =>
      recentIds
        .map((id) => PLATFORM_REGISTRY.find((p) => p.id === id))
        .filter((p): p is PlatformRegistryEntry => Boolean(p))
        .slice(0, 4),
    [recentIds]
  );

  const popularItems = useMemo(
    () =>
      POPULAR_PLATFORM_IDS.map((id) => PLATFORM_REGISTRY.find((p) => p.id === id)).filter(
        (p): p is PlatformRegistryEntry => Boolean(p)
      ),
    []
  );

  const visibleList = useMemo(() => {
    if (query.trim() || category !== "all") return filtered;
    const seen = new Set<string>();
    const combined: PlatformRegistryEntry[] = [];
    for (const item of [...recentItems, ...popularItems, ...filtered]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, [query, category, filtered, recentItems, popularItems]);

  const trySelect = (entry: PlatformRegistryEntry) => {
    if (entry.id === currentPlatformId) {
      onClose();
      return;
    }
    if (hasUnsavedChanges) {
      setPendingEntry(entry);
      return;
    }
    onSelectPlatform(entry);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(visibleList.length - 1, 0)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && visibleList[activeIndex]) {
        e.preventDefault();
        trySelect(visibleList[activeIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Select platform template"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden text-[#111827]">
        {/* Search Input */}
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#E2E8F0]">
          <Search className="w-4 h-4 text-[#64748B] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search any platform (Google, WhatsApp, Discord, Shopify, Stripe…)"
            aria-label="Search platform templates"
            className="flex-1 text-sm text-[#111827] placeholder:text-[#64748B] focus:outline-none min-h-[32px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close platform switcher"
            className="p-1.5 rounded-lg text-[#64748B] hover:bg-slate-100 hover:text-[#111827] min-h-[34px] min-w-[34px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="px-3 py-2 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center gap-1.5 overflow-x-auto">
          {COMMAND_CATEGORY_TABS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                setActiveIndex(0);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors min-h-[30px] ${
                category === cat.id
                  ? "bg-[#059669] text-white"
                  : "bg-white text-[#64748B] border border-[#E2E8F0] hover:text-[#111827]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Unsaved Confirmation Strip if triggered */}
        {pendingEntry && (
          <div className="px-4 py-3 bg-amber-50 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Switch to <strong>{pendingEntry.name}</strong>? Current unsaved draft changes may be replaced.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPendingEntry(null)}
                className="px-2.5 py-1 rounded-md bg-white border border-amber-300 font-medium hover:bg-amber-100"
              >
                Keep editing
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = pendingEntry;
                  setPendingEntry(null);
                  onSelectPlatform(target);
                  onClose();
                }}
                className="px-2.5 py-1 rounded-md bg-[#059669] text-white font-semibold hover:bg-[#047857]"
              >
                Switch platform
              </button>
            </div>
          </div>
        )}

        {/* Platform Results List */}
        <div className="max-h-[56vh] overflow-y-auto p-2 space-y-1">
          {!query && category === "all" && (
            <div className="px-2.5 pt-1 pb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              {recentItems.length > 0 ? <Clock className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
              <span>{recentItems.length > 0 ? "Recent & Popular Platforms" : "Popular Platforms"}</span>
            </div>
          )}

          {visibleList.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64748B]">
              No platforms matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            visibleList.map((entry, idx) => {
              const isCurrent = entry.id === currentPlatformId;
              const isFocused = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => trySelect(entry)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors min-h-[48px] ${
                    isCurrent
                      ? "bg-[#ECFDF5] border border-[#059669]/30"
                      : isFocused
                        ? "bg-[#F4F5F7]"
                        : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <PlatformLogo
                      platform={entry.id}
                      size={32}
                      theme="light"
                      withContainer
                      decorative
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#111827] truncate">
                          {entry.name}
                        </span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-[#64748B] shrink-0">
                          {CATEGORY_LABELS[entry.category]}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] truncate mt-0.5">{entry.summary}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between text-[11px] text-[#64748B]">
          <span>Use ↑ ↓ keys and Enter to switch cleanly</span>
          <span>{visibleList.length} platforms shown</span>
        </div>
      </div>
    </div>
  );
};
