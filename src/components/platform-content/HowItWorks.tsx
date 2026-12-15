import React from "react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";

interface HowItWorksProps {
  content: NormalizedPlatformContent;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ content }) => {
  return (
    <SectionContainer surface="white" ariaLabelledBy="seo-howto-heading">
      <SectionHeading
        eyebrow="Workflow"
        heading={`How to Use ${content.displayName}`}
        headingId="seo-howto-heading"
        description="Build, preview, and export clean sample screenshots directly in your browser in four straightforward steps."
      />

      <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        {/* Desktop subtle horizontal connector */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-5 left-6 right-16 h-px bg-[#E4E4E7]"
        />

        {content.howToSteps.map((step) => (
          <div key={step.name} className="relative flex flex-col">
            <div className="inline-flex items-center gap-3 mb-4 bg-white pr-3 w-fit relative z-10">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] text-sm font-bold text-[#7C3AED] tabular-nums">
                {step.number}
              </span>
            </div>
            <h3 className="text-base font-semibold text-[#18181B] mb-2">
              {step.name}
            </h3>
            <p className="text-sm text-[#52525B] leading-relaxed">{step.text}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
};
