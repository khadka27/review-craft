import React from "react";
import { formatDistanceToNowStrict } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { MoreDotsVectorIcon } from "@/components/platforms/primitives/PlatformVectors";
import {
  MediaContainer,
  ProfileHeader,
  SocialPost,
} from "@/components/platforms/primitives/SocialPrimitives";

interface RedditReviewProps {
  data: ReviewData;
}

export const RedditReview: React.FC<RedditReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("reddit");
  const upvoteLabel =
    data.likes >= 1000 ? `${(data.likes / 1000).toFixed(1)}k` : `${Math.max(0, data.likes)}`;

  const timeAgo = (() => {
    try {
      const str = formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
      return str.includes("0 seconds") ? "2 hr. ago" : str;
    } catch {
      return "2 hr. ago";
    }
  })();

  return (
    <SocialPost
      backgroundColor="#ffffff"
      borderColor="#e5e7eb"
      radius={12}
    >
      <div className="flex items-start justify-between gap-2">
        <ProfileHeader
          displayName="r/design_systems"
          avatar={data.avatar}
          handle={`u/${(data.username || "reviewer").replace(/^@/, "")}`}
          timestamp={timeAgo}
          textColor="#0f172a"
          secondaryColor="#576f76"
        />
        <MoreDotsVectorIcon horizontal color="#576f76" size={18} />
      </div>

      {data.title && (
        <h3
          style={{
            fontFamily: tokens.typography.fontFamily,
            fontSize: "17px",
            fontWeight: 700,
            color: "#0f172a",
            lineHeight: 1.3,
          }}
        >
          {data.title}
        </h3>
      )}

      <p
        className="whitespace-pre-wrap break-words"
        style={{
          fontFamily: tokens.typography.fontFamily,
          fontSize: "14px",
          lineHeight: 1.48,
          color: "#1e293b",
        }}
      >
        {data.content}
      </p>

      {data.images && data.images.length > 0 && (
        <MediaContainer src={data.images[0]} radius={10} />
      )}

      <div className="flex items-center gap-2 pt-1 flex-wrap text-[12px] font-semibold text-[#334155]">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f1f5f9]">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4l8 8h-5v8H9v-8H4l8-8Z" stroke="#ff4500" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <span>{upvoteLabel}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f1f5f9]">
          Comments · {Math.max(0, data.replies)}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f1f5f9]">
          Share · {Math.max(0, data.shares)}
        </span>
      </div>
    </SocialPost>
  );
};
