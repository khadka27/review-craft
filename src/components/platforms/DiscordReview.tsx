import React from "react";
import { format } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { MoreDotsVectorIcon } from "@/components/platforms/primitives/PlatformVectors";
import { ReviewerAvatar } from "@/components/platforms/primitives/ReviewPrimitives";

interface DiscordReviewProps {
  data: ReviewData;
}

export const DiscordReview: React.FC<DiscordReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("discord");
  let timeLabel = "Today at 4:20 PM";
  try {
    timeLabel = `Today at ${format(data.date, "h:mm a")}`;
  } catch {}

  return (
    <div
      className="w-full max-w-2xl mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.background,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: `${tokens.spacing.lg}px`,
      }}
    >
      {/* Channel Header */}
      <div
        className="flex items-center justify-between pb-2.5 mb-3 border-b"
        style={{ borderColor: tokens.colors.border }}
      >
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16"
              stroke={tokens.colors.secondaryText}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span style={{ fontSize: "15px", fontWeight: 600, color: tokens.colors.text }}>
            feedback-general
          </span>
        </div>
        <MoreDotsVectorIcon horizontal color={tokens.colors.secondaryText} size={18} />
      </div>

      {/* Message Row */}
      <div className="flex items-start gap-3">
        <ReviewerAvatar
          name={data.name || "Member"}
          src={data.avatar}
          size={tokens.dimensions.avatar}
          backgroundColor="#5865f2"
          textColor="#ffffff"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span style={{ fontSize: "15px", fontWeight: 600, color: "#ffffff" }}>
              {data.name}
            </span>
            {data.verified && (
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase text-white"
                style={{ backgroundColor: tokens.colors.primary }}
              >
                APP
              </span>
            )}
            <span style={{ fontSize: "12px", color: tokens.colors.secondaryText }}>
              {timeLabel}
            </span>
          </div>

          <p
            className="whitespace-pre-wrap break-words"
            style={{
              fontSize: "15px",
              lineHeight: tokens.typography.lineHeight,
              color: tokens.colors.text,
            }}
          >
            {data.content}
          </p>

          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            <span
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[12px]"
              style={{
                backgroundColor: tokens.colors.secondarySurface,
                border: `1px solid ${tokens.colors.border}`,
              }}
            >
              <span>👍</span>
              <span>{Math.max(1, data.likes)}</span>
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[12px]"
              style={{
                backgroundColor: tokens.colors.secondarySurface,
                border: `1px solid ${tokens.colors.border}`,
              }}
            >
              <span>❤️</span>
              <span>{Math.max(1, Math.floor((data.likes || 5) * 0.35))}</span>
            </span>
          </div>

          {data.replies > 0 && (
            <div className="mt-2 text-[12.5px] font-medium" style={{ color: "#00a8fc" }}>
              {data.replies} replies in thread
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
