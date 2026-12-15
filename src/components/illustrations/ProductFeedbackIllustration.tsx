"use client";

import React from "react";
import { Star, ThumbsUp, Image as ImageIcon } from "lucide-react";

interface ProductFeedbackIllustrationProps {
  platformName: string;
  accentHex?: string;
  activeMarker: number | null;
  onSelectMarker?: (id: number) => void;
}

export const ProductFeedbackIllustration: React.FC<ProductFeedbackIllustrationProps> = ({
  platformName,
  accentHex = "#FF9900",
  activeMarker,
  onSelectMarker,
}) => {
  const markerClass = (id: number) =>
    `inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold transition-all cursor-pointer border shrink-0 ${
      activeMarker === id
        ? "bg-[#7C3AED] text-white border-[#7C3AED] scale-110 ring-4 ring-[#7C3AED]/15"
        : "bg-white text-[#18181B] border-[#E4E4E7] hover:border-[#7C3AED] hover:text-[#7C3AED]"
    }`;

  const highlight = (id: number) =>
    `rounded-lg transition-all p-2 -m-1 cursor-pointer ${
      activeMarker === id
        ? "bg-[#F5F3FF]/85 ring-1 ring-[#7C3AED]/40"
        : "hover:bg-[#FAFAFA]"
    }`;

  return (
    <figure className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
          {platformName} Product Feedback Anatomy
        </span>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-white border border-[#E4E4E7] text-[#52525B]">
          Sample PDP Wireframe
        </span>
      </div>

      <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 sm:p-5 space-y-3 shadow-2xs">
        {/* 1. Buyer Profile */}
        <div onClick={() => onSelectMarker?.(1)} className={`flex items-center justify-between gap-2 ${highlight(1)}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-zinc-200 text-zinc-700 font-semibold text-xs flex items-center justify-center">
              HM
            </div>
            <div>
              <p className="text-sm font-medium text-[#18181B]">Hannah Miller</p>
              <p className="text-[11px] text-[#71717A]">Sample Buyer Profile</p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(1);
            }}
            aria-label="Inspect part 1: Shopper profile"
            className={markerClass(1)}
          >
            1
          </button>
        </div>

        {/* 2. Inline Rating + Bold Headline */}
        <div onClick={() => onSelectMarker?.(2)} className={`flex items-start justify-between gap-2 ${highlight(2)}`}>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-3.5 h-3.5" fill={accentHex} stroke={accentHex} />
                ))}
              </div>
              <span className="text-sm font-bold text-[#18181B]">
                Fits cleanly under standard kitchen cabinets
              </span>
            </div>
            <p className="text-xs text-[#71717A]">Reviewed in sample region · Nov 19, 2026</p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(2);
            }}
            aria-label="Inspect part 2: Rating bar and bold headline"
            className={markerClass(2)}
          >
            2
          </button>
        </div>

        {/* 3. Variant Line */}
        <div onClick={() => onSelectMarker?.(3)} className={`flex items-center justify-between gap-2 ${highlight(3)}`}>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#52525B] font-medium">Style: Matte Black</span>
            <span className="text-[#D4D4D8]">|</span>
            <span className="text-[#52525B]">Size: Compact 250g</span>
            <span className="text-[#D4D4D8]">|</span>
            <span className="font-semibold text-[#B45309]">Sample Label</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(3);
            }}
            aria-label="Inspect part 3: Variation and badge line"
            className={markerClass(3)}
          >
            3
          </button>
        </div>

        {/* 4. Feedback Body, Photo Strip & Helpful Votes */}
        <div onClick={() => onSelectMarker?.(4)} className={`flex items-start justify-between gap-2 ${highlight(4)}`}>
          <div className="space-y-2.5 flex-1">
            <p className="text-xs sm:text-[13px] text-[#3F3F46] leading-relaxed">
              Testing 2–3 sentences plus a square buyer photo strip helps verify vertical card flow on desktop product pages and mobile feeds.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-14 h-14 rounded-lg border border-dashed border-[#D4D4D8] bg-[#FAFAFA] flex flex-col items-center justify-center text-[10px] text-[#71717A]">
                <ImageIcon className="w-4 h-4 mb-0.5" />
                Photo 1
              </div>
              <div className="w-14 h-14 rounded-lg border border-dashed border-[#D4D4D8] bg-[#FAFAFA] flex flex-col items-center justify-center text-[10px] text-[#71717A]">
                <ImageIcon className="w-4 h-4 mb-0.5" />
                Photo 2
              </div>
            </div>
            <div className="flex items-center gap-2 pt-1 text-xs text-[#71717A]">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] text-[#18181B] font-medium">
                <ThumbsUp className="w-3 h-3" /> Helpful
              </span>
              <span>18 people found this helpful</span>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(4);
            }}
            aria-label="Inspect part 4: Body text, thumbnails, and helpful actions"
            className={markerClass(4)}
          >
            4
          </button>
        </div>
      </div>

      <figcaption className="mt-3 text-[11px] text-[#71717A]">
        Illustrative ecommerce UI structure; badges represent mockup placeholders rather than genuine buyer claims.
      </figcaption>
    </figure>
  );
};
