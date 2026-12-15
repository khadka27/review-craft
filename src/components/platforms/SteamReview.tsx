import React from "react";
import { format } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { ReviewerAvatar } from "@/components/platforms/primitives/ReviewPrimitives";

interface SteamReviewProps {
  data: ReviewData;
}

export const SteamReview: React.FC<SteamReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("steam");
  const isRecommended = data.rating >= 3;
  const playtimeTotal = data.steamPlaytimeTotal || "57.9 hrs";
  const playtimeAtReview = data.steamPlaytimeAtReview || "22.4 hrs";
  const helpfulCount = data.steamHelpfulCount ?? data.likes ?? 24;
  const funnyCount = data.steamFunnyCount ?? 2;

  let postedDate = "Dec 15";
  try {
    postedDate = format(data.date || new Date(), "MMM d");
  } catch { }

  return (
    <div
      className="w-full max-w-4xl mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.background,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: `${tokens.spacing.md}px`,
      }}
    >
      <div
        className="flex flex-col sm:flex-row gap-4 p-3"
        style={{
          backgroundColor: tokens.colors.surface,
          border: `1px solid ${tokens.colors.border}`,
        }}
      >
        {/* Left author column - responsive instead of hardcoded 300px */}
        <aside className="w-full sm:w-[190px] shrink-0 flex items-center sm:items-start gap-2.5">
          <ReviewerAvatar
            name={data.username || data.name || "Player"}
            src={data.avatar}
            size={40}
            backgroundColor="#2a475e"
            textColor="#66c0f4"
          />
          <div className="min-w-0">
            <div
              className="truncate"
              style={{ fontSize: "13.5px", fontWeight: 700, color: "#9eb7cc" }}
            >
              {data.username || data.name}
            </div>
            <div style={{ fontSize: "11px", color: tokens.colors.secondaryText }}>
              {Math.max(1, data.replies || 3)} reviews in account
            </div>
          </div>
        </aside>

        {/* Main Steam review content */}
        <section className="flex-1 min-w-0">
          <div
            className="flex items-center gap-2.5 p-2 mb-2.5"
            style={{
              backgroundColor: "#101923",
              border: "1px solid #24384d",
            }}
          >
            <div
              className="w-9 h-9 flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isRecommended ? "#1f6f8f" : "#702f25",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={isRecommended ? "#66c0f4" : "#e16b5a"} aria-hidden="true">
                {isRecommended ? (
                  <path d="M1 21h4V9H1v12Zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2Z" />
                ) : (
                  <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2Zm4 0v12h4V3h-4Z" />
                )}
              </svg>
            </div>
            <div className="min-w-0">
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#c7d5e0" }}>
                {isRecommended ? "Recommended" : "Not Recommended"}
              </div>
              <div style={{ fontSize: "11px", color: "#8ba2ad" }}>
                {playtimeTotal} on record ({playtimeAtReview} at review time)
              </div>
            </div>
          </div>

          <div
            className="uppercase mb-2"
            style={{ fontSize: "11px", color: "#6f8598", letterSpacing: "0.04em" }}
          >
            Posted: {postedDate}
          </div>

          <p
            className="whitespace-pre-wrap break-words mb-3"
            style={{ fontSize: "13px", lineHeight: 1.45, color: "#c7d5e0" }}
          >
            {data.content}
          </p>

          <div
            className="pt-2 border-t flex items-center justify-between flex-wrap gap-2 text-[11px]"
            style={{ borderColor: tokens.colors.border, color: tokens.colors.secondaryText }}
          >
            <span>{helpfulCount} people found this review helpful</span>
            <span>{funnyCount} found this funny</span>
          </div>
        </section>
      </div>
    </div>
  );
};
