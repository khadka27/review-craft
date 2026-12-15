import React from "react";
import { formatDistanceToNowStrict } from "date-fns";
import {
  Bookmark,
  Heart,
  MessageCircle,
  Repeat2,
  Send,
  Share,
  MoreHorizontal,
  Radio,
} from "lucide-react";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { ReviewerAvatar, ReviewMedia } from "@/components/platforms/primitives/ReviewPrimitives";
import { VerifiedBadgeIcon } from "@/components/platforms/primitives/PlatformVectors";

function safeRelativeTime(date: Date, fallback = "3h"): string {
  try {
    const str = formatDistanceToNowStrict(date);
    return str === "0 seconds" ? fallback : str;
  } catch {
    return fallback;
  }
}

export const PinterestReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("pinterest");
  const cover = data.images?.[0];

  return (
    <div
      className="w-full max-w-md mx-auto overflow-hidden"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
      }}
    >
      {/* 2:3 / vertical Pin Visual Header */}
      <div className="relative bg-gradient-to-br from-rose-100 via-amber-50 to-indigo-100 aspect-[4/3] w-full overflow-hidden">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={data.title || "Sample pin"} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-rose-700 bg-white/90 px-3 py-1 rounded-full shadow-xs">
              Pinterest Pin Layout · 2:3 Preview
            </span>
            <p className="mt-2.5 text-sm font-semibold text-slate-800 max-w-xs line-clamp-2">
              {data.title || "Minimalist Workspace Moodboard"}
            </p>
          </div>
        )}
        <span
          className="absolute top-3 right-3 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-sm"
          style={{ backgroundColor: tokens.colors.primary }}
        >
          Save
        </span>
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/65 text-white backdrop-blur-xs">
          {data.productVariation || "UI Inspiration Board"}
        </span>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-[16px] leading-snug">
            {data.title || "Editorial Grid Typography & Pin Hierarchy"}
          </h3>
          <MoreHorizontal className="w-4 h-4 shrink-0 text-slate-400" />
        </div>
        <p className="text-[13.5px] leading-relaxed" style={{ color: tokens.colors.secondaryText }}>
          {data.content}
        </p>

        <div className="pt-2 border-t flex items-center justify-between gap-2" style={{ borderColor: tokens.colors.border }}>
          <div className="flex items-center gap-2.5 min-w-0">
            <ReviewerAvatar name={data.name || "Maya Lin"} src={data.avatar} size={34} />
            <div className="min-w-0">
              <div className="text-[13px] font-semibold truncate">{data.name || "Maya Lin"}</div>
              <div className="text-[11px] truncate" style={{ color: tokens.colors.secondaryText }}>
                @{data.username || "mayalin"} · {data.likes ?? 42} saves
              </div>
            </div>
          </div>
          <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-800 shrink-0">
            Follow
          </span>
        </div>
      </div>
    </div>
  );
};

export const ThreadsReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("threads");
  const handle = (data.username || "alexvance").replace(/^@/, "");

  return (
    <div
      className="w-full max-w-xl mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: "16px",
      }}
    >
      <div className="flex gap-3">
        {/* Left Avatar + Vertical Thread Connector Rail */}
        <div className="flex flex-col items-center shrink-0">
          <ReviewerAvatar name={data.name || "Alex Vance"} src={data.avatar} size={36} />
          <div className="w-0.5 flex-1 mt-2 rounded-full bg-zinc-200 min-h-[24px]" />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 min-w-0">
              <span className="font-semibold text-[14.5px] truncate">{handle}</span>
              {data.verified && <VerifiedBadgeIcon size={14} />}
            </div>
            <div className="flex items-center gap-2 text-[12.5px] shrink-0" style={{ color: tokens.colors.secondaryText }}>
              <span>{safeRelativeTime(data.date, "2h")}</span>
              <MoreHorizontal className="w-4 h-4" />
            </div>
          </div>

          {data.title && <p className="font-semibold text-[14.5px] leading-snug">{data.title}</p>}
          <p className="text-[14.5px] leading-[1.42] whitespace-pre-wrap break-words">{data.content}</p>

          {data.images && data.images.length > 0 && <ReviewMedia images={data.images} />}

          <div className="flex items-center gap-4 pt-1 text-zinc-700">
            <Heart className="w-[18px] h-[18px]" />
            <MessageCircle className="w-[18px] h-[18px]" />
            <Repeat2 className="w-[18px] h-[18px]" />
            <Send className="w-[18px] h-[18px]" />
          </div>

          <div className="text-[12.5px]" style={{ color: tokens.colors.secondaryText }}>
            {data.replies ?? 7} replies · {data.likes ?? 42} likes
          </div>
        </div>
      </div>
    </div>
  );
};

