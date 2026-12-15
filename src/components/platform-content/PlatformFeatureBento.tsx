import React from "react";
import { SlidersHorizontal, Image as ImageIcon, ShieldCheck, Smartphone } from "lucide-react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";

interface PlatformFeatureBentoProps {
  content: NormalizedPlatformContent;
}

const FEATURE_ICONS = [SlidersHorizontal, ImageIcon, Smartphone, ShieldCheck];

export const PlatformFeatureBento: React.FC<PlatformFeatureBentoProps> = ({ content }) => {
  return (
    <SectionContainer surface="muted" ariaLabelledBy="platform-features-heading">
      <SectionHeading
        eyebrow="Capabilities"
        heading={`Platform-Specific Capabilities for ${content.displayName}`}
        headingId="platform-features-heading"
      />

      <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {content.features.map((feat, idx) => {
          const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
          const isWide = feat.span === "wide";
          return (
            <article
              key={feat.id}
              className={`rounded-2xl border border-[#E4E4E7] bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#D4D4D8] ${
                isWide ? "md:col-span-2" : "md:col-span-1"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#F5F3FF] text-[#7C3AED] text-[11px] font-semibold">
                  {feat.badge}
                </span>
                <Icon className="w-4 h-4 text-[#71717A]" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#18181B] mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{feat.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </SectionContainer>
  );
};
