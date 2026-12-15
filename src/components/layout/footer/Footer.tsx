import React from "react";
import { buildFooterPlatformDirectory } from "@/config/footer-navigation";
import { FooterCTA } from "./FooterCTA";
import { FooterNavigation } from "./FooterNavigation";
import { FooterPlatformDirectory } from "./FooterPlatformDirectory";
import { FooterRegionSelector } from "./FooterRegionSelector";
import { FooterWordmark } from "./FooterWordmark";
import { FooterLegalBar } from "./FooterLegalBar";

export const Footer: React.FC = () => {
  const directoryCategories = buildFooterPlatformDirectory();

  return (
    <footer
      className="bg-[#101014] text-[#FAFAFA] border-t border-[#27272F]"
      suppressHydrationWarning={true}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* 1. Pre-Footer CTA */}
        <FooterCTA />

        {/* 2. Brand & Primary Navigation (6-col desktop / 3-col tablet / accordion mobile) */}
        <FooterNavigation />

        {/* 3. Server-Rendered Expandable Platform Directory */}
        <FooterPlatformDirectory categories={directoryCategories} />

        {/* 4. Regional Resources */}
        <FooterRegionSelector />

        {/* 5. Oversized Decorative Wordmark */}
        <FooterWordmark />

        {/* 6. Independence Notice & Bottom Legal Utility Bar */}
        <FooterLegalBar />
      </div>
    </footer>
  );
};

export default Footer;
