"use client";

import React, { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface ShareArticleButtonProps {
  canonicalPath: string;
  title: string;
}

export const ShareArticleButton: React.FC<ShareArticleButtonProps> = ({
  canonicalPath,
  title,
}) => {
  const [copied, setCopied] = useState(false);

  const copyUrl = async () => {
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${canonicalPath}`
        : `https://www.fakereviewgenerator.com${canonicalPath}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const shareText = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(`https://www.fakereviewgenerator.com${canonicalPath}`);

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={copyUrl}
        aria-label="Copy article link"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-medium text-[#111827] transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#059669]" />
            <span className="text-[#059669]">Copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5 text-[#64748B]" />
            <span>Copy link</span>
          </>
        )}
      </button>
      <a
        href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-medium text-[#64748B] hover:text-[#111827] transition-colors"
      >
        Share on X
      </a>
    </div>
  );
};