export const TwitchReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("twitch");
  const handle = (data.username || "streamer_qa").replace(/^@/, "");

  return (
    <div
      className="w-full max-w-xl mx-auto overflow-hidden"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.background,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
      }}
    >
      {/* Stream Header Banner */}
      <div
        className="px-4 py-3 border-b flex items-center justify-between gap-3"
        style={{ backgroundColor: tokens.colors.surface, borderColor: tokens.colors.border }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="rounded-full ring-2 ring-[#9146ff] p-0.5 shrink-0">
            <ReviewerAvatar name={data.name || "Alex Vance"} src={data.avatar} size={34} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[14px] truncate">{data.name || "Alex Vance"}</span>
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase text-white inline-flex items-center gap-1"
                style={{ backgroundColor: tokens.colors.accent }}
              >
                <Radio className="w-2.5 h-2.5" /> LIVE
              </span>
            </div>
            <p className="text-[12px] truncate" style={{ color: tokens.colors.secondaryText }}>
              {data.title || "Design System Live Prototyping Session"} ·{" "}
              {data.productVariation || "Software & Game Development"}
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-rose-400 shrink-0 tabular-nums">
          {(data.likes || 42) * 18} viewers
        </span>
      </div>

      {/* Twitch Stream Chat Overlay Messages */}
      <div className="p-4 space-y-2.5 text-[13px] leading-snug">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="px-1 py-0.5 rounded text-[10px] font-bold bg-[#00ad03] text-white">MOD</span>
          <span className="font-bold text-[#00e5cb]">DesignMod:</span>
          <span style={{ color: tokens.colors.text }}>
            Welcome to the UI preview stream — testing WCAG contrast in chat overlay mode.
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 flex-wrap">
          {data.verified && (
            <span className="px-1 py-0.5 rounded text-[10px] font-bold bg-[#9146ff] text-white">VIP</span>
          )}
          <span className="font-bold text-[#c084fc]">{handle}:</span>
          <span className="break-words">{data.content}</span>
        </div>

        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="font-bold text-[#fb7185]">pixel_tester:</span>
          <span style={{ color: tokens.colors.secondaryText }}>
            Clean readability at 13px scale! {data.replies ?? 7} chatters active
          </span>
        </div>
      </div>
    </div>
  );
};

export const BlueskyReview: React.FC<{ data: ReviewData }> = ({ data }) => {
  const tokens = getPlatformTokens("bluesky");
  const cleanHandle = (data.username || "alexvance").replace(/^@/, "").replace(/\.bsky\.social$/, "");

  return (
    <div
      className="w-full max-w-xl mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: "16px",
      }}
    >
      <div className="flex items-start gap-3">
        <ReviewerAvatar name={data.name || "Alex Vance"} src={data.avatar} size={42} />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
              <span className="font-bold text-[15px] truncate">{data.name || "Alex Vance"}</span>
              {data.verified && <VerifiedBadgeIcon size={14} />}
              <span className="text-[13px] truncate" style={{ color: tokens.colors.secondaryText }}>
                @{cleanHandle}.bsky.social · {safeRelativeTime(data.date, "4h")}
              </span>
            </div>
            <MoreHorizontal className="w-4 h-4 shrink-0 text-slate-400" />
          </div>

          {data.title && (
            <div className="font-semibold text-[15px]" style={{ color: tokens.colors.primary }}>
              {data.title}
            </div>
          )}

          <p className="text-[15px] leading-[1.4] whitespace-pre-wrap break-words">{data.content}</p>

          {data.images && data.images.length > 0 && <ReviewMedia images={data.images} />}

          <div
            className="flex items-center justify-between pt-2 text-[12.5px] max-w-sm"
            style={{ color: tokens.colors.secondaryText }}
          >
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4" /> {data.replies ?? 7}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Repeat2 className="w-4 h-4" /> {data.shares ?? 3}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="w-4 h-4" /> {data.likes ?? 42}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bookmark className="w-4 h-4" />
              <Share className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
