"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import type { FooterDirectoryCategory } from "@/config/footer-navigation";

interface FooterPlatformDirectoryProps {
  categories: FooterDirectoryCategory[];
}

export const FooterPlatformDirectory: React.FC<FooterPlatformDirectoryProps> = ({
  categories,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-t border-[#27272F] py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FAFAFA] hover:text-[#A78BFA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
        >
          <span>Explore all platforms</span>
          <ChevronDown
            className={`w-4 h-4 text-[#85858F] transition-transform duration-150 ${
              expanded ? "rotate-180 text-[#A78BFA]" : ""
            }`}
          />
        </button>

        <Link
          href="/#platforms"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
        >
          <span>Platform directory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Always rendered in SSR HTML for crawlability; smoothly disclosed visually when expanded */}
      <div
        className={`grid transition-all duration-200 ${
          expanded ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {categories.map((cat) => (
            <div key={cat.category} className="space-y-2">
              <div className="flex items-center justify-between border-b border-[#27272F] pb-1.5">
                <Link
                  href={cat.directoryHref}
                  className="text-xs font-semibold text-[#FAFAFA] hover:text-[#A78BFA] transition-colors"
                >
                  {cat.label}
                </Link>
                <span className="text-[11px] text-[#85858F] tabular-nums">
                  {cat.platforms.length}
                </span>
              </div>
              <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
                {cat.platforms.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={p.href}
                      className="text-[12.5px] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
