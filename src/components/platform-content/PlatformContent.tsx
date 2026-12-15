import React from "react";
import { Shield } from "lucide-react";
import type {
  NormalizedExampleItem,
  NormalizedPlatformContent,
} from "@/lib/platform-content-adapter";
import { PlatformIntroduction } from "./PlatformIntroduction";
import { PlatformAnatomy } from "./PlatformAnatomy";
import { HowItWorks } from "./HowItWorks";
import { PlatformFeatureBento } from "./PlatformFeatureBento";
import { PlatformUseCases } from "./PlatformUseCases";
import { ExampleGallery } from "./ExampleGallery";
import { DeviceAndCapabilities } from "./DeviceAndCapabilities";
import { PlatformDeepDive } from "./PlatformDeepDive";
import {
  RelatedToolsSection,
  PlatformFAQSection,
  RelatedArticlesSection,
  PlatformCTASection,
} from "./PlatformDirectoryFaqCta";

interface PlatformContentProps {
  content: NormalizedPlatformContent;
  onFocusControl?: (tab: "content" | "design" | "device" | "media" | "settings") => void;
  onApplyExample?: (payload: NonNullable<NormalizedExampleItem["applyPayload"]>) => void;
}

export const PlatformContent: React.FC<PlatformContentProps> = ({
  content,
  onFocusControl,
  onApplyExample,
}) => {
  return (
    <div className="w-full bg-white text-[#18181B]">
      {/* 1. Platform Introduction */}
      <PlatformIntroduction content={content} />

      {/* 2. Visual Interface Anatomy */}
      <PlatformAnatomy content={content} onFocusControl={onFocusControl} />

      {/* 3. How to Use */}
      <HowItWorks content={content} />

      {/* 4. Asymmetric Feature Bento Grid */}
      <PlatformFeatureBento content={content} />

      {/* 5. Practical Use Cases */}
      <PlatformUseCases content={content} />

      {/* 6. Educational Example Gallery */}
      <ExampleGallery content={content} onApplyExample={onApplyExample} />

      {/* 7 & 8. Alternating Customization Capabilities + Device & Export Specs */}
      <DeviceAndCapabilities content={content} />

      {/* 9. Platform-Specific Educational Deep Dive (when defined) */}
      <PlatformDeepDive content={content} />

      {/* 10. Related Platform Tools Directory */}
      <RelatedToolsSection content={content} />

      {/* 11. Accessible Minimal FAQ Accordion */}
      <PlatformFAQSection content={content} />

      {/* 12. Related Articles & Design Guides */}
      <RelatedArticlesSection content={content} />

      {/* 13. Independent Prototyping Disclosure Strip + Final Compact CTA */}
      <section className="border-t border-[#E4E4E7] bg-white py-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 text-xs sm:text-[13px] text-[#71717A] leading-relaxed">
            <Shield className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
            <p>
              <strong className="font-semibold text-[#18181B]">Independent UI Tool Notice:</strong>{" "}
              ReviewCraft is an independent visual prototyping tool and is not affiliated with, sponsored by, or endorsed by {content.displayName} or any third-party brand shown. Generated screenshots are strictly fictional sample mockups for design, demos, software testing, and education.
            </p>
          </div>
        </div>
      </section>

      <PlatformCTASection content={content} />
    </div>
  );
};
