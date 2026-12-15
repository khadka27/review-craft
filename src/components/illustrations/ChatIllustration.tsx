"use client";

import React from "react";
import { ArrowLeft, Phone, Video, Send } from "lucide-react";

interface ChatIllustrationProps {
  platformName: string;
  accentHex?: string;
  activeMarker: number | null;
  onSelectMarker?: (id: number) => void;
}

export const ChatIllustration: React.FC<ChatIllustrationProps> = ({
  platformName,
  accentHex = "#0084FF",
  activeMarker,
  onSelectMarker,
}) => {
  const markerClass = (id: number) =>
    `inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold transition-all cursor-pointer border shrink-0 ${
      activeMarker === id
        ? "bg-[#7C3AED] text-white border-[#7C3AED] scale-110 ring-4 ring-[#7C3AED]/15"
        : "bg-white text-[#18181B] border-[#E4E4E7] hover:border-[#7C3AED] hover:text-[#7C3AED]"
    }`;

  const ringIf = (id: number) =>
    activeMarker === id ? "ring-2 ring-[#7C3AED]/50" : "";

  return (
    <figure className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
          {platformName} Layout Diagram
        </span>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-white border border-[#E4E4E7] text-[#52525B]">
          390px Logical Reference
        </span>
      </div>

      <div className="max-w-[340px] mx-auto rounded-2xl border border-[#E4E4E7] bg-white overflow-hidden shadow-xs">
        {/* 1. Conversation Header */}
        <div
          onClick={() => onSelectMarker?.(1)}
          className={`flex items-center justify-between px-3.5 py-2.5 border-b border-[#E4E4E7] bg-[#FAFAFA] cursor-pointer ${ringIf(1)}`}
        >
          <div className="flex items-center gap-2.5">
            <ArrowLeft className="w-4 h-4 text-[#52525B]" />
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: accentHex }}
            >
              AM
            </div>
            <div>
              <p className="text-xs font-semibold text-[#18181B]">Alex Morgan</p>
              <p className="text-[10px] text-[#71717A]">Active status</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#52525B]">
            <Phone className="w-3.5 h-3.5" />
            <Video className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectMarker?.(1);
              }}
              aria-label="Inspect part 1: Conversation header"
              className={markerClass(1)}
            >
              1
            </button>
          </div>
        </div>

        {/* 2. Incoming Grouped Messages & 3. Outgoing Bubbles */}
        <div className="p-3.5 space-y-2.5 bg-white">
          <div
            onClick={() => onSelectMarker?.(2)}
            className={`flex items-start justify-between gap-2 rounded-lg p-1 cursor-pointer ${ringIf(2)}`}
          >
            <div className="space-y-1 max-w-[82%]">
              <div className="bg-[#F4F4F5] text-[#18181B] text-xs px-3 py-2 rounded-2xl rounded-bl-md">
                Grouped incoming turn 1
              </div>
              <div className="bg-[#F4F4F5] text-[#18181B] text-xs px-3 py-2 rounded-2xl rounded-tl-md">
                Notice tighter 2px gap + crisp tail
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectMarker?.(2);
              }}
              aria-label="Inspect part 2: Incoming message grouping"
              className={markerClass(2)}
            >
              2
            </button>
          </div>

          <div
            onClick={() => onSelectMarker?.(3)}
            className={`flex items-center justify-end gap-2 rounded-lg p-1 cursor-pointer ${ringIf(3)}`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectMarker?.(3);
              }}
              aria-label="Inspect part 3: Outgoing reply and read receipt"
              className={markerClass(3)}
            >
              3
            </button>
            <div
              className="text-white text-xs px-3 py-2 rounded-2xl max-w-[78%]"
              style={{ backgroundColor: accentHex }}
            >
              Outgoing bubble with inline timestamp ✓✓
            </div>
          </div>
        </div>

        {/* 4. Safe-Area Bottom Composer */}
        <div
          onClick={() => onSelectMarker?.(4)}
          className={`flex items-center justify-between gap-2 px-3 py-2.5 border-t border-[#E4E4E7] bg-[#FAFAFA] cursor-pointer ${ringIf(4)}`}
        >
          <div className="flex-1 h-8 rounded-full border border-[#E4E4E7] bg-white px-3 flex items-center text-[11px] text-[#71717A]">
            Sample message composer…
          </div>
          <Send className="w-4 h-4 text-[#7C3AED]" />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker?.(4);
            }}
            aria-label="Inspect part 4: Bottom composer"
            className={markerClass(4)}
          >
            4
          </button>
        </div>
      </div>

      <figcaption className="mt-3 text-[11px] text-[#71717A]">
        Fictional messaging structure illustrating header proportion, grouped bubbles, and composer spacing.
      </figcaption>
    </figure>
  );
};
