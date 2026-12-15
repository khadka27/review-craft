import React from "react";
import Link from "next/link";
import {
  Palette,
  Code2,
  Briefcase,
  GraduationCap,
  Video,
  CheckSquare,
  ArrowRight,
  Sliders,
} from "lucide-react";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

export const ProductBentoGrid: React.FC = () => {
  return (
    <section
      aria-labelledby="offers-bento-heading"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
          WHAT REVIEWCRAFT OFFERS
        </p>
        <h2
          id="offers-bento-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]"
        >
          Every interface pattern in one prototyping toolkit.
        </h2>
      </div>

      {/* 12-Col Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Card 1: Review Interface Design (7 cols) */}
        <Link
          href="/platforms/reviews"
          className="group md:col-span-7 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-7 hover:border-[#7C3AED] transition-colors flex flex-col justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#18181B] group-hover:text-[#7C3AED] transition-colors">
                Review Interface Design
              </h3>
              <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed max-w-xl">
              Explore rating scales, customer review anatomy, company reply threads, and WCAG star-contrast layouts across local, SaaS, and retail platforms.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <PlatformLogo platform="google" size={26} theme="light" withContainer decorative />
              <PlatformLogo platform="trustpilot" size={26} theme="light" withContainer decorative />
              <PlatformLogo platform="reviews-io" size={26} theme="light" withContainer decorative />
            </div>
            <span className="text-xs font-semibold text-amber-500 bg-white border border-[#E4E4E7] px-3 py-1 rounded-full">
              ★★★★★ 5.0 · Verified Sample
            </span>
          </div>
        </Link>

        {/* Card 2: Messaging Interface Design (5 cols) */}
        <Link
          href="/platforms/messaging"
          className="group md:col-span-5 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-7 hover:border-[#7C3AED] transition-colors flex flex-col justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#18181B] group-hover:text-[#7C3AED] transition-colors">
                Messaging Interface Design
              </h3>
              <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Test directional bubbles, grouped turn timestamps, Slack left-rail threads, and vertical color rails across mobile &amp; desktop.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 space-y-1.5 text-[11px]">
            <div className="flex items-center gap-2 mb-1">
              <PlatformLogo platform="signal" size={18} theme="light" decorative />
              <PlatformLogo platform="slack" size={18} theme="light" decorative />
              <PlatformLogo platform="microsoft-teams" size={18} theme="light" decorative />
              <PlatformLogo platform="snapchat" size={18} theme="light" decorative />
            </div>
            <div className="rounded-lg bg-white border border-[#E4E4E7] px-2.5 py-1.5 text-[#52525B] w-4/5">
              Fictional message flow demonstration
            </div>
          </div>
        </Link>

        {/* Card 3: Social Media Design (5 cols) */}
        <Link
          href="/platforms/social-media"
          className="group md:col-span-5 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-7 hover:border-[#7C3AED] transition-colors flex flex-col justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#18181B] group-hover:text-[#7C3AED] transition-colors">
                Social Media Layouts
              </h3>
              <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Prototype Pinterest 2:3 Pins, Meta Threads posts, Bluesky feeds, Twitch dark overlays, and Instagram engagement cards.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2">
            {["pinterest", "threads", "bluesky", "twitch", "instagram"].map((id) => (
              <PlatformLogo key={id} platform={id} size={28} theme="light" withContainer decorative />
            ))}
          </div>
        </Link>

        {/* Card 4: E-Commerce & Marketplace UI (7 cols) */}
        <Link
          href="/platforms/ecommerce"
          className="group md:col-span-7 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-7 hover:border-[#7C3AED] transition-colors flex flex-col justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#18181B] group-hover:text-[#7C3AED] transition-colors">
                E-Commerce &amp; Marketplace Cards
              </h3>
              <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed max-w-xl">
              Compare product feedback patterns including SHEIN fit gauges, Target Verified Purchaser seals, Vinted condition tags, and Amazon photo strips.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {["amazon", "shopify", "temu", "shein", "target", "costco", "vinted"].map((id) => (
              <PlatformLogo key={id} platform={id} size={28} theme="light" withContainer decorative />
            ))}
          </div>
        </Link>

        {/* Card 5: Live Customization (6 cols) */}
        <Link
          href="/studio"
          className="group md:col-span-6 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 sm:p-7 hover:bg-white hover:border-[#7C3AED] transition-all flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C3AED]">
              <Sliders className="w-3.5 h-3.5" /> Interactive Controls
            </span>
            <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#18181B]">Design &amp; Viewport Customization</h3>
            <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
              Edit sample copy, timestamps, uploaded imagery, light/dark modes, and test across 13 logical mobile, tablet, and desktop screen presets.
            </p>
          </div>
        </Link>

        {/* Card 6: Educational Resources (6 cols) */}
        <Link
          href="/guides"
          className="group md:col-span-6 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 sm:p-7 hover:bg-white hover:border-[#7C3AED] transition-all flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#7C3AED]">Design Knowledge Hub</span>
            <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#18181B]">Educational Guides &amp; UI Breakdowns</h3>
            <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
              Deep technical guides on interface anatomy, WCAG contrast, logical screen DPR, and FTC/CMA/ACCC ethical prototyping standards.
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
};

const AUDIENCE_ROLES = [
  {
    icon: Palette,
    title: "UI/UX Designers",
    description: "Explore real component hierarchy, balance white space, and test stakeholder slides without redrawing widgets from scratch.",
  },
  {
    icon: Code2,
    title: "Frontend Developers",
    description: "Evaluate responsive card wrapping, safe-area padding, and dark-mode token pairs prior to building React templates.",
  },
  {
    icon: Briefcase,
    title: "Product Teams",
    description: "Communicate feature specs and marketplace comparisons visually during roadmap reviews and customer onboarding audits.",
  },
  {
    icon: GraduationCap,
    title: "Educators & Students",
    description: "Teach interface anatomy, platform ergonomics, and digital safety concepts using clear, risk-free visual demonstrations.",
  },
  {
    icon: Video,
    title: "Content Creators",
    description: "Design clean, clearly labeled social and educational diagrams for tutorials, case studies, and interface critiques.",
  },
  {
    icon: CheckSquare,
    title: "Quality Assurance Teams",
    description: "Stress-test long names, RTL/CJK strings, low-rating states, and WCAG contrast from 320px compact viewports to 1440px.",
  },
];

export const AudienceSection: React.FC = () => {
  return (
    <section
      aria-labelledby="audience-heading"
      className="border-t border-[#E4E4E7] bg-[#FAFAFA]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
            WHO USES REVIEWCRAFT
          </p>
          <h2 id="audience-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
            Built for the way you create.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUDIENCE_ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className="rounded-xl border border-[#E4E4E7] bg-white p-6 space-y-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#7C3AED]" />
                </div>
                <h3 className="text-base font-bold text-[#18181B]">{role.title}</h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{role.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
