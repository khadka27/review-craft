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
} from "@/components/platforms/primitives/ReviewPrimitives";

interface YelpReviewProps {
  data: ReviewData;
}

export const YelpReview: React.FC<YelpReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("yelp");
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));

  let formattedDate = "Dec 15, 2026";
  try {
    formattedDate = format(data.date, "MMM d, yyyy");
  } catch {}

  const locationText = [data.location?.city || "Austin", data.location?.state || "TX"]
    .filter(Boolean)
    .join(", ");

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
          subtitle={`${locationText} · ${Math.max(1, data.replies || 3)} reviews`}
          avatarSize={tokens.dimensions.avatar}
          textColor={tokens.colors.text}
          secondaryColor={tokens.colors.secondaryText}
        />
        <MoreDotsVectorIcon horizontal color={tokens.colors.secondaryText} size={18} />
      </div>

      <div className="mt-3 flex items-center gap-2.5 flex-wrap">
        <RatingDisplay
          rating={safeRating}
          variant="yelp-tiles"
          size={15}
          textColor={tokens.colors.secondaryText}
        />
        <span style={{ fontSize: "12.5px", color: tokens.colors.secondaryText }}>
          {formattedDate}
        </span>
      </div>

      <div className="mt-2.5 space-y-2">
        <ReviewContent text={data.content} color={tokens.colors.text} />
        <ReviewMedia images={data.images} />
      </div>

      <div className="mt-3">
        <ReviewInteractions
          helpfulLabel={`Helpful ${Math.max(0, data.likes)}`}
          secondaryLabel="Thanks · Love this"
          color={tokens.colors.secondaryText}
        />
      </div>
    </div>
  );
};
