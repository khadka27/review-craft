import React from "react";
import { format } from "date-fns";
import { Check, DollarSign, MapPin, MinusCircle, PlusCircle, ThumbsUp } from "lucide-react";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { StarGlyphIcon } from "@/components/platforms/primitives/PlatformVectors";

function formatDate(date: Date): string {
  try {
    return format(date, "MMM d, yyyy");
  } catch {
    return "Nov 26, 2026";
  }
}

export const GlassdoorReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("glassdoor");
  const stars = Math.max(1, Math.min(5, Math.round(data.rating || 5)));

  return (
    <div
      className="w-full max-w-2xl mx-auto space-y-3"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: "20px",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[15px]">{stars}.0</span>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarGlyphIcon
                key={i}
                size={15}
                filled={i < stars}
                fillColor={tokens.colors.primary}
              />
            ))}
          </div>
        </div>
        <span className="text-xs" style={{ color: tokens.colors.secondaryText }}>
          {formatDate(data.date)}
        </span>
      </div>

      <div>
        <h3 className="text-[17px] font-bold leading-snug">
          &ldquo;{data.title || "Collaborative product team with clear design ownership"}&rdquo;
        </h3>
        <p className="text-[12.5px] mt-1" style={{ color: tokens.colors.secondaryText }}>
          {data.verified ? "Current Employee" : "Former Employee"} ·{" "}
          {data.b2bCategory || "Product Designer"} in {data.location?.city || "Austin, TX"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-[11.5px]">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium">
          <Check className="w-3.5 h-3.5" /> Recommend
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium">
          <Check className="w-3.5 h-3.5" /> Positive Business Outlook
        </span>
      </div>

      <div className="space-y-2 text-[13.5px] leading-relaxed">
        <div>
          <div className="font-bold flex items-center gap-1.5 text-emerald-700">
            <PlusCircle className="w-4 h-4" /> Pros
          </div>
          <p className="mt-0.5">{data.b2bPros || data.content}</p>
        </div>
        <div>
          <div className="font-bold flex items-center gap-1.5 text-slate-700">
            <MinusCircle className="w-4 h-4 text-amber-600" /> Cons
          </div>
          <p className="mt-0.5" style={{ color: tokens.colors.secondaryText }}>
            {data.b2bCons ||
              "Cross-timezone handoffs require clear written async specs during quarterly planning."}
          </p>
        </div>
      </div>

      <div
        className="pt-2.5 border-t flex items-center justify-between text-xs"
        style={{ borderColor: tokens.colors.border, color: tokens.colors.secondaryText }}
      >
        <span>Sample workplace UI prototype</span>
        <span className="inline-flex items-center gap-1 font-medium text-slate-700">
          <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({data.likes ?? 14})
        </span>
      </div>
    </div>
  );
};

export const IndeedReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("indeed");
  const stars = Math.max(1, Math.min(5, Math.round(data.rating || 4)));

  return (
    <div
      className="w-full max-w-2xl mx-auto space-y-3"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: "20px",
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[15px]">{stars}.0</span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarGlyphIcon
                  key={i}
                  size={15}
                  filled={i < stars}
                  fillColor={tokens.colors.starColor || "#9d2b6b"}
                />
              ))}
            </div>
          </div>
          <h3 className="text-[17px] font-bold mt-1">
            {data.title || "Structured engineering onboarding and predictable schedule"}
          </h3>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-[#2557a7]">
          {formatDate(data.date)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#f3f2f1] font-semibold text-slate-800">
          <DollarSign className="w-3.5 h-3.5 text-emerald-700" />
          {data.clutchAvgHourlyRate || "$95,000 – $120,000 / year"}
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#f3f2f1] text-slate-700">
          <MapPin className="w-3.5 h-3.5" />
          {data.location?.city || "Chicago, IL"} · {data.verified ? "Current Employee" : "Full-time"}
        </span>
      </div>

      <p className="text-[14px] leading-relaxed">{data.content}</p>

      <div
        className="pt-2.5 border-t flex items-center justify-between text-xs"
        style={{ borderColor: tokens.colors.border, color: tokens.colors.secondaryText }}
      >
        <span>Was this employer feedback sample helpful?</span>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded border border-slate-300 font-semibold text-slate-800">
            Yes ({data.likes ?? 19})
          </span>
          <span className="px-2.5 py-1 rounded border border-slate-300 font-semibold text-slate-700">
            No (1)
          </span>
        </div>
      </div>
    </div>
  );
};
