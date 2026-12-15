import React from "react";
import { formatDistanceToNowStrict } from "date-fns";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens, resolvePalette } from "@/design-tokens/platforms";
import { MoreDotsVectorIcon } from "@/components/platforms/primitives/PlatformVectors";
import {
  MediaContainer,
  ProfileHeader,
  SampleEngagement,
  SocialPost,
} from "@/components/platforms/primitives/SocialPrimitives";

interface TwitterReviewProps {
  data: ReviewData;
}

export const TwitterReview: React.FC<TwitterReviewProps> = ({ data }) => {
  const tokens = getPlatformTokens("twitter");
  // Preserve dark canvas option while adhering to realistic X 15px typography scale
  const palette = resolvePalette(tokens, "dark");

  const timeAgo = (() => {
    try {
      const label = formatDistanceToNowStrict(data.date).replace("about ", "");
      return label === "0 seconds" ? "2h" : label;
    } catch {
      return "2h";
    }
  })();

  const cleanHandle = (data.username || "designer").replace(/^@/, "");

  return (
    <SocialPost
      backgroundColor={palette.surface}
      borderColor={palette.border}
      radius={tokens.radius.card}
    >
      <div className="flex items-start justify-between gap-2">
        <ProfileHeader
          displayName={data.name}
          avatar={data.avatar}
          handle={`@${cleanHandle}`}
          verified={data.verified}
          timestamp={timeAgo}
          textColor={palette.text}
          secondaryColor={palette.secondaryText}
        />
        <MoreDotsVectorIcon horizontal color={palette.secondaryText} size={18} />
      </div>

      <p
        className="whitespace-pre-wrap break-words"
        style={{
          fontFamily: tokens.typography.fontFamily,
          fontSize: `${tokens.typography.bodySize}px`,
          lineHeight: tokens.typography.lineHeight,
          color: palette.text,
        }}
      >
        {data.content}
      </p>

      {data.images && data.images.length > 0 && (
        <MediaContainer src={data.images[0]} radius={12} />
      )}

      <SampleEngagement
        replies={Math.max(0, data.replies)}
        shares={Math.max(0, data.shares)}
        likes={Math.max(0, data.likes)}
        color={palette.secondaryText}
      />
    </SocialPost>
  );
};
