"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowUp, Plus, Minus, ArrowRight } from "lucide-react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { trackOutboundTemplateClick } from "@/utils/analytics";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";

export const RelatedToolsSection: React.FC<{ content: NormalizedPlatformContent }> = ({
  content,
}) => {
  if (content.relatedTools.length === 0) return null;

  return (
    <SectionContainer surface="white" ariaLabelledBy="related-tools-heading">
      <SectionHeading
        eyebrow="Platform Directory"
        heading="Explore Related Tools"
        headingId="related-tools-heading"
        description={`Compare ${content.displayName} interface patterns alongside sibling templates across ReviewCraft.`}
      />

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {content.relatedTools.slice(0, 6).map((tool) => {
          const toolSlug = tool.href.split("/").filter(Boolean).pop() ?? tool.name;
          return (
            <Link
              key={tool.href}
              href={tool.href}
              onClick={() =>
                trackOutboundTemplateClick(`platform_${content.slug}`, tool.name)
              }
              className="group rounded-xl border border-[#E4E4E7] bg-white p-5 hover:border-[#7C3AED] transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2.5 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <PlatformLogo
                      platform={toolSlug}
                      size={28}
                      theme="light"
                      withContainer
                      decorative
                    />
                    <h3 className="text-sm font-semibold text-[#18181B] group-hover:text-[#7C3AED] transition-colors truncate">
                      {tool.name}
                    </h3>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#71717A] group-hover:text-[#7C3AED] shrink-0 transition-colors" />
                </div>
                <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed line-clamp-2">
                  {tool.summary}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </SectionContainer>
  );
};

export const PlatformFAQSection: React.FC<{ content: NormalizedPlatformContent }> = ({
  content,
}) => {
  // Keep index 0 expanded by default; all answers remain rendered cleanly in SSR HTML for SEO.
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 0: true });

  if (content.faqs.length === 0) return null;

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <SectionContainer surface="muted" ariaLabelledBy="platform-faq-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Questions & Answers"
            heading={`${content.displayName} Frequently Asked Questions`}
            headingId="platform-faq-heading"
            description="Straightforward answers on layout customization, browser privacy, and ethical design usage."
          />
        </div>

        <div className="lg:col-span-8 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
          {content.faqs.map((faq, idx) => {
            const isOpen = Boolean(openIndices[idx]);
            return (
              <div key={faq.q} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-[#18181B] group-hover:text-[#7C3AED] transition-colors">
                    {faq.q}
                  </h3>
                  <span className="shrink-0 mt-0.5 text-[#71717A] group-hover:text-[#7C3AED]">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-200 ${
                    isOpen ? "grid-rows-[1fr] opacity-100 mt-2.5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden text-sm text-[#52525B] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
};

export const RelatedArticlesSection: React.FC<{ content: NormalizedPlatformContent }> = ({
  content,
}) => {
  if (content.relatedArticles.length === 0) return null;

  return (
    <SectionContainer surface="white" ariaLabelledBy="related-articles-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Editorial Resources"
          heading={`Learn More About ${content.displayName}`}
          headingId="related-articles-heading"
          description="Practical interface guides, responsive design checklists, and accessibility resources."
        />
        <Link
          href="/guides"
          className="text-xs sm:text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1 shrink-0"
        >
          <span>Browse All Guides</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        {content.relatedArticles.slice(0, 3).map((article) => (
          <Link
            key={article.href}
            href={article.href}
            className="group rounded-2xl border border-[#E4E4E7] bg-white overflow-hidden hover:border-[#7C3AED] transition-colors flex flex-col justify-between"
          >
            {article.coverImage ? (
              <div className="relative aspect-[16/10] bg-[#FAFAFA] border-b border-[#E4E4E7] overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
            ) : (
              <div className="h-1.5 w-full bg-[#F5F3FF]">
                <div className="h-full w-1/3 bg-[#7C3AED]" />
              </div>
            )}

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <span className="inline-flex px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[10px] font-semibold uppercase tracking-wider text-[#52525B]">
                  {article.category}
                </span>
                <h3 className="text-base font-semibold text-[#18181B] group-hover:text-[#7C3AED] leading-snug line-clamp-2 transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed line-clamp-2">
                  {article.description}
                </p>
              </div>
              <span className="text-[11px] font-medium text-[#71717A] block pt-2 border-t border-[#F4F4F5]">
                {article.readTime}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </SectionContainer>
  );
};

export const PlatformCTASection: React.FC<{ content: NormalizedPlatformContent }> = ({
  content,
}) => {
  return (
    <SectionContainer surface="muted">
      <div className="rounded-2xl border border-[#E4E4E7] bg-white px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight">
            Ready to explore your {content.displayName} interface mockup?
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#52525B]">
            Return to the interactive editor to customize fields, switch device widths, and export clean screenshots.
          </p>
        </div>

        <a
          href="#generator-top"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold transition-colors shrink-0"
        >
          <span>Open Editor</span>
          <ArrowUp className="w-4 h-4" />
        </a>
      </div>
    </SectionContainer>
  );
};
