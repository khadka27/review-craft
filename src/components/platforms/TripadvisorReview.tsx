import React from "react";
import { format } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { MoreDotsVectorIcon } from "@/components/platforms/primitives/PlatformVectors";
import {
  RatingDisplay,
  ReviewContent,
  ReviewHeader,
  ReviewInteractions,
  ReviewMedia,
  ReviewTitle,
} from "@/components/platforms/primitives/ReviewPrimitives";

interface TripadvisorReviewProps {
  data: ReviewData;
}

export const TripadvisorReview: React.FC<TripadvisorReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("tripadvisor");
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));

  let stayMonth = "Dec 2026";
  try {
    stayMonth = format(data.date, "MMM yyyy");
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
      <div className="flex items-start justify-between gap-3">
        <ReviewHeader
          name={data.name}
          avatar={data.avatar}
          subtitle={`${Math.max(1, data.replies || 3)} contributions`}
          avatarSize={tokens.dimensions.avatar}
          textColor={tokens.colors.text}
          secondaryColor={tokens.colors.secondaryText}
        />
        <MoreDotsVectorIcon horizontal color={tokens.colors.secondaryText} size={18} />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
        <RatingDisplay rating={safeRating} variant="tripadvisor-bubbles" size={14} />
        <span style={{ fontSize: "12px", color: tokens.colors.secondaryText }}>
          {stayMonth} · Couples
        </span>
      </div>

      <div className="mt-2.5 space-y-1.5">
        <ReviewTitle text={data.title || "Great location and clean rooms"} color={tokens.colors.text} />
        <ReviewContent text={data.content} color={tokens.colors.text} />
        <ReviewMedia images={data.images} />
      </div>

      <div className="mt-3">
        <ReviewInteractions
          helpfulLabel={`Helpful (${Math.max(0, data.likes)})`}
          color={tokens.colors.secondaryText}
        />
      </div>
    </div>
  );
};
