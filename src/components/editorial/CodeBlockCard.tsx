"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockCardProps {
  code: string;
  language?: string;
}

export const CodeBlockCard: React.FC<CodeBlockCardProps> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6 rounded-xl border border-[#E2E8F0] bg-[#0F172A] overflow-hidden shadow-xs">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1E293B] border-b border-slate-700/80 text-xs text-slate-300">
        <span className="font-mono uppercase tracking-wider text-[11px] text-slate-400">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
};
