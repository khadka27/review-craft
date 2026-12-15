"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import type { FooterNavGroup } from "@/config/footer-navigation";

interface FooterMobileAccordionProps {
  groups: FooterNavGroup[];
}

export const FooterMobileAccordion: React.FC<FooterMobileAccordionProps> = ({ groups }) => {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  const toggleGroup = (id: string) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="md:hidden divide-y divide-[#27272F] border-t border-b border-[#27272F]">
      {groups.map((group) => {
        const isOpen = Boolean(openMap[group.id]);
        return (
          <div key={group.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleGroup(group.id)}
              className="w-full py-4 flex items-center justify-between text-left text-[14px] font-semibold text-[#FAFAFA] hover:text-[#A78BFA] transition-colors cursor-pointer"
            >
              <span>{group.title}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#85858F] transition-transform duration-150 ${
                  isOpen ? "rotate-180 text-[#A78BFA]" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-150 ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-4" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <ul className="overflow-hidden space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1.5 text-[13.5px] py-0.5 transition-colors ${
                        link.isDirectoryCta
                          ? "text-[#A78BFA] font-medium"
                          : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.isDirectoryCta && <ArrowRight className="w-3.5 h-3.5" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
};
