import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PLATFORM_REGISTRY, CATEGORY_LABELS } from "@/config/platforms";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import type { PlatformCategory } from "@/types/platform";

const FEATURED_CATEGORIES: PlatformCategory[] = [
  "business-reviews",
  "messaging",
  "social-media",
  "ecommerce",
  "employment",
  "software",
  "travel",
  "financial-sandbox",
];

export const PlatformLogoGrid: React.FC = () => {
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
            SUPPORTED ECOSYSTEM
          </p>
          <h2 id="ecosystem-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
            One library across {PLATFORM_REGISTRY.length} platform interfaces.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Every template uses its own typography, color palette, and structure. Trademarks appear purely for descriptive interface identification with no implied affiliation.
          </p>
        </div>

        <Link
          href="/platforms"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] shrink-0"
        >
          <span>Explore all platforms</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURED_CATEGORIES.map((category) => {
          const items = PLATFORM_REGISTRY.filter((p) => p.category === category);
          const dirSlug =
            category === "business-reviews"
              ? "reviews"
              : category === "financial-sandbox"
                ? "payments"
                : category;
          return (
            <div
              key={category}
              className="rounded-xl border border-[#E4E4E7] bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Link
                    href={`/platforms/${dirSlug}`}
                    className="text-sm font-bold text-[#18181B] hover:text-[#7C3AED] transition-colors"
                  >
                    {CATEGORY_LABELS[category]}
                  </Link>
                  <span className="text-xs font-medium text-[#71717A] tabular-nums">
                    {items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.slice(0, 8).map((item) => (
                    <Link
                      key={item.id}
                      href={item.route}
                      title={item.name}
                      className="rounded-lg hover:scale-105 transition-transform"
                    >
                      <PlatformLogo
                        platform={item.id}
                        size={30}
                        theme="light"
                        withContainer
                        alt={`${item.name} mockup tool`}
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href={`/platforms/${dirSlug}`}
                className="text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1 pt-2 border-t border-[#F4F4F5]"
              >
                <span>View {CATEGORY_LABELS[category]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Choose a platform",
    description: "Select a review card, messaging UI, social post, e-commerce layout, or invoice demonstration from the directory.",
    preview: (
      <div className="flex items-center gap-2 pt-2">
        <PlatformLogo platform="google" size={26} theme="light" withContainer decorative />
        <PlatformLogo platform="slack" size={26} theme="light" withContainer decorative />
        <PlatformLogo platform="pinterest" size={26} theme="light" withContainer decorative />
        <PlatformLogo platform="glassdoor" size={26} theme="light" withContainer decorative />
      </div>
    ),
  },
  {
    step: "02",
    title: "Customize your design",
    description: "Edit sample names, copy, star scores, attachments, light/dark surface modes, and viewport dimensions.",
    preview: (
      <div className="rounded-lg border border-[#E4E4E7] bg-white px-3 py-2 text-[11px] flex items-center justify-between text-[#52525B]">
        <span>Theme: Light / Dark</span>
        <span className="font-semibold text-[#7C3AED]">5.0 ★</span>
      </div>
    ),
  },
  {
    step: "03",
    title: "Preview and export",
    description: "Inspect wrapping across 320px–1440px screen sizes and export crisp PNG, JPEG, or WebP assets locally.",
    preview: (
      <div className="flex items-center gap-2 text-[11px] font-semibold">
        <span className="px-2.5 py-1 rounded bg-[#18181B] text-white">PNG 2×</span>
        <span className="px-2.5 py-1 rounded border border-[#E4E4E7] bg-white text-[#52525B]">WebP</span>
        <span className="px-2.5 py-1 rounded border border-[#E4E4E7] bg-white text-[#52525B]">Copy</span>
      </div>
    ),
  },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Simplicity",
    description: "Keep essential content controls upfront and fold optional edge-case toggles out of the way.",
  },
  {
    num: "02",
    title: "Visual quality",
    description: "Prioritize readable typography, authentic platform proportions, and balanced whitespace over decorative clutter.",
  },
  {
    num: "03",
    title: "Accessibility",
    description: "Design controls and exported rating layouts to support keyboard navigation, responsive scaling, and readable contrast.",
  },
  {
    num: "04",
    title: "Responsible creativity",
    description: "Support UI education, testing, and prototyping cleanly without encouraging deceptive representations.",
  },
  {
    num: "05",
    title: "Transparency",
    description: "State platform independence, measurement methods, and browser data handling accurately without exaggerated claims.",
  },
  {
    num: "06",
    title: "Continuous improvement",
    description: "Refine renderers, device presets, and educational guides iteratively based on real visual QA testing.",
  },
];

export const WorkflowAndPrinciples: React.FC = () => {
  return (
    <>
      {/* 3-Step Visual Workflow */}
      <section className="border-t border-[#E4E4E7] bg-[#FAFAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
              HOW IT WORKS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
              From template to crisp export in three steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E4E4E7] bg-white p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-[#7C3AED] tabular-nums">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#18181B]">{item.title}</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">{item.description}</p>
                </div>
                {item.preview}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Design Principles */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
            OUR DESIGN PRINCIPLES
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
            The principles behind our product.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-[#E4E4E7] pt-8">
          {PRINCIPLES.map((p) => (
            <div key={p.num} className="space-y-1.5">
              <div className="text-xs font-bold text-[#7C3AED] tabular-nums">{p.num}</div>
              <h3 className="text-base font-bold text-[#18181B]">{p.title}</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
