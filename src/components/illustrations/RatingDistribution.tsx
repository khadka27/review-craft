import React from "react";
import { Star } from "lucide-react";

interface RatingDistributionProps {
  accentHex?: string;
}

const SAMPLE_BARS = [
  { stars: 5, pct: 74 },
  { stars: 4, pct: 16 },
  { stars: 3, pct: 5 },
  { stars: 2, pct: 3 },
  { stars: 1, pct: 2 },
];

export const RatingDistribution: React.FC<RatingDistributionProps> = ({
  accentHex = "#7C3AED",
}) => {
  return (
    <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#18181B]">Sample Distribution</span>
        <span className="text-[10px] font-medium text-[#71717A]">Illustrative UI</span>
      </div>
      <div className="space-y-1.5">
        {SAMPLE_BARS.map((row) => (
          <div key={row.stars} className="flex items-center gap-2 text-[11px]">
            <span className="w-6 text-right font-medium text-[#52525B] inline-flex items-center justify-end gap-0.5 tabular-nums">
              {row.stars}
              <Star className="w-2.5 h-2.5" fill={accentHex} stroke={accentHex} />
            </span>
            <div className="flex-1 h-2 rounded-full bg-[#F4F4F5] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${row.pct}%`, backgroundColor: accentHex }}
              />
            </div>
            <span className="w-8 text-right text-[#71717A] tabular-nums">{row.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
