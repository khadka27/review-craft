"use client";

import React from "react";
import { Star, ThumbsUp, MessageSquare, Image as ImageIcon } from "lucide-react";

interface ReviewIllustrationProps {
  platformName: string;
  accentHex?: string;
  variant?: "review" | "social" | "software" | "travel" | "entertainment" | "generic";
  activeMarker: number | null;
  onSelectMarker?: (id: number) => void;
}

export const ReviewIllustration: React.FC<ReviewIllustrationProps> = ({
  platformName,
  accentHex = "#7C3AED",
  variant = "review",
  activeMarker,
  onSelectMarker,
}) => {
  const markerClass = (id: number) =>
    `inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold transition-all cursor-pointer border shadow-xs ${
      activeMarker === id
        ? "bg-[#7C3AED] text-white border-[#7C3AED] scale-110 ring-4 ring-[#7C3AED]/15"
        : "bg-white text-[#18181B] border-[#E4E4E7] hover:border-[#7C3AED] hover:text-[#7C3AED]"
    }`;

  const blockHighlight = (id: number) =>
    `rounded-lg transition-all p-2.5 -m-1 ${
      activeMarker === id
        ? "bg-[#F5F3FF]/80 ring-1 ring-[#7C3AED]/40"
        : "hover:bg-[#FAFAFA]"
    }`;

  return (
    <figure className="relative rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
          {platformName} UI Anatomy
        </span>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-white border border-[#E4E4E7] text-[#52525B]">
          Fictional Interface Diagram
        </span>
      </div>

      {/* Simulated Mockup Frame */}
      <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 sm:p-5 space-y-3.5 shadow-2xs">
        {/* 1. Profile Identity */}
        <div
          onClick={() => onSelectMarker?.(1)}
          className={`flex items-center justify-between gap-3 cursor-pointer ${blockHighlight(1)}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ backgroundColor: accentHex }}
            >
              JM
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-[#18181B] truncate">
                  Jordan Mercer
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[#71717A]">
                  {variant === "social" ? "@jordan_ui" : "Sample Profile"}
                </span>
              </div>
              <p className="text-xs text-[#71717A]">
                {variant === "travel"
                  ? "Stayed 3 nights · October"
                  : variant === "software"
                    ? "Product Designer · 51–200 emp."
                    : variant === "social"
                      ? "@jordan.ux · 2h ago"
                      : "12 sample entries · Sample Member"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(1);
            }}
            aria-label="Inspect part 1: Identity header"
            className={markerClass(1)}
          >
            1
          </button>
        </div>

        {/* 2. Rating & Date Row (or Engagement Context for Social) */}
        <div
          onClick={() => onSelectMarker?.(2)}
          className={`flex items-center justify-between gap-3 cursor-pointer ${blockHighlight(2)}`}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            {variant !== "social" ? (
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="w-4 h-4"
                    fill={accentHex}
                    stroke={accentHex}
                  />
                ))}
              </div>
            ) : (
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-md text-white"
                style={{ backgroundColor: accentHex }}
              >
                Sample Thread
              </span>
            )}
            <span className="text-xs text-[#71717A]">Nov 24, 2026</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(2);
            }}
            aria-label="Inspect part 2: Rating and timestamp"
            className={markerClass(2)}
          >
            2
          </button>
        </div>

        {/* 3. Body & Headline */}
        <div
          onClick={() => onSelectMarker?.(3)}
          className={`flex items-start justify-between gap-3 cursor-pointer ${blockHighlight(3)}`}
        >
          <div className="space-y-1.5 min-w-0">
            <p className="text-sm font-semibold text-[#18181B]">
              Clear visual pacing across narrow viewports
            </p>
            <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
              Testing 2–3 lines of fictional feedback helps confirm comfortable line height, safe truncation boundaries, and star alignment on 375px screens.
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(3);
            }}
            aria-label="Inspect part 3: Content hierarchy"
            className={`${markerClass(3)} shrink-0`}
          >
            3
          </button>
        </div>

        {/* 4. Actions / Media Footer */}
        <div
          onClick={() => onSelectMarker?.(4)}
          className={`flex items-center justify-between gap-3 pt-2 border-t border-[#E4E4E7] cursor-pointer ${blockHighlight(4)}`}
        >
          <div className="flex items-center gap-4 text-xs text-[#71717A]">
            <span className="inline-flex items-center gap-1">
              <ThumbsUp className="w-3.5 h-3.5" /> 24 Helpful
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" /> Reply
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5" /> Optional Media
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(4);
            }}
            aria-label="Inspect part 4: Interactions and metadata"
            className={markerClass(4)}
          >
            4
          </button>
        </div>
      </div>

      <figcaption className="mt-3 text-[11px] text-[#71717A]">
        Click any numbered badge (1–4) or corresponding explanation to highlight its structural role.
      </figcaption>
    </figure>
  );
};
