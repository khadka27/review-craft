"use client";

import React, { useEffect, useState } from "react";
import {
  FALLBACK_BRAND,
  getPlatformBrand,
  type BrandIconType,
} from "@/config/platform-brands";

export interface PlatformLogoProps {
  /** Platform ID, slug, or alias resolved through platform-brands registry */
  platform: string;
  /** Rendered width and height in pixels */
  size?: number;
  /** Surfaces where dark silhouettes need a light/white icon variant */
  theme?: "light" | "dark" | "auto";
  /** Optional asset preference; falls back to the registry default icon */
  variant?: BrandIconType;
  /**
   * Optional neutral surface container for transparent marks/wordmarks.
   * Full-bleed app icons never receive redundant extra frames.
   */
  withContainer?: boolean;
  /** Custom accessible label override */
  alt?: string;
  /** Marks the logo decorative when adjacent text already names the platform */
  decorative?: boolean;
  /** Additional classes applied to the root element */
  className?: string;
}

export function PlatformLogo({
  platform,
  size = 24,
  theme = "auto",
  variant,
  withContainer = false,
  alt,
  decorative = false,
  className = "",
}: PlatformLogoProps) {
  const brand = getPlatformBrand(platform);

  // When rendered inside a light-tile container (`withContainer`), always use the crisp
  // full-color / light-background mark so every brand preserves its authentic palette.
  const preferredSrc = (() => {
    if (variant === "wordmark" && brand.wordmark) {
      return brand.wordmark;
    }
    if (!withContainer && theme === "dark" && brand.darkIcon) {
      return brand.darkIcon;
    }
    if (theme === "light" && brand.lightIcon) {
      return brand.lightIcon;
    }
    return brand.icon;
  })();

  const [imgSrc, setImgSrc] = useState<string>(preferredSrc);

  useEffect(() => {
    setImgSrc(preferredSrc);
  }, [preferredSrc]);

  const computedAlt = decorative ? "" : (alt ?? `${brand.name} logo`);

  const imgElement = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={computedAlt}
      aria-hidden={decorative || undefined}
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      onError={() => {
        if (imgSrc !== FALLBACK_BRAND.icon) {
          setImgSrc(FALLBACK_BRAND.icon);
        }
      }}
      style={
        withContainer && brand.iconType !== "app-icon"
          ? undefined
          : { width: size, height: size }
      }
      className={
        withContainer && brand.iconType !== "app-icon"
          ? "h-full w-full object-contain select-none"
          : `inline-block shrink-0 object-contain select-none ${
              brand.iconType === "app-icon" ? "rounded-[22%]" : ""
            } ${className}`
      }
    />
  );

  // Only wrap transparent marks / wide wordmarks when explicitly requested (e.g. mega menus or uniform grids).
  // App icons already carry their own shape and background, so they render cleanly at full tile size.
  if (withContainer) {
    if (brand.iconType === "app-icon") {
      return (
        <span
          style={{ width: size, height: size }}
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[22%] ${className}`}
        >
          {imgElement}
        </span>
      );
    }

    const padding = Math.max(4, Math.round(size * 0.16));
    const containerTone =
      theme === "dark"
        ? "bg-white/[0.96] border border-white/15 shadow-xs"
        : "bg-white border border-slate-200/80 shadow-xs";

    return (
      <span
        style={{ width: size, height: size, padding }}
        className={`inline-flex shrink-0 items-center justify-center rounded-xl ${containerTone} ${className}`}
      >
        {imgElement}
      </span>
    );
  }

  return imgElement;
}

export default PlatformLogo;
