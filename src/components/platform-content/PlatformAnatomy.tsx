"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";
import { ProductFeedbackIllustration } from "@/components/illustrations/ProductFeedbackIllustration";
import { ChatIllustration } from "@/components/illustrations/ChatIllustration";
import { DocumentIllustration } from "@/components/illustrations/DocumentIllustration";
import { PaymentSafetyIllustration } from "@/components/illustrations/PaymentSafetyIllustration";
import { ReviewIllustration } from "@/components/illustrations/ReviewIllustration";

interface PlatformAnatomyProps {
  content: NormalizedPlatformContent;
  onFocusControl?: (tab: "content" | "design" | "device" | "media" | "settings") => void;
}

export const PlatformAnatomy: React.FC<PlatformAnatomyProps> = ({
  content,
  onFocusControl,
}) => {
  const [activeMarker, setActiveMarker] = useState<number | null>(1);

  const renderIllustration = () => {
    if (content.variant === "ecommerce") {
      return (
        <ProductFeedbackIllustration
          platformName={content.displayName}
          accentHex={content.accentHex}
          activeMarker={activeMarker}
          onSelectMarker={setActiveMarker}
        />
      );
    }
    if (content.variant === "messaging") {
      return (
        <ChatIllustration
          platformName={content.displayName}
          accentHex={content.accentHex}
          activeMarker={activeMarker}
          onSelectMarker={setActiveMarker}
        />
      );
    }
    if (content.variant === "invoice") {
      return (
        <DocumentIllustration
          platformName={content.displayName}
          activeMarker={activeMarker}
          onSelectMarker={setActiveMarker}
        />
      );
    }
    if (content.variant === "payment") {
      return <PaymentSafetyIllustration platformName={content.displayName} />;
    }
    return (
      <ReviewIllustration
        platformName={content.displayName}
        accentHex={content.accentHex}
        variant={content.variant}
        activeMarker={activeMarker}
        onSelectMarker={setActiveMarker}
      />
    );
  };

  return (
    <SectionContainer surface="muted" ariaLabelledBy="platform-anatomy-heading">
      <SectionHeading
        eyebrow="Interface Anatomy"
        heading={content.anatomyHeading}
        headingId="platform-anatomy-heading"
        description={content.anatomyIntro}
      />

      <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Visual Diagram */}
        <div className="lg:col-span-6">{renderIllustration()}</div>

        {/* Right Interactive Explanations (zero nested card-inside-card clutter) */}
        <div className="lg:col-span-6 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
          {content.anatomyParts.map((part) => {
            const isSelected = activeMarker === part.id;
            return (
              <div
                key={part.id}
                onMouseEnter={() => setActiveMarker(part.id)}
                className={`py-4 sm:py-5 px-3 -mx-3 rounded-xl transition-colors ${
                  isSelected ? "bg-[#FFFFFF]" : ""
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveMarker(part.id)}
                    aria-pressed={isSelected}
                    className={`shrink-0 mt-0.5 w-7 h-7 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                        : "bg-white text-[#18181B] border-[#E4E4E7] hover:border-[#7C3AED]"
                    }`}
                  >
                    {part.id}
                  </button>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveMarker(part.id)}
                      className="text-left text-[15px] sm:text-base font-semibold text-[#18181B] hover:text-[#7C3AED] transition-colors cursor-pointer"
                    >
                      {part.element}
                    </button>
                    <p className="text-sm text-[#52525B] leading-relaxed">
                      {part.realRole}
                    </p>
                    {onFocusControl && part.focusTab && part.linkLabel && (
                      <button
                        type="button"
                        onClick={() => onFocusControl(part.focusTab!)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#7C3AED] hover:text-[#6D28D9] pt-0.5 cursor-pointer"
                      >
                        <span>{part.linkLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
};
