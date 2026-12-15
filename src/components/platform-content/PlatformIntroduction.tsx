import React from "react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";
import { RatingDistribution } from "@/components/illustrations/RatingDistribution";
import { PaymentSafetyIllustration } from "@/components/illustrations/PaymentSafetyIllustration";

interface PlatformIntroductionProps {
  content: NormalizedPlatformContent;
}

export const PlatformIntroduction: React.FC<PlatformIntroductionProps> = ({ content }) => {
  const showSideVisual =
    content.capabilities.supportsRatings || content.variant === "payment";

  return (
    <SectionContainer surface="white" ariaLabelledBy="seo-overview-heading">
      <div
        className={
          showSideVisual
            ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            : "max-w-3xl"
        }
      >
        <div className={showSideVisual ? "lg:col-span-7" : ""}>
          <SectionHeading
            eyebrow={content.introEyebrow}
            heading={content.introHeading}
            headingId="seo-overview-heading"
          />
          <div className="mt-5 space-y-4">
            {content.introParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-[16px] sm:text-[17px] text-[#52525B] leading-[1.75]"
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {showSideVisual && (
          <div className="lg:col-span-5">
            {content.variant === "payment" ? (
              <PaymentSafetyIllustration platformName={content.displayName} />
            ) : (
              <RatingDistribution accentHex={content.accentHex} />
            )}
          </div>
        )}
      </div>
    </SectionContainer>
  );
};
