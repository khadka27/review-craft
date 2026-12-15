"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDownRight,
  Download,
  Monitor,
  Smartphone,
  Star,
  Check,
  Sparkles,
} from "lucide-react";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

interface CapabilityStat {
  label: string;
  value: string;
  detail: string;
}

interface PlatformCapabilitiesProps {
  stats: CapabilityStat[];
}

export const PlatformCapabilities: React.FC<PlatformCapabilitiesProps> = ({ stats }) => {
  return (
    <section aria-label="Platform capabilities overview" className="border-y border-[#E4E4E7] bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#18181B]">{stat.label}</div>
              <p className="text-xs text-[#71717A] leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

type ShowcaseMode = "reviews" | "messaging" | "social" | "ecommerce";

const SHOWCASE_TABS: Array<{ id: ShowcaseMode; label: string; platformId: string; href: string }> = [
  { id: "reviews", label: "Review Card", platformId: "google", href: "/platform/google" },
  { id: "messaging", label: "Messaging UI", platformId: "whatsapp", href: "/chat/whatsapp" },
  { id: "social", label: "Social Post", platformId: "threads", href: "/platform/threads" },
  { id: "ecommerce", label: "E-Commerce", platformId: "shein", href: "/platform/shein" },
];

export const AboutHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle architectural dot canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(#D4D4D8 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 pt-8 pb-14 sm:pt-12 sm:pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#71717A] mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-[#18181B] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#18181B]">About</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7C3AED]">
              ABOUT REVIEWCRAFT
            </p>

            <h1 className="text-[36px] sm:text-[50px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.06] text-[#18181B]">
              Great interfaces start with a better prototype.
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] leading-[1.65] max-w-xl">
              ReviewCraft is an independent, browser-based visual prototyping platform built to help designers, developers, educators, and product teams explore digital interfaces, customize UI components, and communicate ideas through interactive visual demonstrations.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
              >
                <span>Explore our tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#our-story"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4E7] bg-white hover:bg-[#FAFAFA] px-5 py-3 text-sm font-semibold text-[#18181B] transition-colors"
              >
                <span>Discover our story</span>
                <ArrowDownRight className="w-4 h-4 text-[#71717A]" />
              </a>
            </div>
          </div>

          {/* Right Product UI Composition */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-6 shadow-sm">
              {/* Top Editor Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E4E4E7]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E4E4E7]" />
                  <span className="text-xs font-semibold text-[#18181B] ml-1">
                    ReviewCraft Studio · Live Canvas
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#52525B]">
                  <span className="inline-flex items-center gap-1 rounded-md border border-[#E4E4E7] bg-white px-2 py-0.5">
                    <Smartphone className="w-3 h-3 text-[#7C3AED]" /> 390px
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-[#E4E4E7] bg-white px-2 py-0.5">
                    PNG / WebP
                  </span>
                </div>
              </div>

              {/* Multi-Component Interface Composition */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
                {/* Google-Style Sample Review Card */}
                <div className="sm:col-span-7 space-y-3">
                  <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <PlatformLogo platform="google" size={24} theme="light" withContainer decorative />
                        <div>
                          <div className="text-xs font-semibold text-[#18181B]">Maya Lin · Sample</div>
                          <div className="text-[11px] text-[#71717A]">Local Guide UI · Prototype</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[#F4F4F5] text-[#52525B]">
                        Sample
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars sample">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      &ldquo;Clean spacing and accessible star contrast across narrow 390px drawers.&rdquo;
                    </p>
                  </div>

                  {/* Compact Typography & Control Chips */}
                  <div className="rounded-xl border border-[#E4E4E7] bg-white p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <PlatformLogo platform="shein" size={24} theme="light" withContainer decorative />
                      <div className="text-xs">
                        <div className="font-semibold text-[#18181B]">Apparel Fit Gauge</div>
                        <div className="text-[11px] text-[#71717A]">True to Size · SKU Specs</div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-[#F5F3FF] text-[#7C3AED] text-[11px] font-semibold">
                      16:10 · 2× PNG
                    </span>
                  </div>
                </div>

                {/* Mobile Chat Preview Mini Frame */}
                <div className="sm:col-span-5 rounded-xl border border-[#E4E4E7] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-[#F4F4F5]">
                    <div className="flex items-center gap-2">
                      <PlatformLogo platform="whatsapp" size={20} theme="light" decorative />
                      <span className="text-xs font-semibold text-[#18181B]">Mobile Chat UI</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div className="space-y-1.5 text-[11px]">
                    <div className="rounded-lg bg-[#F4F4F5] px-2.5 py-1.5 text-[#18181B] w-[86%]">
                      Checked safe-area clearance on 390px!
                    </div>
                    <div className="rounded-lg bg-[#7C3AED] px-2.5 py-1.5 text-white w-[84%] ml-auto">
                      Exporting light &amp; dark PNG specs now.
                    </div>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-[10px] text-[#71717A]">
                    <span>Fictional preview</span>
                    <span className="font-medium text-[#7C3AED]">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseMode>("reviews");
  const [viewport, setViewport] = useState<"mobile" | "desktop">("desktop");
  const [rating, setRating] = useState(5);

  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  return (
    <section aria-labelledby="product-showcase-heading" className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20">
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
          THE WORKSPACE
        </p>
        <h2
          id="product-showcase-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]"
        >
          Built around live visual feedback, not static templates.
        </h2>
        <p className="mt-3 text-base text-[#52525B] leading-relaxed">
          Switch interfaces, tune sample parameters, toggle mobile or desktop viewports, and export clean visuals from one unified studio.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] overflow-hidden">
        {/* Interactive Top Workspace Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E4E4E7] bg-white">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Workspace preview type">
            {SHOWCASE_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#F5F3FF] text-[#7C3AED]"
                      : "text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#18181B]"
                  }`}
                >
                  <PlatformLogo platform={tab.platformId} size={16} theme="light" decorative />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                viewport === "mobile"
                  ? "bg-[#18181B] text-white border-[#18181B]"
                  : "bg-white text-[#52525B] border-[#E4E4E7]"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" /> 390px
            </button>
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                viewport === "desktop"
                  ? "bg-[#18181B] text-white border-[#18181B]"
                  : "bg-white text-[#52525B] border-[#E4E4E7]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" /> Desktop
            </button>
            <Link
              href={currentTab.href}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] px-3 py-1 text-xs font-semibold text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> Open Tool
            </Link>
          </div>
        </div>

        {/* Workspace Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Controls Rail */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E4E4E7] bg-white p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Editor Controls</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="font-medium text-[#18181B] mb-1.5">Active Template</div>
                <div className="flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2">
                  <span className="flex items-center gap-2 font-semibold text-[#18181B]">
                    <PlatformLogo platform={currentTab.platformId} size={18} theme="light" decorative />
                    {currentTab.label}
                  </span>
                  <span className="text-[#7C3AED] font-medium">Simulated</span>
                </div>
              </div>

              {(activeTab === "reviews" || activeTab === "ecommerce") && (
                <div>
                  <div className="flex items-center justify-between font-medium text-[#18181B] mb-1.5">
                    <span>Rating Score</span>
                    <span className="tabular-nums text-[#7C3AED]">{rating} / 5</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`Set showcase rating to ${n} stars`}
                        className={`flex-1 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                          n <= rating
                            ? "bg-[#F5F3FF] border-[#DDD6FE] text-[#7C3AED]"
                            : "bg-white border-[#E4E4E7] text-[#71717A]"
                        }`}
                      >
                        {n}★
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] p-3 text-[11.5px] text-[#52525B] leading-relaxed">
                Every interface renders inside isolated viewport presets so copy wrapping, safe areas, and theme contrast match device targets.
              </div>
            </div>
          </div>

          {/* Live Canvas Preview Area */}
          <div className="lg:col-span-8 p-6 sm:p-10 flex items-center justify-center min-h-[270px]">
            <div
              className={`w-full transition-all duration-200 rounded-xl border border-[#E4E4E7] bg-white p-5 sm:p-6 shadow-xs ${
                viewport === "mobile" ? "max-w-[360px]" : "max-w-lg"
              }`}
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#F4F4F5]">
                <div className="flex items-center gap-2">
                  <PlatformLogo platform={currentTab.platformId} size={22} theme="light" withContainer decorative />
                  <span className="text-xs font-semibold text-[#18181B]">
                    {currentTab.label} · {viewport === "mobile" ? "390px" : "Desktop"}
                  </span>
                </div>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#F4F4F5] text-[#52525B]">
                  Simulated Mockup
                </span>
              </div>

              {activeTab === "reviews" && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < rating ? "fill-amber-400 text-amber-400" : "text-[#E4E4E7]"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#18181B] leading-relaxed">
                    Clean component rhythm lets stakeholders evaluate card typography and rating badges before connecting production data.
                  </p>
                </div>
              )}

              {activeTab === "messaging" && (
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl bg-[#F4F4F5] px-3 py-2 text-[#18181B] max-w-[80%]">
                    Did you verify dark mode and read-tick contrast on compact screens?
                  </div>
                  <div className="rounded-xl bg-[#7C3AED] px-3 py-2 text-white max-w-[78%] ml-auto">
                    Yes — tested 375px and 390px viewports cleanly in Studio.
                  </div>
                </div>
              )}

              {activeTab === "social" && (
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="w-7 h-7 rounded-full bg-[#F5F3FF] border border-[#DDD6FE]" />
                    <span className="w-0.5 flex-1 bg-[#E4E4E7] mt-1.5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-semibold text-[#18181B]">@design_qa · 2h</div>
                    <p className="text-[#52525B] leading-relaxed">
                      Auditing vertical thread alignment and line wrapping inside desktop vs 390px mobile feeds.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "ecommerce" && (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < rating ? "fill-orange-500 text-orange-500" : "text-[#E4E4E7]"}`}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <Check className="w-3.5 h-3.5" /> Verified Fit Sample
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] px-3 py-2 text-[#52525B]">
                    Overall Fit: <strong className="text-[#18181B]">True to Size</strong> · Size M
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
