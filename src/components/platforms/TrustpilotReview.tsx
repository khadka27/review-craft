import React from "react";
import { format } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import {
  BusinessResponse,
  RatingDisplay,
  ReviewContent,
  ReviewHeader,
  ReviewInteractions,
  ReviewTitle,
} from "@/components/platforms/primitives/ReviewPrimitives";

interface TrustpilotReviewProps {
  data: ReviewData;
}

export const TrustpilotReview: React.FC<TrustpilotReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("trustpilot");
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));

  let formattedDate = "Dec 15, 2026";
  try {
    formattedDate = format(data.date, "MMM d, yyyy");
  } catch {}

  return (
    <div
      className="w-full max-w-2xl mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: `${tokens.spacing.lg}px`,
      }}
    >
      <ReviewHeader
        name={data.name || "Sample Reviewer"}
        avatar={data.avatar}
        subtitle={`${Math.max(1, data.replies || 1)} review · ${data.location?.country || "US"}`}
        rightLabel={formattedDate}
        avatarSize={tokens.dimensions.avatar}
        textColor={tokens.colors.text}
        secondaryColor={tokens.colors.secondaryText}
      />

      <div
        className="mt-3 pt-3 flex flex-wrap items-center justify-between gap-2 border-t"
        style={{ borderColor: tokens.colors.border }}
      >
        <RatingDisplay
          rating={safeRating}
          variant="trustpilot-tiles"
          size={16}
          textColor={tokens.colors.text}
        />
        {data.verified && (
          <span
            className="px-2 py-0.5 rounded text-[11px] font-semibold"
            style={{
              backgroundColor: "rgba(0, 182, 122, 0.1)",
              color: "#007a52",
            }}
          >
            Sample Order Tag
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1.5">
        <ReviewTitle
          text={data.title || "Clear layout and responsive feedback preview"}
          color={tokens.colors.text}
        />
        <ReviewContent text={data.content} color={tokens.colors.text} />
      </div>

      <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
        <span style={{ fontSize: "12px", color: tokens.colors.secondaryText }}>
          <strong>Date of sample:</strong> {formattedDate}
        </span>
        <ReviewInteractions
          helpfulLabel={`Useful (${Math.max(0, data.likes)})`}
          color={tokens.colors.secondaryText}
        />
      </div>

      {data.shares > 0 && (
        <BusinessResponse
          authorLabel="Reply from Company (Sample)"
          body="Thank you for testing our customer review card layout and spacing."
          dateLabel={formattedDate}
          backgroundColor={tokens.colors.secondarySurface}
          borderColor={tokens.colors.primary}
          textColor={tokens.colors.text}
        />
      )}
    </div>
  );
};
