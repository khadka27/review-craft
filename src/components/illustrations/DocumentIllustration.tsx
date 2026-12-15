"use client";

import React from "react";

interface DocumentIllustrationProps {
  platformName: string;
  activeMarker: number | null;
  onSelectMarker?: (id: number) => void;
}

export const DocumentIllustration: React.FC<DocumentIllustrationProps> = ({
  platformName,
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
      activeMarker === id ? "bg-[#F5F3FF]/85 ring-1 ring-[#7C3AED]/40" : "hover:bg-[#FAFAFA]"
    }`;

  return (
    <figure className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
          {platformName} Document Structure
        </span>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white border border-[#E4E4E7] text-[#52525B]">
          Sample Layout Only
        </span>
      </div>

      <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 sm:p-5 space-y-3 shadow-2xs text-xs">
        {/* 1. Merchant & Order Header */}
        <div onClick={() => onSelectMarker?.(1)} className={`flex items-center justify-between gap-2 ${highlight(1)}`}>
          <div>
            <p className="font-bold text-[#18181B] text-sm">Sample Storefront LLC</p>
            <p className="text-[#71717A]">Order #SAMPLE-1042 · Dec 2026</p>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); onSelectMarker?.(1); }} className={markerClass(1)}>
            1
          </button>
        </div>

        {/* 2. Billing & Shipping Columns */}
        <div onClick={() => onSelectMarker?.(2)} className={`flex items-center justify-between gap-2 border-y border-[#E4E4E7] py-2 ${highlight(2)}`}>
          <div className="grid grid-cols-2 gap-4 flex-1 text-[11px]">
            <div>
              <span className="font-semibold text-[#18181B] block">Billing Demo</span>
              <span className="text-[#71717A]">Alex Vance · Sample City</span>
            </div>
            <div>
              <span className="font-semibold text-[#18181B] block">Payment Method</span>
              <span className="text-[#71717A]">Sample Card •••• 0000</span>
            </div>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); onSelectMarker?.(2); }} className={markerClass(2)}>
            2
          </button>
        </div>

        {/* 3. Line Items Table */}
        <div onClick={() => onSelectMarker?.(3)} className={`flex items-center justify-between gap-2 ${highlight(3)}`}>
          <div className="flex-1 space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-[#52525B]">
              <span>1 × Sample Desk Lamp</span>
              <span>$48.00</span>
            </div>
            <div className="flex justify-between text-[11px] text-[#71717A]">
              <span>Shipping &amp; Tax</span>
              <span>$3.84</span>
            </div>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); onSelectMarker?.(3); }} className={markerClass(3)}>
            3
          </button>
        </div>

        {/* 4. Grand Total + Sample Badge */}
        <div onClick={() => onSelectMarker?.(4)} className={`flex items-center justify-between gap-2 pt-2 border-t border-[#E4E4E7] ${highlight(4)}`}>
          <div className="flex items-center gap-3">
            <span className="font-bold text-sm text-[#18181B]">Total: $51.84</span>
            <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[#71717A]">
              Sample Document
            </span>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); onSelectMarker?.(4); }} className={markerClass(4)}>
            4
          </button>
        </div>
      </div>

      <figcaption className="mt-3 text-[11px] text-[#71717A]">
        Clearly labeled sample invoice structure for print-safe UI and e-commerce billing layout QA.
      </figcaption>
    </figure>
  );
};
