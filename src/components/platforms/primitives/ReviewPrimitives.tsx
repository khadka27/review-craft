import React from "react";
import { StarGlyphIcon } from "./PlatformVectors";

export type RatingVariant =
  | "google-stars"
  | "trustpilot-tiles"
  | "amazon-stars"
  | "yelp-tiles"
  | "tripadvisor-bubbles"
  | "airbnb-compact"
  | "imdb-score"
  | "generic";

function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const ReviewerAvatar: React.FC<{
  name: string;
  src?: string;
  size?: number;
  backgroundColor?: string;
  textColor?: string;
}> = ({
  name,
  src,
  size = 40,
  backgroundColor = "#e2e8f0",
  textColor = "#334155",
}) => (
    <div
      className="shrink-0 rounded-full overflow-hidden flex items-center justify-center font-semibold select-none"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor,
        color: textColor,
        fontSize: `${Math.round(size * 0.36)}px`,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <span>{initialsFrom(name)}</span>
      )}
    </div>
  );

export const ReviewerInformation: React.FC<{
  name: string;
  subtitle?: string;
  badgeText?: string;
  textColor?: string;
  secondaryColor?: string;
}> = ({
  name,
  subtitle,
  badgeText,
  textColor = "#111827",
  secondaryColor = "#6b7280",
}) => (
    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-1.5 flex-wrap">
        <span
          className="truncate"
          style={{ fontSize: "14px", fontWeight: 600, color: textColor, lineHeight: 1.3 }}
        >
          {name}
        </span>
        {badgeText && (
          <span
            className="px-1.5 py-0.5 rounded text-[10px] font-semibold"
            style={{
              backgroundColor: "rgba(99, 102, 241, 0.1)",
              color: "#4338ca",
            }}
          >
            {badgeText}
          </span>
        )}
      </div>
      {subtitle && (
        <div
          className="truncate"
          style={{ fontSize: "12px", color: secondaryColor, lineHeight: 1.3, marginTop: "2px" }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );

export const ReviewHeader: React.FC<{
  name: string;
  avatar?: string;
  subtitle?: string;
  badgeText?: string;
  rightLabel?: string;
  avatarSize?: number;
  textColor?: string;
  secondaryColor?: string;
}> = ({
  name,
  avatar,
  subtitle,
  badgeText,
  rightLabel,
  avatarSize = 38,
  textColor = "#111827",
  secondaryColor = "#6b7280",
}) => (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <ReviewerAvatar name={name} src={avatar} size={avatarSize} />
        <ReviewerInformation
          name={name}
          subtitle={subtitle}
          badgeText={badgeText}
          textColor={textColor}
          secondaryColor={secondaryColor}
        />
      </div>
      {rightLabel && (
        <span style={{ fontSize: "12px", color: secondaryColor, whiteSpace: "nowrap" }}>
          {rightLabel}
        </span>
      )}
    </div>
  );

export const RatingDisplay: React.FC<{
  rating: number;
  variant?: RatingVariant;
  size?: number;
  label?: string;
  textColor?: string;
}> = ({ rating, variant = "generic", size = 16, label, textColor = "#374151" }) => {
  const clamped = Math.max(0, Math.min(5, rating));

  if (variant === "trustpilot-tiles") {
    const activeTileColor =
      clamped >= 4 ? "#00b67a" : clamped >= 3 ? "#73cf11" : clamped >= 2 ? "#ff8622" : "#ff3722";
    return (
      <div className="inline-flex items-center gap-1" aria-label={`${clamped} out of 5`}>
        {[1, 2, 3, 4, 5].map((idx) => (
          <span
            key={idx}
            className="inline-flex items-center justify-center"
            style={{
              width: `${size + 4}px`,
              height: `${size + 4}px`,
              backgroundColor: idx <= clamped ? activeTileColor : "#dcdce6",
              borderRadius: "2px",
            }}
          >
            <StarGlyphIcon filled fillColor="#ffffff" size={Math.round(size * 0.72)} rounded={false} />
          </span>
        ))}
        {label && (
          <span className="ml-1.5" style={{ fontSize: "12px", fontWeight: 600, color: textColor }}>
            {label}
          </span>
        )}
      </div>
    );
  }

  if (variant === "yelp-tiles") {
    const tileColor = clamped >= 4 ? "#ff5238" : clamped >= 3 ? "#ffad00" : "#dd3322";
    return (
      <div className="inline-flex items-center gap-1" aria-label={`${clamped} out of 5`}>
        {[1, 2, 3, 4, 5].map((idx) => (
          <span
            key={idx}
            className="inline-flex items-center justify-center rounded-[4px]"
            style={{
              width: `${size + 3}px`,
              height: `${size + 3}px`,
              backgroundColor: idx <= clamped ? tileColor : "#ebebeb",
            }}
          >
            <StarGlyphIcon filled fillColor="#ffffff" size={Math.round(size * 0.68)} rounded />
          </span>
        ))}
        {label && (
          <span className="ml-1.5" style={{ fontSize: "12px", color: textColor }}>
            {label}
          </span>
        )}
      </div>
    );
  }

  if (variant === "tripadvisor-bubbles") {
    return (
      <div className="inline-flex items-center gap-1" aria-label={`${clamped} out of 5`}>
        {[1, 2, 3, 4, 5].map((idx) => (
          <span
            key={idx}
            className="rounded-full inline-block"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              border: "2px solid #00aa6c",
              backgroundColor: idx <= clamped ? "#00aa6c" : "transparent",
            }}
          />
        ))}
        {label && (
          <span className="ml-1.5" style={{ fontSize: "12px", color: textColor }}>
            {label}
          </span>
        )}
      </div>
    );
  }

  const starFill =
    variant === "google-stars"
      ? "#fbbc04"
      : variant === "amazon-stars"
        ? "#de7921"
        : variant === "airbnb-compact"
          ? "#222222"
          : "#f59e0b";

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${clamped} out of 5`}>
      {[1, 2, 3, 4, 5].map((idx) => (
        <StarGlyphIcon
          key={idx}
          filled={idx <= Math.round(clamped)}
          fillColor={starFill}
          emptyColor="#dadce0"
          size={size}
          rounded={variant === "google-stars" || variant === "airbnb-compact"}
        />
      ))}
      {label && (
        <span className="ml-1.5" style={{ fontSize: "12px", fontWeight: 500, color: textColor }}>
          {label}
        </span>
      )}
    </div>
  );
};

export const ReviewTitle: React.FC<{ text: string; color?: string }> = ({
  text,
  color = "#111827",
}) =>
  text ? (
    <h3 style={{ fontSize: "15px", fontWeight: 700, color, lineHeight: 1.35, margin: 0 }}>
      {text}
    </h3>
  ) : null;

export const ReviewContent: React.FC<{ text: string; color?: string }> = ({
  text,
  color = "#1f2937",
}) => (
  <p
    className="whitespace-pre-wrap break-words"
    style={{ fontSize: "14px", color, lineHeight: 1.48, margin: 0 }}
  >
    {text}
  </p>
);

export const ReviewMedia: React.FC<{ images?: string[] }> = ({ images }) => {
  if (!images || images.length === 0) return null;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
      {images.map((src, i) => (
        <div key={`${src}-${i}`} className="rounded-lg overflow-hidden aspect-square bg-slate-100">
          <img src={src} alt={`Attachment ${i + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
};

export const RatingDistribution: React.FC<{
  bars: Array<{ label: string; percent: number }>;
  barColor?: string;
  textColor?: string;
}> = ({ bars, barColor = "#fbbc04", textColor = "#4b5563" }) => (
  <div className="space-y-1">
    {bars.map((bar) => (
      <div key={bar.label} className="flex items-center gap-2 text-[11px]" style={{ color: textColor }}>
        <span className="w-6 text-right font-medium">{bar.label}</span>
        <div className="flex-1 h-2 rounded-full bg-slate-200/80 overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{ width: `${Math.min(100, Math.max(0, bar.percent))}%`, backgroundColor: barColor }}
          />
        </div>
        <span className="w-8 tabular-nums text-right">{bar.percent}%</span>
      </div>
    ))}
  </div>
);

export const ReviewInteractions: React.FC<{
  helpfulLabel: string;
  secondaryLabel?: string;
  color?: string;
}> = ({ helpfulLabel, secondaryLabel, color = "#5f6368" }) => (
  <div className="flex items-center gap-3 flex-wrap pt-1" style={{ fontSize: "12px", color }}>
    <span className="px-2.5 py-1 rounded-full border border-current/20 font-medium">
      {helpfulLabel}
    </span>
    {secondaryLabel && <span className="font-medium">{secondaryLabel}</span>}
  </div>
);

export const BusinessResponse: React.FC<{
  authorLabel: string;
  body: string;
  dateLabel?: string;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
}> = ({
  authorLabel,
  body,
  dateLabel,
  backgroundColor = "#f8f9fa",
  borderColor = "#1a73e8",
  textColor = "#374151",
}) => (
    <div
      className="mt-2 rounded-lg p-3 border-l-[3px]"
      style={{ backgroundColor, borderLeftColor: borderColor }}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span style={{ fontSize: "12.5px", fontWeight: 600, color: textColor }}>{authorLabel}</span>
        {dateLabel && (
          <span style={{ fontSize: "11px", color: textColor, opacity: 0.7 }}>{dateLabel}</span>
        )}
      </div>
      <p style={{ fontSize: "13px", color: textColor, lineHeight: 1.4, margin: 0 }}>{body}</p>
    </div>
  );

export const ProductInformation: React.FC<{
  label: string;
  color?: string;
}> = ({ label, color = "#565959" }) => (
  <div style={{ fontSize: "12px", color, lineHeight: 1.3 }}>{label}</div>
);

export const ReviewDisclosure: React.FC<{
  text?: string;
  color?: string;
}> = ({ text = "Sample UI mockup for  demonstration", color = "#64748b" }) => (
  <div style={{ fontSize: "10.5px", color, lineHeight: 1.3 }}>{text}</div>
);
