import React, { useMemo, useState } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import {
  RatingDisplay,
  ReviewContent,
  ReviewerAvatar,
} from "@/components/platforms/primitives/ReviewPrimitives";

interface AirbnbReviewProps {
  data: ReviewData;
}

export const AirbnbReview: React.FC<AirbnbReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("airbnb");
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const [expanded, setExpanded] = useState(false);

  const timeAgo = useMemo(() => {
    try {
      const label = formatDistanceToNowStrict(data.date, { addSuffix: true });
      return label === "0 seconds ago" ? "Recently" : label;
    } catch {
      return "2 weeks ago";
    }
  }, [data.date]);

  const stayLocation = data.location
    ? `${data.location.city}, ${data.location.state}`
    : "3 years on platform";

  return (
    <div
      className="w-full max-w-md mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: `${tokens.spacing.lg}px`,
      }}
    >
      <div className="flex items-center gap-3">
        <ReviewerAvatar
          name={data.name || "Guest"}
          src={data.avatar}
          size={tokens.dimensions.avatar}
          backgroundColor="#222222"
          textColor="#ffffff"
        />
        <div className="min-w-0 flex-1">
          <div
            className="truncate"
            style={{ fontSize: "15px", fontWeight: 600, color: tokens.colors.text, lineHeight: 1.25 }}
          >
            {data.name}
          </div>
          <div
            className="truncate"
            style={{ fontSize: "12.5px", color: tokens.colors.secondaryText, lineHeight: 1.3 }}
          >
            {stayLocation}
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-2 flex-wrap">
        <RatingDisplay rating={safeRating} variant="airbnb-compact" size={12} />
        <span style={{ fontSize: "12.5px", fontWeight: 600, color: tokens.colors.text }}>
          · {timeAgo}
        </span>
      </div>

      <div className="mt-2">
        <div className={expanded ? "" : "rc-line-clamp-3"}>
          <ReviewContent text={data.content} color={tokens.colors.text} />
        </div>
        {data.content && data.content.length > 140 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-1.5 font-semibold underline underline-offset-2"
            style={{ fontSize: "13px", color: tokens.colors.text }}
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}
      </div>
    </div>
  );
};
