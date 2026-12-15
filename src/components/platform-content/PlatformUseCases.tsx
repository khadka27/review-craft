import React from "react";
import { Layout, Smartphone, Eye, ShieldCheck, Presentation, FileText } from "lucide-react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";

interface PlatformUseCasesProps {
  content: NormalizedPlatformContent;
}

const USE_CASE_ICONS = [Layout, Smartphone, Eye, ShieldCheck, Presentation, FileText];

export const PlatformUseCases: React.FC<PlatformUseCasesProps> = ({ content }) => {
  return (
    <SectionContainer surface="white" ariaLabelledBy="platform-usecases-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Sticky Intro */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <SectionHeading
            eyebrow="Practical Applications"
            heading={`Where Teams Use ${content.displayName} Mockups`}
            headingId="platform-usecases-heading"
            description="Practical interface prototyping, visual quality assurance, and team presentations without relying on real user data."
          />
        </div>

        {/* Right Clean Icon List with Subtle Horizontal Hairlines */}
        <div className="lg:col-span-7 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
          {content.useCases.map((uc, idx) => {
            const Icon = USE_CASE_ICONS[idx % USE_CASE_ICONS.length];
            return (
              <div key={uc.title} className="py-5 sm:py-6 flex items-start gap-4">
                <div className="shrink-0 mt-0.5 w-9 h-9 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#7C3AED]" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-[#18181B] mb-1">
                    {uc.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {uc.description}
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
