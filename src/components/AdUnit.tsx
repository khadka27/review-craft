"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { useAuth } from "./auth/AuthProvider";

export type AdVariant =
  | "banner"
  | "banner-468x60"
  | "banner-320x50"
  | "banner-728x90"
  | "banner-300x250"
  | "banner-160x300"
  | "banner-160x600"
  | "native";

interface SlotConfig {
  key: string;
  src: string;
  width: number;
  height: number;
}

const DEFAULT_NATIVE_KEY = "acad67818e49f75ec21dae27fd2212fa";
const DEFAULT_NATIVE_SRC = "https://bauval.org/21/acad67818e49f75ec21dae27fd2212fa";
const DEFAULT_SMARTLINK_URL = "https://araplhn.org/4/3566dbe8004ba661aaa5d04431d49b73";

const BANNER_SLOTS: Record<Exclude<AdVariant, "banner" | "native">, SlotConfig> = {
  "banner-468x60": {
    key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_KEY || "5560ea7bda1085e378968c1a7f14d0ce",
    src: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_SRC || "https://bauval.org/22/5560ea7bda1085e378968c1a7f14d0ce",
    width: 468,
    height: 60,
  },
  "banner-320x50": {
    key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320X50_KEY || "c23726b164d0965e63e00df54b42154f",
    src: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320X50_SRC || "https://bauval.org/22/c23726b164d0965e63e00df54b42154f",
    width: 320,
    height: 50,
  },
  "banner-728x90": {
    key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728X90_KEY || "9121146a3195e7e633846dab74b4f9fb",
    src: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728X90_SRC || "https://bauval.org/22/9121146a3195e7e633846dab74b4f9fb",
    width: 728,
    height: 90,
  },
  "banner-300x250": {
    key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_300X250_KEY || "31f3116dd6f1cd75149c86ed92ebf61e",
    src: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_300X250_SRC || "https://bauval.org/22/31f3116dd6f1cd75149c86ed92ebf61e",
    width: 300,
    height: 250,
  },
  "banner-160x300": {
    key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X300_KEY || "a81fb64ee7d8e513bdb5dce5d0a0f2e5",
    src: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X300_SRC || "https://bauval.org/22/a81fb64ee7d8e513bdb5dce5d0a0f2e5",
    width: 160,
    height: 300,
  },
  "banner-160x600": {
    key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X600_KEY || "b3bf365bb616ac149301db802307a4c6",
    src: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X600_SRC || "https://bauval.org/22/b3bf365bb616ac149301db802307a4c6",
    width: 160,
    height: 600,
  },
};

// Serialize iframe banner injections so concurrent scripts do not overwrite window.atOptions
let bannerLoadQueue: Promise<void> = Promise.resolve();

function enqueueBannerLoad(task: () => Promise<void>): void {
  bannerLoadQueue = bannerLoadQueue.then(task).catch(() => {});
}

interface AdUnitProps {
  /**
   * "banner" automatically selects 728x90 (desktop), 468x60 (small tablet), or 320x50 (mobile).
   * Or specify an exact slot: "banner-160x300", "banner-320x50", "banner-300x250", "banner-160x600", "banner-728x90", "banner-468x60", "native".
   */
  variant?: AdVariant;
  /** Override Adsterra placement key */
  adKey?: string;
  /** Override Adsterra invoke script URL */
  scriptSrc?: string;
  /** Use "card" on dark-background pages so native black text stays readable */
  surface?: "transparent" | "card";
  width?: number;
  height?: number;
  /** Only load/render when window.innerWidth >= minViewportWidth */
  minViewportWidth?: number;
  /** Only load/render when window.innerWidth <= maxViewportWidth */
  maxViewportWidth?: number;
  className?: string;
}

/**
 * Reusable Adsterra ad unit component supporting all banner dimensions + 4:1 Native Banner.
 * Remains collapsed (zero height / zero visible card) until ad content actually renders,
 * preventing empty white boxes or large vertical gaps if blocked or unfilled.
 */
