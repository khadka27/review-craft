import React from "react";

/**
 * Custom scoped vector icon primitives for platform renderers (Section 12).
 * Keeps platform visuals independent from Lucide UI stroke conventions.
 */

export const BackChevronIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 20,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M15 5l-7 7 7 7"
      stroke={color}
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BackArrowAndroidIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 20,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M19 12H5m0 0l6-6m-6 6l6 6"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const VideoCallVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 20,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.5" y="6" width="13.5" height="12" rx="2.5" stroke={color} strokeWidth="1.8" />
    <path
      d="M16.5 10.2l4.2-2.6A.8.8 0 0 1 22 8.28v7.44a.8.8 0 0 1-1.3.68l-4.2-2.6"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const PhoneCallVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 19,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MoreDotsVectorIcon: React.FC<{ color?: string; size?: number; horizontal?: boolean }> = ({
  color = "currentColor",
  size = 18,
  horizontal = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    {horizontal ? (
      <>
        <circle cx="5" cy="12" r="1.8" />
        <circle cx="12" cy="12" r="1.8" />
        <circle cx="19" cy="12" r="1.8" />
      </>
    ) : (
      <>
        <circle cx="12" cy="5.5" r="1.75" />
        <circle cx="12" cy="12" r="1.75" />
        <circle cx="12" cy="18.5" r="1.75" />
      </>
    )}
  </svg>
);

export const DoubleTickVectorIcon: React.FC<{ color?: string; single?: boolean; size?: number }> = ({
  color = "#53bdeb",
  single = false,
  size = 15,
}) => (
  <svg width={size} height={Math.round(size * 0.72)} viewBox="0 0 18 12" fill="none" aria-hidden="true">
    <path
      d="M1.5 6.5L4.8 9.8L11.2 2.2"
      stroke={color}
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {!single && (
      <path
        d="M6.8 6.5L10.1 9.8L16.5 2.2"
        stroke={color}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

export const PlusCircleVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 22,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.8" />
    <path d="M12 8v8M8 12h8" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const CameraVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 20,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 7.5A2.5 2.5 0 0 1 6.5 5h1.9l1.2-1.8a1 1 0 0 1 .83-.45h3.14a1 1 0 0 1 .83.45L15.6 5h1.9A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10Z"
      stroke={color}
      strokeWidth="1.8"
    />
    <circle cx="12" cy="12.5" r="3.2" stroke={color} strokeWidth="1.8" />
  </svg>
);

export const MicVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 19,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="3" width="6" height="11" rx="3" stroke={color} strokeWidth="1.8" />
    <path
      d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-3 0h6"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const SmileyVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "currentColor",
  size = 20,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.7" />
    <circle cx="9" cy="10" r="1.1" fill={color} />
    <circle cx="15" cy="10" r="1.1" fill={color} />
    <path
      d="M8.5 14.2a4.2 4.2 0 0 0 7 0"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

export const SendArrowVectorIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#ffffff",
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    <path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91Z" />
  </svg>
);

export const StarGlyphIcon: React.FC<{
  filled?: boolean;
  fillColor?: string;
  emptyColor?: string;
  size?: number;
  rounded?: boolean;
}> = ({
  filled = true,
  fillColor = "#fbbc04",
  emptyColor = "#dadce0",
  size = 16,
  rounded = true,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d={
        rounded
          ? "M12 2.6l2.75 5.58 6.16.9-4.46 4.35 1.05 6.13L12 16.66l-5.5 2.9 1.05-6.13L3.09 9.08l6.16-.9L12 2.6Z"
          : "M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2Z"
      }
      fill={filled ? fillColor : emptyColor}
    />
  </svg>
);

export const VerifiedBadgeIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#1d9bf0",
  size = 16,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill={color}
      d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34Zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77Z"
    />
  </svg>
);
