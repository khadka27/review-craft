import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HomeHeroMarquee } from "./HomeHeroMarquee";

export interface HomeHeroCopy {
  eyebrow: string;
  disclaimerPill: string;
  h1: string;
  description: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  studioJumpLabel: string;
  footerNote: string;
}

const DEFAULT_HERO_COPY: HomeHeroCopy = {
  eyebrow: "Your creative workspace",
  disclaimerPill: "Simulated prototypes for design & testing only",
  h1: "Create review mockups for your next design",
  description:
    "Build fictional review cards and testimonial layouts for prototypes, client presentations and UI tests. Choose a template and preview your design in ReviewCraft.",
  primaryCta: "Create a review card",
  primaryHref: "/review-card-generator",
  secondaryCta: "Browse templates",
  secondaryHref: "/platforms/reviews",
  studioJumpLabel: "Start customizing below ↓",
  footerNote: "Browser-based tools · Free to get started · No installation required",
};

export const HomeHero: React.FC<{ copy?: Partial<HomeHeroCopy> }> = ({ copy }) => {
  const c = { ...DEFAULT_HERO_COPY, ...copy };

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden border-b border-zinc-200/70 bg-white pt-8 pb-8 sm:pt-12 sm:pb-10"
    >
      {/* Subtle linear architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e4e4e7 1px, transparent 1px), linear-gradient(to bottom, #e4e4e7 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 75% 80% at 50% 10%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 80% at 50% 10%, #000 50%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center">
          {/* Left column: Typography-first Product Hero */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
                {c.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-600">
                <ShieldCheck className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                {c.disclaimerPill}
              </span>
            </div>

            <h1
              id="home-hero-heading"
              className="max-w-[900px] font-bold tracking-tight text-zinc-950 leading-[1.06]"
              style={{
                fontSize: "clamp(2.25rem, 4.1vw, 4.1rem)",
              }}
            >
              {c.h1}
            </h1>

            <p className="mt-4 max-w-[660px] text-[15.5px] leading-[1.68] text-zinc-600 sm:text-[17.5px]">
              {c.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={c.primaryHref}
                className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-xl bg-violet-600 px-5 sm:px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
              >
                {c.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={c.secondaryHref}
                className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 sm:px-6 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                {c.secondaryCta}
                <ArrowRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              </Link>
              <a
                href="#generator-top"
                className="inline-flex h-11 items-center px-2 text-sm font-medium text-zinc-600 transition-colors hover:text-violet-700"
              >
                {c.studioJumpLabel}
              </a>
            </div>

            <p className="mt-4 text-xs font-medium text-zinc-500">{c.footerNote}</p>
          </div>

          {/* Right column: Interactive SVG Path Marquee with popular Chat & Review SVGs */}
          <div className="lg:col-span-5">
            <HomeHeroMarquee />
          </div>
        </div>
      </div>
    </section>
  );
};
