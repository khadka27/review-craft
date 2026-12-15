import React from "react";
import { format } from "date-fns";
import { CheckCircle2, ShieldCheck, ThumbsUp } from "lucide-react";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { ReviewerAvatar, ReviewMedia } from "@/components/platforms/primitives/ReviewPrimitives";
import { StarGlyphIcon } from "@/components/platforms/primitives/PlatformVectors";

function fmtDate(date: Date): string {
  try {
    return format(date, "MMM d, yyyy");
  } catch {
    return "Nov 26, 2026";
  }
}

interface CommerceThemeConfig {
  tokenId: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  extraMeta?: (data: ReviewData) => React.ReactNode;
  footerAction?: (data: ReviewData) => React.ReactNode;
}

const BaseCommerceReview: React.FC<{ data: ReviewData; cfg: CommerceThemeConfig }> = ({
  data,
  cfg,
}) => {
  const tokens = getPlatformTokens(cfg.tokenId);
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
        <div className="flex items-center gap-2.5 min-w-0">
          <ReviewerAvatar name={data.name || "Alex Vance"} src={data.avatar} size={tokens.dimensions.avatar} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-[14px] truncate">{data.name || "Alex Vance"}</span>
              {data.verified && (
                <span
                  className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: cfg.badgeBg, color: cfg.badgeColor }}
                >
                  {cfg.badgeText}
                </span>
              )}
            </div>
            <div className="text-[11.5px]" style={{ color: tokens.colors.secondaryText }}>
              {fmtDate(data.date)}
              {data.productVariation ? ` · ${data.productVariation}` : ""}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarGlyphIcon
              key={i}
              size={15}
              filled={i < stars}
              fillColor={tokens.colors.starColor || tokens.colors.primary}
            />
          ))}
        </div>
      </div>

      {cfg.extraMeta?.(data)}

      {data.title && <h3 className="font-bold text-[15px] leading-snug">{data.title}</h3>}
      <p className="text-[13.5px] leading-relaxed">{data.content}</p>

      {data.images && data.images.length > 0 && <ReviewMedia images={data.images} />}

      <div
        className="pt-2.5 border-t flex items-center justify-between text-xs"
        style={{ borderColor: tokens.colors.border, color: tokens.colors.secondaryText }}
      >
        <span>{cfg.footerAction?.(data) ?? `Helpful (${data.likes ?? 42})`}</span>
        <span>Sample UI Demonstration</span>
      </div>
    </div>
  );
};

export const TemuReview: React.FC<{ data: ReviewData }> = ({ data }) => (
  <BaseCommerceReview
    data={data}
    cfg={{
      tokenId: "temu",
      badgeText: "Verified Purchase",
      badgeBg: "#fff1e6",
      badgeColor: "#c2410c",
      extraMeta: () => (
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold px-2.5 py-1 rounded bg-[#fff7f0] text-[#fb7701]">
          <span>Lightning Deal Sample</span>
          <span>·</span>
          <span>Standard Variation</span>
        </div>
      ),
    }}
  />
);

export const SHEINReview: React.FC<{ data: ReviewData }> = ({ data }) => (
  <BaseCommerceReview
    data={data}
    cfg={{
      tokenId: "shein",
      badgeText: "Size Bought: M",
      badgeBg: "#f4f4f5",
      badgeColor: "#18181b",
      extraMeta: (d) => (
        <div className="flex flex-wrap items-center gap-3 text-[11.5px] px-3 py-2 rounded bg-[#f7f7f7] text-[#333333]">
          <span className="font-semibold">Overall Fit: True to Size</span>
          <span>Height: 168 cm</span>
          <span>Color: {d.productVariation || "Cream White"}</span>
        </div>
      ),
    }}
  />
);

export const TargetReview: React.FC<{ data: ReviewData }> = ({ data }) => (
  <BaseCommerceReview
    data={data}
    cfg={{
      tokenId: "target",
      badgeText: "Verified Purchaser",
      badgeBg: "#fef2f2",
      badgeColor: "#b91c1c",
      extraMeta: () => (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="w-4 h-4" /> Would recommend
        </div>
      ),
    }}
  />
);

export const CostcoReview: React.FC<{ data: ReviewData }> = ({ data }) => (
  <BaseCommerceReview
    data={data}
    cfg={{
      tokenId: "costco",
      badgeText: "Warehouse Member",
      badgeBg: "#eff6ff",
      badgeColor: "#005daa",
      footerAction: (d) => (
        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
          <ThumbsUp className="w-3.5 h-3.5 text-[#005daa]" />
          Helpful: Yes ({d.likes ?? 42}) · No (0)
        </span>
      ),
    }}
  />
);

export const VintedReview: React.FC<{ data: ReviewData }> = ({ data }) => (
  <BaseCommerceReview
    data={data}
    cfg={{
      tokenId: "vinted",
      badgeText: "Member Transaction",
      badgeBg: "#e6f7f8",
      badgeColor: "#007782",
      extraMeta: (d) => (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#f2f8f8] text-xs">
          <span className="font-semibold text-[#007782] inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Buyer Protection · Very Good
          </span>
          <span className="font-bold text-slate-900">
            {d.productVariation || "Size M · £28.00"}
          </span>
        </div>
      ),
    }}
  />
);
