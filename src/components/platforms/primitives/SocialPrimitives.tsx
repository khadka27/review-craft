import React, { useState } from "react";
import { ReviewerAvatar } from "./ReviewPrimitives";
import { VerifiedBadgeIcon } from "./PlatformVectors";

export const ProfileInformation: React.FC<{
  displayName: string;
  handle?: string;
  verified?: boolean;
  timestamp?: string;
  textColor?: string;
  secondaryColor?: string;
}> = ({
  displayName,
  handle,
  verified = false,
  timestamp,
  textColor = "#0f1419",
  secondaryColor = "#536471",
}) => (
  <div className="min-w-0 flex-1">
    <div className="flex items-center gap-1 min-w-0">
      <span
        className="truncate"
        style={{ fontSize: "14.5px", fontWeight: 700, color: textColor, lineHeight: 1.25 }}
      >
        {displayName}
      </span>
      {verified && <VerifiedBadgeIcon size={15} />}
    </div>
    {(handle || timestamp) && (
      <div
        className="truncate flex items-center gap-1"
        style={{ fontSize: "12.5px", color: secondaryColor, lineHeight: 1.25 }}
      >
        {handle && <span className="truncate">{handle}</span>}
        {handle && timestamp && <span>·</span>}
        {timestamp && <span className="shrink-0">{timestamp}</span>}
      </div>
    )}
  </div>
);

export const ProfileHeader: React.FC<{
  displayName: string;
  avatar?: string;
  handle?: string;
  verified?: boolean;
  timestamp?: string;
  textColor?: string;
  secondaryColor?: string;
}> = ({
  displayName,
  avatar,
  handle,
  verified,
  timestamp,
  textColor,
  secondaryColor,
}) => (
  <div className="flex items-center gap-2.5">
    <ReviewerAvatar name={displayName} src={avatar} size={40} />
    <ProfileInformation
      displayName={displayName}
      handle={handle}
      verified={verified}
      timestamp={timestamp}
      textColor={textColor}
      secondaryColor={secondaryColor}
    />
  </div>
);

export const MediaContainer: React.FC<{
  src: string;
  alt?: string;
  radius?: number;
  aspect?: "auto" | "square" | "video";
}> = ({ src, alt = "Post attachment", radius = 12, aspect = "auto" }) => (
  <div
    className={`overflow-hidden bg-slate-100 ${
      aspect === "square" ? "aspect-square" : aspect === "video" ? "aspect-video" : ""
    }`}
    style={{ borderRadius: `${radius}px` }}
  >
    <img src={src} alt={alt} className="w-full h-full object-cover max-h-[380px]" />
  </div>
);

export const Carousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [index, setIndex] = useState(0);
  if (images.length === 0) return null;
  if (images.length === 1) return <MediaContainer src={images[0]} aspect="square" />;

  return (
    <div className="relative">
      <MediaContainer src={images[index]} aspect="square" />
      <div className="flex justify-center gap-1.5 mt-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className="w-1.5 h-1.5 rounded-full transition-colors"
            style={{
              backgroundColor: i === index ? "#1d9bf0" : "#cbd5e1",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export const InteractionToolbar: React.FC<{
  items: Array<{ label: string; count?: string | number }>;
  color?: string;
}> = ({ items, color = "#536471" }) => (
  <div
    className="flex items-center justify-between pt-2 border-t border-current/10"
    style={{ fontSize: "12.5px", color }}
  >
    {items.map((item) => (
      <span key={item.label} className="inline-flex items-center gap-1 font-medium">
        <span>{item.label}</span>
        {item.count !== undefined && <span className="tabular-nums">{item.count}</span>}
      </span>
    ))}
  </div>
);

export const ReactionSummary: React.FC<{
  reactionsLabel: string;
  color?: string;
}> = ({ reactionsLabel, color = "#65676b" }) => (
  <div style={{ fontSize: "12px", color }}>{reactionsLabel}</div>
);

export const SampleEngagement: React.FC<{
  likes: number;
  replies: number;
  shares: number;
  color?: string;
}> = ({ likes, replies, shares, color = "#536471" }) => (
  <InteractionToolbar
    color={color}
    items={[
      { label: "Replies", count: replies },
      { label: "Reposts", count: shares },
      { label: "Likes", count: likes },
    ]}
  />
);

export const NestedReply: React.FC<{
  author: string;
  body: string;
  timestamp: string;
  borderColor?: string;
  textColor?: string;
  secondaryColor?: string;
}> = ({
  author,
  body,
  timestamp,
  borderColor = "#e2e8f0",
  textColor = "#0f172a",
  secondaryColor = "#64748b",
}) => (
  <div className="pl-3 mt-2 border-l-2" style={{ borderColor }}>
    <div className="flex items-center gap-1.5 text-[12px]">
      <span className="font-semibold" style={{ color: textColor }}>
        {author}
      </span>
      <span style={{ color: secondaryColor }}>· {timestamp}</span>
    </div>
    <p className="mt-0.5 whitespace-pre-wrap" style={{ fontSize: "13px", color: textColor, lineHeight: 1.4 }}>
      {body}
    </p>
  </div>
);

export const CommentThread: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-2">{children}</div>
);

export const SocialPost: React.FC<{
  backgroundColor?: string;
  borderColor?: string;
  radius?: number;
  children: React.ReactNode;
}> = ({
  backgroundColor = "#ffffff",
  borderColor = "#e5e7eb",
  radius = 12,
  children,
}) => (
  <article
    className="w-full p-4 space-y-3"
    style={{
      backgroundColor,
      border: `1px solid ${borderColor}`,
      borderRadius: `${radius}px`,
    }}
  >
    {children}
  </article>
);
