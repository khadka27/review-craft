import React from "react";
import { format } from "date-fns";
import { ArrowBigUp, MessageSquare, ShieldCheck } from "lucide-react";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import {
  BusinessResponse,
  ReviewerAvatar,
  ReviewMedia,
} from "@/components/platforms/primitives/ReviewPrimitives";
import { StarGlyphIcon } from "@/components/platforms/primitives/PlatformVectors";

function fmtDate(date: Date): string {
  try {
    return format(date, "MMM d, yyyy");
  } catch {
    return "Nov 26, 2026";
  }
}

export const ProductHuntReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("product-hunt");

  return (
    <div
      className="w-full max-w-2xl mx-auto space-y-4"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: "18px",
      }}
    >
      {/* Launch Row + Upvote Tile */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <ReviewerAvatar name={data.name || "Alex Vance"} src={data.avatar} size={46} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-[16px] truncate">
                {data.title || "ReviewCraft UI Studio"}
              </h3>
              {data.verified && (
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  MAKER
                </span>
              )}
            </div>
            <p className="text-[13.5px] mt-0.5" style={{ color: tokens.colors.secondaryText }}>
              {data.productVariation || "Browser-based UI prototyping and responsive card exporter"}
            </p>
            <div className="mt-1.5 flex items-center gap-2 text-[11px]" style={{ color: tokens.colors.secondaryText }}>
              <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">Developer Tools</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">Design Systems</span>
              <span className="inline-flex items-center gap-1 ml-1">
                <MessageSquare className="w-3 h-3" /> {data.replies ?? 7}
              </span>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col items-center justify-center px-3.5 py-2 rounded-lg border shrink-0"
          style={{ borderColor: tokens.colors.primary, color: tokens.colors.primary }}
        >
          <ArrowBigUp className="w-5 h-5 fill-current" />
          <span className="text-xs font-bold tabular-nums">{(data.likes || 42) * 8}</span>
        </div>
      </div>

      {/* Maker / Community Discussion Note */}
      <div
        className="rounded-lg p-3.5 text-[13.5px] leading-relaxed"
        style={{ backgroundColor: tokens.colors.secondarySurface }}
      >
        <div className="flex items-center gap-2 mb-1 text-xs font-semibold">
          <span>{data.name || "Alex Vance"}</span>
          <span style={{ color: tokens.colors.secondaryText }}>· {fmtDate(data.date)}</span>
        </div>
        <p>{data.content}</p>
      </div>
    </div>
  );
};

export const HouzzReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("houzz");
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
        padding: "18px",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ReviewerAvatar name={data.name || "Alex Vance"} src={data.avatar} size={40} />
          <div className="min-w-0">
            <div className="font-bold text-[14.5px] truncate">{data.name || "Alex Vance"}</div>
            <div className="text-[12px]" style={{ color: tokens.colors.secondaryText }}>
              Relationship: Client · Project Date: {fmtDate(data.date)}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-0.5 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarGlyphIcon key={i} size={15} filled={i < stars} fillColor={tokens.colors.starColor} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-[11.5px]">
        <span className="px-2.5 py-0.5 rounded bg-[#f2f9ee] text-[#2f7d09] font-semibold">
          Project Cost: {data.angiCostPaid || "$25,000 – $50,000"}
        </span>
        <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700">
          {data.location?.city || "Portland, OR"}
        </span>
      </div>

      {data.title && <h3 className="font-bold text-[15px]">{data.title}</h3>}
      <p className="text-[13.5px] leading-relaxed">{data.content}</p>
      {data.images && data.images.length > 0 && <ReviewMedia images={data.images} />}
    </div>
  );
};

export const ReviewsIOReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("reviews-io");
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
        padding: "18px",
      }}
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="inline-flex items-center justify-center w-6 h-6 rounded-xs"
              style={{ backgroundColor: i < stars ? tokens.colors.primary : "#e5e7eb" }}
            >
              <StarGlyphIcon size={13} filled fillColor="#ffffff" />
            </span>
          ))}
        </div>
        {data.verified && (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669]">
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Buyer · {fmtDate(data.date)}
          </span>
        )}
      </div>

      <div>
        <div className="font-bold text-[14.5px]">{data.name || "Alex Vance"}</div>
        {data.productVariation && (
          <div className="text-[12px]" style={{ color: tokens.colors.secondaryText }}>
            Product SKU: {data.productVariation}
          </div>
        )}
      </div>

      {data.title && <h3 className="font-bold text-[15px]">{data.title}</h3>}
      <p className="text-[13.5px] leading-relaxed">{data.content}</p>

      {data.verified && (
        <BusinessResponse
          authorLabel="Company Response · Sample"
          body="Thank you for testing our verified customer feedback card component!"
          backgroundColor={tokens.colors.secondarySurface}
          borderColor={tokens.colors.primary}
          textColor={tokens.colors.text}
        />
      )}
    </div>
  );
};
