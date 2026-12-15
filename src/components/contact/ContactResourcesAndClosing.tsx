import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  Info,
  LayoutGrid,
  Scale,
  ShieldCheck,
} from "lucide-react";

const HELPFUL_RESOURCES = [
  {
    title: "UI/UX Design Guides",
    description:
      "Explore practical articles about interface design, visual prototyping, accessibility, responsive layouts and component development.",
    cta: "Browse Design Guides",
    href: "/guides",
    icon: BookOpen,
  },
  {
    title: "Platform Directory",
    description:
      "Discover available review interfaces, messaging layouts, social media components, marketplace designs and visual prototyping tools.",
    cta: "Explore ReviewCraft",
    href: "/platforms",
    icon: LayoutGrid,
  },
  {
    title: "About ReviewCraft",
    description:
      "Discover our mission, design philosophy, platform capabilities and approach to responsible visual prototyping.",
    cta: "Learn About ReviewCraft",
    href: "/about",
    icon: Info,
  },
  {
    title: "Acceptable Use Policy",
    description:
      "Learn how ReviewCraft supports legitimate design, education, software testing and non-deceptive creative experimentation.",
    cta: "Review Acceptable Use",
    href: "/acceptable-use",
    icon: ShieldCheck,
  },
  {
    title: "Privacy Policy",
    description:
      "Learn how contact submissions, cookies, consent settings, and local browser workspace data are handled.",
    cta: "Read Privacy Policy",
    href: "/privacy-policy",
    icon: FileCheck2,
  },
  {
    title: "Editorial Policy",
    description:
      "Understand our approach to educational articles, interface research, factual clarity, and design resources.",
    cta: "Read Editorial Policy",
    href: "/editorial-policy",
    icon: Scale,
  },
];

export const ContactResourceGrid: React.FC = () => {
  return (
    <section
      aria-labelledby="contact-resources-heading"
      className="bg-white py-14 sm:py-20 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
            SELF-SERVICE RESOURCES
          </p>
          <h2
            id="contact-resources-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
          >
            Find what you need.
          </h2>
          <p className="text-[15px] leading-relaxed text-zinc-600">
            Explore our existing design tools, documentation, and policy resources for immediate
            answers before submitting an inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HELPFUL_RESOURCES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-zinc-50/40 p-6 transition-colors hover:border-violet-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                <div className="space-y-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-violet-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 group-hover:text-violet-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{item.description}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                  {item.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const ContactClosingSection: React.FC = () => {
  return (
    <section
      aria-labelledby="contact-closing-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 px-6 py-10 sm:px-12 sm:py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-400">
                COMMUNITY FEEDBACK
              </p>
              <h2
                id="contact-closing-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Better tools begin with your feedback.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-zinc-300">
                Every suggestion, bug report, and design idea helps us improve ReviewCraft into a
                more useful, accessible, and responsible creative workspace.
              </p>
              <p className="text-xs font-medium text-zinc-400">
                ReviewCraft — Design. Customize. Preview. Create.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/platforms"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                Explore ReviewCraft
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/guides"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
              >
                Browse Design Guides
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
