"use client";

import React, { useEffect, useState } from "react";
import { List, X, ArrowUp } from "lucide-react";
import type { TocHeading } from "@/lib/editorial-markdown";

interface FloatingNotionTocProps {
  headings: TocHeading[];
}

export const FloatingNotionToc: React.FC<FloatingNotionTocProps> = ({ headings }) => {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const [expanded, setExpanded] = useState<boolean>(true);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const jumpToHeading = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop Notion-Style Sticky Left Sidebar Rail */}
      <nav
        aria-label="Article table of contents"
        className="hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2"
        onMouseEnter={() => setExpanded(true)}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            On this page
          </span>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Collapse table of contents labels" : "Expand table of contents labels"}
            className="text-[11px] text-[#94A3B8] hover:text-[#111827] px-1.5 py-0.5 rounded transition-colors"
          >
            {expanded ? "Lines" : "Full"}
          </button>
        </div>

        {/* Minimal Notion line indicators + full labels */}
        <ul className="space-y-1 border-l border-[#E2E8F0] pl-3">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => jumpToHeading(h.id)}
                  onFocus={() => setExpanded(true)}
                  title={h.text}
                  className={`group w-full text-left flex items-center gap-2 py-1 rounded-r-md transition-colors ${
                    h.level === 3 ? "pl-3" : ""
                  } ${
                      isActive
                        ? "text-[#7C3AED] font-semibold"
                        : "text-[#64748B] hover:text-[#111827]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`shrink-0 h-[2px] rounded-full transition-all ${
                        h.level === 3 ? "w-2.5" : "w-4"
                      } ${
                        isActive
                          ? "bg-[#7C3AED] w-5"
                        : "bg-[#CBD5E1] group-hover:bg-[#64748B]"
                    }`}
                  />
                  {expanded && (
                    <span className="text-[13px] leading-snug line-clamp-2">
                      {h.text}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => {
              const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#111827] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Floating TOC Pill & Bottom Sheet */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open table of contents"
          className="fixed bottom-5 right-4 z-30 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/95 backdrop-blur border border-[#E2E8F0] shadow-lg text-xs font-semibold text-[#111827] hover:border-[#7C3AED]"
        >
          <List className="w-4 h-4 text-[#7C3AED]" />
          <span>Contents</span>
        </button>

        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[1px] flex items-end"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileOpen(false);
            }}
          >
            <div className="w-full max-h-[75vh] bg-white rounded-t-2xl border-t border-[#E2E8F0] shadow-2xl p-5 flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <span className="text-sm font-semibold text-[#111827]">Table of Contents</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close table of contents"
                  className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ul className="mt-3 overflow-y-auto space-y-1.5 pb-4">
                {headings.map((h) => {
                  const isActive = activeId === h.id;
                  return (
                    <li key={h.id}>
                      <button
                        type="button"
                        onClick={() => jumpToHeading(h.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          h.level === 3 ? "pl-6 text-[13px]" : "font-medium"
                        } ${
                          isActive
                            ? "bg-[#F5F3FF] text-[#7C3AED] font-semibold"
                            : "text-[#334155] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        {h.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
