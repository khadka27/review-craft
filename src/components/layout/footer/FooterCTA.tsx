import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const FooterCTA: React.FC = () => {
  return (
    <div className="relative overflow-hidden border-b border-[#27272F] py-10 sm:py-12">
      {/* Soft restrained purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[200px] rounded-full bg-[#7C3AED]/10 blur-3xl"
      />

      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#FAFAFA] leading-tight">
            Your next design starts here.
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
            Explore creative tools, build interface mockups and discover practical design resources.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/studio"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101014]"
          >
            <span>Explore All Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/guides"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#27272F] bg-[#18181F] hover:bg-[#22222C] hover:border-[#3F3F46] text-[#FAFAFA] text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            Browse UI Guides
          </Link>
        </div>
      </div>
    </div>
  );
};
