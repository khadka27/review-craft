"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  GraduationCap,
  Layers,
  Megaphone,
  Palette,
  Presentation,
  ShieldAlert,
  Smartphone,
  TestTube2,
  Users,
} from "lucide-react";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

type ShowcaseTab = "reviews" | "messaging" | "social" | "ecommerce" | "sandboxes";

const SHOWCASE_TABS: Array<{ id: ShowcaseTab; label: string }> = [
  { id: "reviews", label: "Reviews" },
  { id: "messaging", label: "Chat & Messaging" },
  { id: "social", label: "Social Media" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "sandboxes", label: "Payments & Invoices" },
];

export const HomeCategoryShowcases: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("reviews");

  return (
    <section
      aria-labelledby="home-showcases-heading"
      className="border-b border-zinc-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              INTERFACE SHOWCASES
            </p>
            <h2
              id="home-showcases-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            >
              Built for every interface category.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Interface category showcases"
            className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 p-1"
          >
            {SHOWCASE_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-white text-zinc-950 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-10">
          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                  Review Interface Design
                </span>
                <h3 className="text-2xl font-bold text-zinc-950">
                  Explore the anatomy of customer feedback.
                </h3>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Customize review cards, rating components, feedback layouts and content hierarchy
                  for interface prototyping and design testing across Google Reviews, Trustpilot,
                  Yelp, G2, and Airbnb patterns.
                </p>
                <div className="pt-2">
                  <Link
                    href="/platforms/business-reviews"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Explore Review Tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <PlatformLogo platform="google" size={22} decorative />
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">Google Reviews UI</div>
                      <div className="text-[11px] text-zinc-500">Local Guide &amp; Owner Reply</div>
                    </div>
                  </div>
                  <div className="text-amber-500 text-xs">★★★★★</div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Sample card with timestamp, photo attachment thumbnails, and business reply box.
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <PlatformLogo platform="trustpilot" size={22} decorative />
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">Trustpilot Tile UI</div>
                      <div className="text-[11px] text-zinc-500">Star Tile &amp; Review Heading</div>
                    </div>
                  </div>
                  <div className="flex gap-1" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        className="flex h-4 w-4 items-center justify-center rounded-xs bg-emerald-600 text-[10px] text-white"
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Emerald star tiles paired with concise title and date-of-experience layout.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "messaging" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                  Chat &amp; Messaging
                </span>
                <h3 className="text-2xl font-bold text-zinc-950">
                  Design conversations that feel intuitive.
                </h3>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Explore message grouping, avatars, timestamps, conversation layouts and responsive
                  messaging interface patterns across WhatsApp, Signal, Slack, Teams, and Discord.
                </p>
                <div className="pt-2">
                  <Link
                    href="/platforms/messaging"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Explore Messaging Tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2.5">
                  <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                    <PlatformLogo platform="chat-whatsapp" size={20} decorative />
                    <span className="text-xs font-semibold text-zinc-900">Mobile Bubble Thread</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="max-w-[85%] rounded-lg rounded-tl-xs bg-zinc-100 px-3 py-2 text-zinc-800">
                      Checking safe-area padding on 390px screens.
                    </div>
                    <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-xs bg-emerald-600 px-3 py-2 text-white">
                      Timestamps &amp; read receipts look balanced!
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-zinc-950 p-4 space-y-2.5 text-zinc-100">
                  <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                    <PlatformLogo platform="chat-discord" size={20} decorative />
                    <span className="text-xs font-semibold">Community Channel UI</span>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="font-semibold text-violet-300">@design-qa · 10:42</div>
                    <p className="text-zinc-300 leading-relaxed">
                      Dark theme contrast validated at 4.5:1 across channel reply groups.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "social" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                  Social Media
                </span>
                <h3 className="text-2xl font-bold text-zinc-950">
                  Experiment with digital content layouts.
                </h3>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Explore post compositions, profile interfaces, comments, media placement and social
                  content hierarchy across Instagram, X, LinkedIn, Threads, Bluesky, and Pinterest.
                </p>
                <div className="pt-2">
                  <Link
                    href="/platforms/social-media"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Explore Social Media Tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <PlatformLogo platform="instagram" size={22} decorative />
                    <div className="text-xs font-semibold text-zinc-900">Feed Card Composition</div>
                  </div>
                  <p className="text-xs text-zinc-600">
                    Test caption truncation before the &ldquo;more&rdquo; toggle and media framing ratios.
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <PlatformLogo platform="reddit" size={22} decorative />
                    <div className="text-xs font-semibold text-zinc-900">Threaded Discussion UI</div>
                  </div>
                  <p className="text-xs text-zinc-600">
                    Preview vote counters, community flairs, and responsive header wrapping.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "ecommerce" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                  E-Commerce
                </span>
                <h3 className="text-2xl font-bold text-zinc-950">
                  Build better marketplace experiences.
                </h3>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Explore product cards, customer feedback components, variant labels, and shopping
                  interface patterns across Amazon, Shopify, Etsy, Walmart, eBay, and regional stores.
                </p>
                <div className="pt-2">
                  <Link
                    href="/platforms/ecommerce"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Explore E-commerce Tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <PlatformLogo platform="amazon" size={22} decorative />
                    <div className="text-xs font-semibold text-zinc-900">Marketplace Review Card</div>
                  </div>
                  <p className="text-xs text-zinc-600">
                    SKU variation chips, star-rating summary alignment, and verified layout tokens.
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <PlatformLogo platform="shopify" size={22} decorative />
                    <div className="text-xs font-semibold text-zinc-900">Storefront Widget</div>
                  </div>
                  <p className="text-xs text-zinc-600">
                    Test product-page review widgets and customer media attachment strips.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "sandboxes" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                  Specialized Design Sandboxes
                </span>
                <h3 className="text-2xl font-bold text-zinc-950">
                  Payment UI sandboxes &amp; sample invoice layouts.
                </h3>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Inspect fintech checkout confirmation states and sample invoice typography for UI
                  education and software QA testing—always clearly marked as fictional demonstrations.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/payment"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Payment Sandboxes
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/bill-generator"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:border-zinc-300"
                  >
                    Sample Invoices
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-xl border border-amber-200 bg-white p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                      <ShieldAlert className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      SIMULATED SANDBOX — NOT A REAL TRANSACTION OR OFFICIAL DOCUMENT
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Every payment and invoice layout carries permanent visual demonstration framing
                    and disclaimers so prototypes are never confused with authentic receipts or banking
                    records.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const AUDIENCES = [
  {
    title: "UI/UX Designers",
    description: "Prototype review sections, social cards, and chat flows before full visual specs.",
    icon: Palette,
  },
  {
    title: "Frontend Developers",
    description: "Inspect text truncation, card breakpoints, and dark/light tokens directly in the browser.",
    icon: Code2,
  },
  {
    title: "Product Teams",
    description: "Align stakeholders around concrete interface examples during sprint planning and critiques.",
    icon: Layers,
  },
  {
    title: "Educators & Students",
    description: "Illustrate interface anatomy, contrast standards, and consumer UX patterns in coursework.",
    icon: GraduationCap,
  },
  {
    title: "Content Creators",
    description: "Generate crisp fictional tutorial graphics for blog posts, slides, and design breakdowns.",
    icon: BookOpen,
  },
  {
    title: "Quality Assurance Teams",
    description: "Stress-test component wrapping with multi-line copy and mobile 390px layouts.",
    icon: TestTube2,
  },
  {
    title: "Marketing & Creative Teams",
    description: "Prepare clear campaign mockups and fictional case studies for internal approvals.",
    icon: Megaphone,
  },
];

const USE_CASES = [
  {
    title: "Interface prototyping",
    description: "Explore design concepts and component proportions before full front-end build-out.",
    icon: Layers,
  },
  {
    title: "Responsive testing",
    description: "Evaluate text wrapping, padding, and badge alignment across 390px and desktop screens.",
    icon: Smartphone,
  },
  {
    title: "Design presentations",
    description: "Communicate visual product ideas through clearly labeled design demonstrations.",
    icon: Presentation,
  },
  {
    title: "Component documentation",
    description: "Illustrate reusable review, chat, and rating patterns inside design system docs.",
    icon: BookOpen,
  },
  {
    title: "Classroom education",
    description: "Teach UI hierarchy, ethical social proof design, and WCAG star contrast accessibility.",
    icon: GraduationCap,
  },
  {
    title: "Software development",
    description: "Prepare realistic sample payloads and visual reference targets during implementation.",
    icon: Code2,
  },
  {
    title: "Creative portfolios",
    description: "Present fictional concept case studies with disciplined layout details.",
    icon: Users,
  },
];

export const HomeAudienceAndUseCases: React.FC = () => {
  return (
    <section
      aria-labelledby="home-audience-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        {/* Who ReviewCraft is built for */}
        <div>
          <div className="max-w-2xl space-y-2.5 mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              WHO USES REVIEWCRAFT
            </p>
            <h2
              id="home-audience-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            >
              Built for curious minds and creative teams.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-200 bg-white p-5 space-y-2.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-zinc-950">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Practical use cases */}
        <div className="border-t border-zinc-200/80 pt-14">
          <div className="max-w-2xl space-y-2.5 mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              PRACTICAL WORKFLOWS
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Make your next project easier.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-xl border border-zinc-200/90 bg-white p-4"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-zinc-950">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-zinc-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
