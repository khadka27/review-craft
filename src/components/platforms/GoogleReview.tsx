import React from "react";
import { formatDistanceToNowStrict } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { MoreDotsVectorIcon } from "@/components/platforms/primitives/PlatformVectors";
import {
  BusinessResponse,
  RatingDisplay,
  ReviewContent,
  ReviewInteractions,
  ReviewMedia,
  ReviewerAvatar,
} from "@/components/platforms/primitives/ReviewPrimitives";
import { GoogleReviewSummary } from "./GoogleReviewSummary";

interface GoogleReviewProps {
  data: ReviewData;
}

export const GoogleReview: React.FC<GoogleReviewProps> = ({ data }) => {
  if (data.googleContentType === "summary") {
    return <GoogleReviewSummary data={data} />;
  }

  const tokens = getPlatformTokens(data.platform === "google-au" ? "google-au" : "google");
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));

  const timeAgo = (() => {
    try {
      const label = formatDistanceToNowStrict(data.date, { addSuffix: true }).replace(
        "about ",
        ""
      );
      return label === "0 seconds ago" ? "Recently" : label;
    } catch {
      return "2 weeks ago";
    }
  })();

  const isAU = data.platform === "google-au";
  const subtitle = isAU
    ? `Local Guide (${data.location?.city || "Sydney"} AU) · 42 reviews`
    : "Local Guide · 42 reviews · 18 photos";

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
        <div className="flex items-center gap-2.5 min-w-0">
          <ReviewerAvatar
            name={data.name || "Sample Reviewer"}
            src={data.avatar}
            size={tokens.dimensions.avatar}
            backgroundColor="#e8f0fe"
            textColor="#1a73e8"
          />
          <div className="min-w-0">
            <div
              className="truncate"
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: tokens.colors.text,
                lineHeight: 1.3,
              }}
            >
              {data.name}
            </div>
            <div
              className="truncate"
              style={{
                fontSize: "12px",
                color: tokens.colors.secondaryText,
                lineHeight: 1.3,
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>

        <MoreDotsVectorIcon color={tokens.colors.secondaryText} size={18} />
      </div>

      <div className="mt-2.5 flex items-center gap-2 flex-wrap">
        <RatingDisplay
          rating={safeRating}
          variant="google-stars"
          size={15}
          textColor={tokens.colors.secondaryText}
        />
        <span style={{ fontSize: "12px", color: tokens.colors.secondaryText }}>
          {timeAgo}
        </span>
      </div>

      <div className="mt-2.5 space-y-2">
        {data.title && (
          <div style={{ fontSize: "14.5px", fontWeight: 600, color: tokens.colors.text }}>
            {data.title}
          </div>
        )}
        <ReviewContent text={data.content} color={tokens.colors.text} />
        <ReviewMedia images={data.images} />
      </div>

      <div
        className="mt-3 px-3 py-2 rounded-lg text-[12px] flex flex-wrap gap-x-4 gap-y-1"
        style={{
          backgroundColor: tokens.colors.secondarySurface,
          color: tokens.colors.secondaryText,
        }}
      >
        <span>
          <strong style={{ color: tokens.colors.text }}>Service:</strong> {safeRating}/5
        </span>
        <span>
          <strong style={{ color: tokens.colors.text }}>Atmosphere:</strong>{" "}
          {Math.min(5, safeRating)}/5
        </span>
      </div>

      <div className="mt-2.5">
        <ReviewInteractions
          helpfulLabel={`Like (${Math.max(0, data.likes)})`}
          secondaryLabel={`Share (${Math.max(0, data.shares)})`}
          color={tokens.colors.secondaryText}
        />
      </div>

      {data.verified && (
        <BusinessResponse
          authorLabel="Response from the owner"
          body="Thanks for sharing your prototype feedback!"
          dateLabel={timeAgo}
          backgroundColor={tokens.colors.secondarySurface}
          borderColor={tokens.colors.primary}
          textColor={tokens.colors.text}
        />
      )}
    </div>
  );
};
