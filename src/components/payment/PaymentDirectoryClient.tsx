"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { Search, X, ChevronRight, Globe, ShieldAlert } from "lucide-react";

export interface PaymentPlatformInfo {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  badge?: string;
  accent: string;
  hoverGlow: string;
  region?: string;
  regionGroup: "au" | "cn" | "americas" | "europe" | "nordics_mea" | "south_asia";
  isScamWarningRail?: boolean;
}

const REGION_TABS: { key: "all" | PaymentPlatformInfo["regionGroup"]; label: string }[] = [
  { key: "all", label: "All Apps" },
  { key: "au", label: "🇦🇺 Australia" },
  { key: "cn", label: "🇨🇳 China & Travel" },
  { key: "americas", label: "🇺🇸 Americas" },
  { key: "europe", label: "🇪🇺 Europe" },
  { key: "nordics_mea", label: "🌍 Nordics & MEA" },
  { key: "south_asia", label: "🇮🇳 India & Nepal" },
];

export function PaymentDirectoryClient({
  platforms,
}: {
  platforms: PaymentPlatformInfo[];
}) {
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<"all" | PaymentPlatformInfo["regionGroup"]>("all");

  const filteredPlatforms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return platforms.filter((p) => {
      const matchesRegion = regionFilter === "all" || p.regionGroup === regionFilter;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.region || "").toLowerCase().includes(q) ||
        (p.badge || "").toLowerCase().includes(q)
      );
    });
  }, [platforms, query, regionFilter]);

  return (
    <div className="mb-16">
      {/* Live Search & Region Filters */}
      <div className="mb-8 rounded-2xl bg-[#111827] border border-[#1E293B] p-4 sm:p-5 space-y-4 shadow-lg">
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PayID, Afterpay, Zip, Alipay, WeChat Pay, Stripe, Venmo..."
              aria-label="Search payment platforms"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#0B0F14] border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear payment search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>
          <div className="text-xs font-semibold text-slate-400 shrink-0 px-1">
            Showing <span className="text-blue-400 font-bold">{filteredPlatforms.length}</span> of{" "}
            {platforms.length} generators
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {REGION_TABS.map((tab) => {
            const active = regionFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRegionFilter(tab.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-blue-600 text-white border-blue-500 shadow-sm"
                    : "bg-[#0B0F14] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Prominent AU PayID Scam Notice when viewing All or AU */}
      {(regionFilter === "all" || regionFilter === "au") && !query && (
        <div className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-950/40 px-4 sm:px-5 py-3.5 flex items-start gap-3">
          <ShieldAlert size={18} className="text-rose-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed">
            <strong className="text-rose-200">Australia PayID &amp; Bank Notice:</strong>{" "}
            Fake PayID &amp; Osko screenshots are a known scam risk. All Australian bank transfer mockups embed an unmistakable{" "}
            <strong>SIMULATED BANK MOCKUP</strong> banner inside every preview and export.
          </p>
        </div>
      )}

      {/* Platforms Grid */}
      {filteredPlatforms.length === 0 ? (
        <div className="rounded-2xl border border-[#1E293B] bg-[#111827] p-10 text-center">
          <p className="text-base font-bold text-white">No matching payment apps found</p>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Try searching &ldquo;PayID&rdquo;, &ldquo;Afterpay&rdquo;, &ldquo;Alipay&rdquo;, &ldquo;Stripe&rdquo;, or reset filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRegionFilter("all");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredPlatforms.map((platform) => (
            <Link
              key={platform.slug}
              href={`/payment/${platform.slug}`}
              id={`payment-platform-link-${platform.slug}`}
              className="group block relative rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-blue-500/40 transition-all duration-300 overflow-hidden"
              style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${platform.hoverGlow} 0%, transparent 60%)`,
                }}
              />

              <div className="p-5 relative z-10 flex flex-col h-full min-h-[205px] justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <PlatformLogo
                        platform={platform.slug}
                        size={42}
                        theme="dark"
                        withContainer
                        decorative
                      />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {platform.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border ${
                            platform.isScamWarningRail
                              ? "text-rose-300 bg-rose-500/15 border-rose-500/30"
                              : "text-blue-400 bg-blue-500/10 border-blue-500/20"
                          }`}
                        >
                          {platform.badge}
                        </span>
                      )}
                      {platform.region && (
                        <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-0.5">
                          <Globe size={9} />
                          {platform.region}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors leading-tight mb-1">
                    {platform.name}
                  </h3>
                  <p className="text-xs text-blue-400/90 font-semibold mb-2">{platform.subtitle}</p>
                  <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-2">
                    {platform.description}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-blue-400 mt-4 group-hover:text-blue-300 transition-colors">
                  <span>Generate Mockup</span>
                  <ChevronRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
