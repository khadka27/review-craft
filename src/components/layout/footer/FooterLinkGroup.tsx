import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FooterNavGroup } from "@/config/footer-navigation";

interface FooterLinkGroupProps {
  group: FooterNavGroup;
}

export const FooterLinkGroup: React.FC<FooterLinkGroupProps> = ({ group }) => {
  return (
    <nav aria-label={group.title} className="space-y-3.5">
      <h3 className="text-[14px] font-semibold text-[#FAFAFA]">{group.title}</h3>
      <ul className="space-y-2.5">
        {group.links.map((link) => (
          <li key={link.id}>
            <Link
              href={link.href}
              className={`group inline-flex items-center gap-1 text-[13.5px] leading-[1.6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded ${
                link.isDirectoryCta
                  ? "text-[#A78BFA] hover:text-[#FAFAFA] font-medium pt-1"
                  : "text-[#A1A1AA] hover:text-[#FAFAFA]"
              }`}
            >
              <span>{link.label}</span>
              {link.isDirectoryCta && (
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
