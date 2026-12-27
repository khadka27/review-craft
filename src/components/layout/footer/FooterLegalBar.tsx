"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FOOTER_LEGAL_LINKS } from "@/config/footer-navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export const FooterLegalBar: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="border-t border-[#27272F] py-5 sm:py-6 space-y-4">
      {/* Concise Independence & Responsible-Use Disclosure */}
      <p className="text-[12.5px] text-[#85858F] leading-relaxed max-w-4xl">
        ReviewCraft is an independent visual prototyping platform and is not affiliated with or endorsed by the platforms represented in its templates. Generated examples are fictional demonstrations.
      </p>

      {/* Bottom Utility Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12.5px] text-[#85858F]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <span suppressHydrationWarning={true}>
            © {currentYear} ReviewCraft. All rights reserved.
          </span>
          <LanguageSwitcher />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {FOOTER_LEGAL_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("rc-open-cookie-settings"))}
            className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors duration-150 cursor-pointer"
          >
            Cookie settings
          </button>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors duration-150 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
