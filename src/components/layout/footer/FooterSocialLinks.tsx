import React from "react";
import Link from "next/link";
import { Mail, MessageSquare } from "lucide-react";

export const FooterSocialLinks: React.FC = () => {
  return (
    <div className="flex items-center gap-2.5 pt-1">
      <Link
        href="/contact"
        aria-label="Contact ReviewCraft support"
        title="Contact ReviewCraft"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#27272F] bg-[#18181F] hover:border-[#3F3F46] hover:text-[#FAFAFA] text-xs font-medium text-[#A1A1AA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
      >
        <Mail className="w-3.5 h-3.5" />
        <span>Contact</span>
      </Link>
      <Link
        href="/guides"
        aria-label="Explore UI guides"
        title="UI Design Resources"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#27272F] bg-[#18181F] hover:border-[#3F3F46] hover:text-[#FAFAFA] text-xs font-medium text-[#A1A1AA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span>Resources</span>
      </Link>
    </div>
  );
};
