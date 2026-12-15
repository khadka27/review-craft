import React from "react";
import { FOOTER_NAV_GROUPS } from "@/config/footer-navigation";
import { FooterBrand } from "./FooterBrand";
import { FooterLinkGroup } from "./FooterLinkGroup";
import { FooterMobileAccordion } from "./FooterMobileAccordion";

export const FooterNavigation: React.FC = () => {
  return (
    <div className="py-10 sm:py-12">
      {/* Desktop & Tablet Responsive CSS Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_repeat(5,1fr)] gap-8 xl:gap-8">
        <div className="xl:pr-4">
          <FooterBrand />
        </div>

        {/* Tablet (md to lg): 3-col / 5-col navigation columns */}
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 xl:contents gap-8">
          {FOOTER_NAV_GROUPS.map((group) => (
            <FooterLinkGroup key={group.id} group={group} />
          ))}
        </div>
      </div>

      {/* Dedicated Mobile Accordion below 768px */}
      <div className="mt-8">
        <FooterMobileAccordion groups={FOOTER_NAV_GROUPS} />
      </div>
    </div>
  );
};
