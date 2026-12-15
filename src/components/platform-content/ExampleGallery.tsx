"use client";

import React, { useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import type {
  NormalizedExampleItem,
  NormalizedPlatformContent,
} from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";

interface ExampleGalleryProps {
  content: NormalizedPlatformContent;
  onApplyExample?: (payload: NonNullable<NormalizedExampleItem["applyPayload"]>) => void;
}

export const ExampleGallery: React.FC<ExampleGalleryProps> = ({
  content,
  onApplyExample,
}) => {
  const [filter, setFilter] = useState<"all" | "standard" | "qa">("all");

  if (content.examples.length === 0) return null;

  const filtered =
    filter === "all"
      ? content.examples
      : content.examples.filter((ex) => ex.categoryBucket === filter);

  const visibleExamples = filtered.length > 0 ? filtered : content.examples;

  return (
    <SectionContainer surface="muted" ariaLabelledBy="seo-examples-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Fictional Demonstrations"
          heading={`Sample ${content.displayName} Interface States`}
          headingId="seo-examples-heading"
          description="Explore realistic content variations, character lengths, and UI states using invented sample names."
        />

        {/* Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter sample scenarios"
          className="inline-flex items-center p-1 rounded-xl border border-[#E4E4E7] bg-white w-fit shrink-0"
        >
          {(
            [
              { id: "all", label: "All Examples" },
              { id: "standard", label: "Standard" },
              { id: "qa", label: "Edge & QA" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                filter === tab.id
                  ? "bg-[#7C3AED] text-white"
                  : "text-[#52525B] hover:text-[#18181B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        {visibleExamples.map((ex) => (
          <figure
            key={ex.title}
            className="rounded-2xl border border-[#E4E4E7] bg-white p-5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7C3AED] bg-[#F5F3FF] px-2.5 py-0.5 rounded-md">
                  {ex.context}
                </span>
                {typeof ex.rating === "number" ? (
                  <span
                    className="inline-flex items-center gap-0.5"
                    aria-label={`${ex.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5"
                        fill={s <= ex.rating! ? content.accentHex : "#E4E4E7"}
                        stroke={s <= ex.rating! ? content.accentHex : "#E4E4E7"}
                      />
                    ))}
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {ex.label}
                  </span>
                )}
              </div>

              <h3 className="text-sm font-semibold text-[#18181B] leading-snug">
                {ex.title}
              </h3>

              <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 space-y-1.5">
                {ex.quoteOrLines.map((line, i) => (
                  <p key={i} className="text-xs sm:text-[13px] text-[#3F3F46] leading-relaxed">
                    {line}
                  </p>
                ))}
                {ex.author && (
                  <p className="text-[11px] font-medium text-[#71717A] pt-1">
                    — {ex.author} (Sample)
                  </p>
                )}
              </div>
            </div>

            <figcaption className="mt-4 pt-3 border-t border-[#E4E4E7] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#71717A] line-clamp-1">{ex.note}</span>
              {onApplyExample && ex.applyPayload && (
                <button
                  type="button"
                  onClick={() => {
                    onApplyExample(ex.applyPayload!);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] shrink-0 cursor-pointer"
                >
                  <span>Load</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionContainer>
  );
};