export default function AdUnit({
  variant = "banner",
  adKey,
  scriptSrc,
  surface = "transparent",
  width,
  height,
  minViewportWidth,
  maxViewportWidth,
  className = "",
}: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasAdContent, setHasAdContent] = useState(false);
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const isExcludedRoute =
    pathname?.startsWith("/login") || pathname?.startsWith("/render-card");

  useEffect(() => {
    setHasAdContent(false);

    if (isAuthenticated || isExcludedRoute || typeof window === "undefined") {
      return;
    }

    const vw = window.innerWidth;
    if (minViewportWidth !== undefined && vw < minViewportWidth) {
      return;
    }
    if (maxViewportWidth !== undefined && vw > maxViewportWidth) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";
    let cancelled = false;

    const resolveSlot = (): { isNative: boolean; key: string; src: string; w: number; h: number } => {
      if (variant === "native") {
        return {
          isNative: true,
          key: adKey || process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_KEY || DEFAULT_NATIVE_KEY,
          src: scriptSrc || process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SRC || DEFAULT_NATIVE_SRC,
          w: 0,
          h: 0,
        };
      }

      const effectiveVariant: Exclude<AdVariant, "banner" | "native"> =
        variant === "banner"
          ? vw >= 768
            ? "banner-728x90"
            : vw >= 500
            ? "banner-468x60"
            : "banner-320x50"
          : variant;

      const cfg = BANNER_SLOTS[effectiveVariant];
      return {
        isNative: false,
        key: adKey || cfg.key,
        src: scriptSrc || cfg.src,
        w: width ?? cfg.width,
        h: height ?? cfg.height,
      };
    };

    const slot = resolveSlot();
    if (!slot.key || !slot.src) return;

    const checkRenderedAd = () => {
      if (cancelled || !container) return;
      const iframe = container.querySelector("iframe");
      const nativeContainer = container.querySelector(`#container-${slot.key}`);
      const hasVisibleFrame =
        Boolean(iframe) && (iframe?.getBoundingClientRect().height || 0) > 8;
      const hasVisibleNative =
        Boolean(nativeContainer) &&
        nativeContainer!.children.length > 0 &&
        (nativeContainer?.getBoundingClientRect().height || 0) > 8;

      if (hasVisibleFrame || hasVisibleNative) {
        setHasAdContent(true);
      }
    };

    const observer = new MutationObserver(() => {
      checkRenderedAd();
    });
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
    });

    if (slot.isNative) {
      const invokeScript = document.createElement("script");
      invokeScript.async = true;
      invokeScript.setAttribute("data-cfasync", "false");
      invokeScript.setAttribute("fetchpriority", "high");
      invokeScript.src = slot.src;

      const targetDiv = document.createElement("div");
      targetDiv.id = `container-${slot.key}`;

      container.appendChild(invokeScript);
      container.appendChild(targetDiv);
    } else {
      enqueueBannerLoad(
        () =>
          new Promise<void>((resolve) => {
            if (cancelled || !container) {
              resolve();
              return;
            }

            const optionsPayload = {
              key: slot.key,
              format: "iframe",
              height: slot.h,
              width: slot.w,
              params: {},
            };
            (window as unknown as { atOptions?: typeof optionsPayload }).atOptions = optionsPayload;

            const configScript = document.createElement("script");
            configScript.text = `atOptions = ${JSON.stringify(optionsPayload)};`;

            const invokeScript = document.createElement("script");
            invokeScript.setAttribute("data-cfasync", "false");
            invokeScript.src = slot.src;

            let settled = false;
            const finish = () => {
              if (!settled) {
                settled = true;
                checkRenderedAd();
                resolve();
              }
            };

            const queueSafetyTimer = window.setTimeout(finish, 1400);
            invokeScript.onload = () => {
              window.clearTimeout(queueSafetyTimer);
              finish();
            };
            invokeScript.onerror = () => {
              window.clearTimeout(queueSafetyTimer);
              finish();
            };

            container.appendChild(configScript);
            container.appendChild(invokeScript);
          }),
      );
    }

    const fallbackCheckTimer = window.setTimeout(checkRenderedAd, 1800);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackCheckTimer);
      observer.disconnect();
      container.innerHTML = "";
    };
  }, [
    isAuthenticated,
    isExcludedRoute,
    variant,
    adKey,
    scriptSrc,
    width,
    height,
    minViewportWidth,
    maxViewportWidth,
  ]);

  if (isAuthenticated || isExcludedRoute) {
    return null;
  }

  const surfaceClasses =
    hasAdContent && surface === "card"
      ? "rounded-2xl bg-white/95 p-4 border border-slate-200/80 shadow-sm"
      : "";

  return (
    <div
      data-adsterra={variant}
      aria-hidden={!hasAdContent}
      className={
        hasAdContent
          ? `ad-unit-wrapper my-4 flex w-full justify-center overflow-x-auto text-center ${surfaceClasses} ${className}`
          : "ad-unit-wrapper h-0 my-0 p-0 overflow-hidden opacity-0 pointer-events-none"
      }
    >
      <div
        ref={containerRef}
        className={
          variant === "native"
            ? "w-full max-w-4xl"
            : "flex items-center justify-center max-w-full"
        }
      />
    </div>
  );
}

interface AdsterraSmartlinkProps {
  href?: string;
  label?: string;
  className?: string;
}

/**
 * Standard HTML hyperlink for Adsterra Smartlink, suppressed in Personal Ad-Free Mode.
 */
export function AdsterraSmartlink({
  href = process.env.NEXT_PUBLIC_ADSTERRA_SMARTLINK_URL ||
    DEFAULT_SMARTLINK_URL,
  label = "Sponsored Partner Resource",
  className = "",
}: AdsterraSmartlinkProps) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const isExcludedRoute =
    pathname?.startsWith("/login") || pathname?.startsWith("/render-card");

  if (isAuthenticated || isExcludedRoute || !href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      data-adsterra="smartlink"
      className={`ad-unit-wrapper inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-white underline underline-offset-4 transition-colors ${className}`}
    >
      <span>{label}</span>
      <ExternalLink className="w-3 h-3" />
    </a>
  );
}
