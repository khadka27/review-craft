import React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { FOOTER_REGIONS } from "@/config/footer-navigation";

export const FooterRegionSelector: React.FC = () => {
  return (
    <div className="border-t border-[#27272F] py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#FAFAFA]">
        <Globe className="w-4 h-4 text-[#A78BFA] shrink-0" />
        <span>Regional resources</span>
      </div>

      <nav aria-label="Regional resources" className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {FOOTER_REGIONS.map((region) => (
          <Link
            key={region.id}
            href={region.href}
            className="text-[13px] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
          >
            {region.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};
