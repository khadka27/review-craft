"use client";

import React, { useMemo, useState } from "react";
import { Search, Star, Clock, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { CATEGORY_LABELS, PLATFORM_REGISTRY } from "@/config/platforms";
import type { PlatformCategory, PlatformRegistryEntry } from "@/types/platform";

interface PlatformSidebarProps {
  selectedPlatformId: string;
  favorites: string[];
  recentIds: string[];
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onSelectPlatform: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as PlatformCategory[];

export const PlatformSidebar: React.FC<PlatformSidebarProps> = ({
  selectedPlatformId,
  favorites,
  recentIds,
  collapsed = false,
  onToggleCollapse,
  onSelectPlatform,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<PlatformCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLATFORM_REGISTRY.filter((entry) => {
      if (activeCategory !== "all" && entry.category !== activeCategory) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.id.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const recentEntries = useMemo(
    () =>
      recentIds
        .map((id) => PLATFORM_REGISTRY.find((p) => p.id === id))
        .filter((p): p is PlatformRegistryEntry => Boolean(p))
        .slice(0, 4),
    [recentIds]
  );

  if (collapsed) {
    return (
      <aside className="h-full flex flex-col items-center py-3 px-1.5 border-r border-slate-200 bg-white w-12 shrink-0">
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand platform sidebar"
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}
      </aside>
    );
  }

  return (
    <aside className="h-full flex flex-col border-r border-slate-200 bg-white overflow-hidden">
      <div className="p-3 border-b border-slate-100 flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Platforms ({PLATFORM_REGISTRY.length})
        </span>
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse platform sidebar"
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search */}
      <div className="p-3 space-y-2 border-b border-slate-100">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search platforms…"
            aria-label="Search platforms"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <select
          aria-label="Filter by category"
          value={activeCategory}
          onChange={(e) => setActiveCategory(e.target.value as PlatformCategory | "all")}
          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
        >
          <option value="all">All Categories ({PLATFORM_REGISTRY.length})</option>
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4">
        {favorites.length > 0 && !query && (
          <div>
            <div className="px-2 pb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-600">
              <Star className="w-3 h-3 fill-amber-500" />
              <span>Favorites</span>
            </div>
            <div className="space-y-0.5">
              {PLATFORM_REGISTRY.filter((p) => favorites.includes(p.id)).map((entry) => (
                <PlatformRow
                  key={`fav-${entry.id}`}
                  entry={entry}
                  selected={entry.id === selectedPlatformId}
                  isFavorite={true}
                  onSelect={onSelectPlatform}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </div>
        )}

        {recentEntries.length > 0 && !query && (
          <div>
            <div className="px-2 pb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Clock className="w-3 h-3" />
              <span>Recently Used</span>
            </div>
            <div className="space-y-0.5">
              {recentEntries.map((entry) => (
                <PlatformRow
                  key={`recent-${entry.id}`}
                  entry={entry}
                  selected={entry.id === selectedPlatformId}
                  isFavorite={favorites.includes(entry.id)}
                  onSelect={onSelectPlatform}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            All Results ({filtered.length})
          </div>
          <div className="space-y-0.5">
            {filtered.map((entry) => (
              <PlatformRow
                key={entry.id}
                entry={entry}
                selected={entry.id === selectedPlatformId}
                isFavorite={favorites.includes(entry.id)}
                onSelect={onSelectPlatform}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

function PlatformRow({
  entry,
  selected,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: {
  entry: PlatformRegistryEntry;
  selected: boolean;
  isFavorite: boolean;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  return (
    <div
      className={`group flex items-center justify-between rounded-lg px-2 py-1.5 text-xs transition-colors ${
        selected
          ? "bg-indigo-50 text-indigo-700 font-semibold"
          : "text-slate-700 hover:bg-slate-50"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(entry.id)}
        className="flex-1 text-left truncate pr-2 py-0.5"
      >
        <div className="truncate">{entry.name}</div>
        <div className="text-[10px] text-slate-400 font-normal truncate">
          {CATEGORY_LABELS[entry.category]}
        </div>
      </button>
      <button
        type="button"
        onClick={() => onToggleFavorite(entry.id)}
        aria-label={isFavorite ? `Unfavorite ${entry.name}` : `Favorite ${entry.name}`}
        className={`p-1 rounded hover:bg-slate-200/60 ${
          isFavorite ? "opacity-100 text-amber-500" : "opacity-0 group-hover:opacity-100 text-slate-400"
        }`}
      >
        <Star className={`w-3.5 h-3.5 ${isFavorite ? "fill-amber-400" : ""}`} />
      </button>
    </div>
  );
}
