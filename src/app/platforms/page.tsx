import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { CATEGORY_DIRECTORIES } from "@/config/category-directories";
import { PLATFORM_REGISTRY } from "@/config/platforms";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

export const metadata: Metadata = {
  title: "All Platform Categories & UI Mockup Directory | ReviewCraft",
  description:
    "Browse every ReviewCraft UI mockup generator organized across Social Media, Messaging, Business Reviews, E-Commerce, Employment, Software, Travel, and Payment Sandboxes.",
  alternates: { canonical: "/platforms" },
  openGraph: {
    title: "All Platform Categories & UI Mockup Directory | ReviewCraft",
    description:
      "Browse 100+ UI prototyping tools across social media, messaging apps, reviews, e-commerce, workplace portals, and fintech sandboxes.",
    url: "/platforms",
    type: "website",
  },
};

export default function PlatformsHubPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#18181B]">
      <section className="border-b border-[#E4E4E7] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#71717A] mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-[#18181B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#18181B]">Platforms</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 mb-3">
              <Layers className="w-3.5 h-3.5" />
              {PLATFORM_REGISTRY.length} Registered Templates
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B]">
              Platform Categories &amp; UI Mockup Directory
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              Explore specialized UI mockup tools grouped by product category—each built with authentic typography tokens, official brand marks, and clearly labeled fictional sample states.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORY_DIRECTORIES.map((dir) => {
            const items = PLATFORM_REGISTRY.filter((p) => p.category === dir.category);
            return (
              <Link
                key={dir.slug}
                href={`/platforms/${dir.slug}`}
                className="group rounded-2xl border border-[#E4E4E7] bg-white p-6 hover:border-[#6366F1] hover:shadow-md transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      {items.length} Tools
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <h2 className="text-xl font-bold text-[#18181B] group-hover:text-indigo-600 transition-colors">
                    {dir.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#52525B] leading-relaxed line-clamp-2">
                    {dir.heroIntro}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#F4F4F5]">
                  {items.slice(0, 6).map((item) => (
                    <PlatformLogo
                      key={item.id}
                      platform={item.id}
                      size={28}
                      theme="light"
                      withContainer
                      decorative
                    />
                  ))}
                  {items.length > 6 && (
                    <span className="text-xs font-semibold text-[#71717A] ml-1">
                      +{items.length - 6} more
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
