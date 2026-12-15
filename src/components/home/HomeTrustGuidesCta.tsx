import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, BookOpen, Lock, Scale, ShieldCheck } from "lucide-react";
import { ArticleCard } from "@/components/editorial/hub/ArticleCards";
import type { EditorialHubItem } from "@/components/editorial/hub/ArticleSearch";
import { GUIDES } from "@/lib/guides-data";
import { BLOG_POSTS } from "@/lib/blog-data";

export const HomeResponsibleDesignSection: React.FC = () => {
  return (
    <section
      aria-labelledby="home-trust-heading"
      className="border-b border-zinc-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              RESPONSIBLE DESIGN &amp; PRIVACY
            </div>
            <h2
              id="home-trust-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
            >
              Creative freedom. Responsible design.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-zinc-600">
              ReviewCraft is built for legitimate visual prototyping, interface testing,
              educational demonstrations and creative design workflows.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
                <Scale className="h-4 w-4 text-violet-700 shrink-0" aria-hidden="true" />
                <span>Clear boundaries &amp; independence</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600">
                Generated examples must not be represented as genuine customer endorsements,
                authentic private conversations, completed financial transactions or official
                documents. ReviewCraft is an independent tool not affiliated with the third-party
                platforms shown.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
                <Lock className="h-4 w-4 text-violet-700 shrink-0" aria-hidden="true" />
                <span>Client-side mockup rendering</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600">
                Mockup composition, uploaded preview avatars, and image exports execute inside your
                browser with local storage drafts—without storing your template inputs on our
                servers.
              </p>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-zinc-200 bg-white px-5 py-3.5 text-xs font-semibold">
              <Link href="/acceptable-use" className="text-violet-700 hover:underline">
                Acceptable Use Policy
              </Link>
              <Link href="/privacy-policy" className="text-zinc-700 hover:text-violet-700 hover:underline">
                Privacy Policy
              </Link>
              <Link href="/editorial-policy" className="text-zinc-700 hover:text-violet-700 hover:underline">
                Editorial Policy
              </Link>
              <Link href="/disclaimer" className="text-zinc-700 hover:text-violet-700 hover:underline">
                Platform Independence Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomeDesignGuides: React.FC = () => {
  const curatedSlugs = [
    "review-mockups",
    "review-ui-design-testing-guide",
    "ux-designers-realistic-review-cards",
  ];

  const pickedGuides = curatedSlugs
    .map((slug) => GUIDES.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const fallbackGuides = pickedGuides.length >= 3 ? pickedGuides : GUIDES.slice(0, 3);

  const hubItems: EditorialHubItem[] = fallbackGuides.map((guide) => ({
    slug: guide.slug,
    href: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    category: guide.category,
    publishedAt: guide.date,
    lastUpdated: guide.lastUpdated,
    readTime: guide.readTime,
    author: guide.author,
    relatedTools: guide.relatedTools ?? [],
  }));

  const ftcBlog = BLOG_POSTS.find((p) => p.slug === "are-fake-reviews-illegal-us-ftc-rule");

  return (
    <section
      aria-labelledby="home-guides-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              DESIGN GUIDES &amp; JOURNAL
            </div>
            <h2
              id="home-guides-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            >
              Learn. Explore. Design better.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-zinc-600">
              Discover practical tutorials, platform interface breakdowns, design systems and
              accessibility resources.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              Browse All Guides ({GUIDES.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-950"
            >
              Journal ({BLOG_POSTS.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {hubItems.map((item) => (
            <ArticleCard key={item.slug} item={item} />
          ))}
        </div>

        {/* Preserved SEO intent & regional hub links */}
        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-4">
          <span className="text-xs font-semibold text-zinc-500 mr-1">Specialized guides &amp; hubs:</span>
          {ftcBlog && (
            <Link
              href={`/blog/${ftcBlog.slug}`}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
            >
              US FTC Review Rule Explained
            </Link>
          )}
          <Link
            href="/review-card-generator"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            Review Card Generator
          </Link>
          <Link
            href="/google-review-mockup"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            Google Review Mockup
          </Link>
          <Link
            href="/star-rating-component-generator"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            Star Rating WCAG Tool
          </Link>
          <Link
            href="/review-ui-testing"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            Review UI Testing
          </Link>
          <Link
            href="/us"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            US Hub
          </Link>
          <Link
            href="/gb"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            UK Hub
          </Link>
          <Link
            href="/ca"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            CA Hub
          </Link>
          <Link
            href="/au"
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:border-violet-300 hover:text-violet-700"
          >
            AU Hub
          </Link>
        </div>
      </div>
    </section>
  );
};

export const HomeFinalCTA: React.FC = () => {
  return (
    <section
      aria-labelledby="home-final-cta-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-400">
                START PROTOTYPING
              </p>
              <h2
                id="home-final-cta-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Your next great design starts here.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-zinc-300">
                Explore platform-inspired interfaces, customize visual components and bring your
                next creative idea to life with ReviewCraft.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#generator-top"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                Start Creating
              </a>
              <Link
                href="/platforms"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
              >
                Explore All Platforms
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
