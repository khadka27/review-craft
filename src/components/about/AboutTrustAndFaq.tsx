import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Lock, Scale, ShieldCheck } from "lucide-react";
import { ArticleCard } from "@/components/editorial/hub/ArticleCards";
import type { EditorialHubItem } from "@/components/editorial/hub/ArticleSearch";

export const ResponsibleUseSection: React.FC = () => {
  return (
    <section
      aria-labelledby="about-responsibility-heading"
      className="bg-zinc-50/70 py-16 sm:py-24 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              ETHICS &amp; INDEPENDENCE
            </p>
            <h2
              id="about-responsibility-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
            >
              Designed for creativity. Built with responsibility.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-zinc-600">
              Realistic interface components are indispensable for UX critiques, software testing,
              and design education. We make it easy to simulate how digital interfaces work while
              drawing clear boundaries around honest representation.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-zinc-900">
                Non-deceptive demonstration
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                Outputs are intended strictly for design prototyping, classroom teaching, QA test
                fixtures, and product presentations. Fabricating real reviews, social endorsement,
                or financial proof violates our terms.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-800">
                <Scale className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-zinc-900">
                Independent visual templates
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                ReviewCraft is an independent software workspace and has no affiliation, endorsement,
                or sponsorship with the third-party platforms represented in interface presets.
              </p>
            </div>

            <div className="sm:col-span-2 rounded-2xl border border-zinc-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-zinc-600">
                Review our governance and editorial standards before publishing exports:
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <Link href="/acceptable-use" className="text-violet-700 hover:underline">
                  Acceptable Use
                </Link>
                <Link href="/disclaimer" className="text-zinc-700 hover:text-violet-700 hover:underline">
                  Disclaimer
                </Link>
                <Link href="/editorial-policy" className="text-zinc-700 hover:text-violet-700 hover:underline">
                  Editorial Policy
                </Link>
                <Link href="/terms" className="text-zinc-700 hover:text-violet-700 hover:underline">
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const PrivacySection: React.FC = () => {
  const guarantees = [
    {
      title: "Client-side rendering & export",
      detail:
        "Layout previews and image exports (PNG, JPEG, WebP) render directly in your browser without sending review copy or form inputs to external rendering servers.",
    },
    {
      title: "Local workspace drafts",
      detail:
        "Optional workspace settings and recent platform selections stay in local browser storage on your device so you can pick up quickly.",
    },
    {
      title: "Zero mandatory registration",
      detail:
        "All design templates, messaging previews, and responsive viewport frames are accessible immediately with no account creation or paywall.",
    },
    {
      title: "Consent-governed telemetry",
      detail:
        "Analytics and advertising scripts follow your Consent Banner choices via Google Consent Mode v2 and can be reviewed or adjusted anytime.",
    },
  ];

  return (
    <section
      aria-labelledby="about-privacy-heading"
      className="bg-white py-16 sm:py-24 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-700">
              <Lock className="h-3 w-3 text-violet-700" aria-hidden="true" />
              PRIVACY &amp; TRANSPARENCY
            </div>
            <h2
              id="about-privacy-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
            >
              Your creative workspace, with transparency.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-zinc-600">
              ReviewCraft is engineered to keep prototype creation fast and local. The only time
              prompt text leaves your device is when you explicitly request copy suggestions inside
              the optional AI Generator.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-sm font-medium">
              <Link href="/privacy-policy" className="text-violet-700 hover:underline">
                Privacy Policy →
              </Link>
              <Link href="/cookie-policy" className="text-zinc-700 hover:text-violet-700 hover:underline">
                Cookie Policy →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {guarantees.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-5 space-y-2"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  <CheckCircle2 className="h-4 w-4 text-violet-700 shrink-0" aria-hidden="true" />
                  <span>{item.title}</span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-zinc-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface AboutResourcesProps {
  guides: EditorialHubItem[];
}

export const AboutResources: React.FC<AboutResourcesProps> = ({ guides }) => {
  return (
    <section
      aria-labelledby="about-resources-heading"
      className="bg-zinc-50/70 py-16 sm:py-24 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              EDITORIAL GUIDES &amp; RESOURCES
            </div>
            <h2
              id="about-resources-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
            >
              More than tools. A place to learn.
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600">
              Practical design documentation covering UI anatomy, rating accessibility, messaging
              patterns, and real-world prototyping workflows.
            </p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              Explore all guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-900"
            >
              Read journal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <ArticleCard key={guide.slug} item={guide} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const AboutCTA: React.FC = () => {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-400">
                START PROTOTYPING
              </p>
              <h2
                id="about-cta-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Your next great design starts here.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-zinc-300">
                Explore interactive review, chat, social, e-commerce, and payment interface tools
                built for speed and clarity.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/platforms"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                Explore all platforms
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
              >
                Browse design guides
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
