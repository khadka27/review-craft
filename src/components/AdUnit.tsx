"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { useAuth } from "./auth/AuthProvider";

const DEFAULT_BANNER_KEY = "5560ea7bda1085e378968c1a7f14d0ce";
const DEFAULT_BANNER_SRC =
  "https://bauval.org/22/5560ea7bda1085e378968c1a7f14d0ce";
const DEFAULT_NATIVE_KEY = "acad67818e49f75ec21dae27fd2212fa";
const DEFAULT_NATIVE_SRC =
  "https://bauval.org/21/acad67818e49f75ec21dae27fd2212fa";
const DEFAULT_SMARTLINK_URL =
  "https://araplhn.org/4/3566dbe8004ba661aaa5d04431d49b73";

interface AdUnitProps {
  /** "banner" renders the 468x60 iframe banner; "native" renders the 4:1 native widget */
  variant?: "banner" | "native";
  /** Override Adsterra placement key */
  adKey?: string;
  /** Override Adsterra invoke script URL */
  scriptSrc?: string;
  /** Use "card" on dark-background pages so black widget text stays readable */
  surface?: "transparent" | "card";
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Reusable Adsterra ad unit component supporting 468x60 Banner and 4:1 Native Banner.
 * Automatically suppressed when the user is signed in to Personal Ad-Free Mode.
 */
export default function AdUnit({
  variant = "banner",
  adKey,
  scriptSrc,
  surface = "transparent",
  width = 468,
  height = 60,
  className = "",
}: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const resolvedKey =
    adKey ||
    (variant === "native"
      ? process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_KEY || DEFAULT_NATIVE_KEY
      : process.env.NEXT_PUBLIC_ADSTERRA_BANNER_KEY || DEFAULT_BANNER_KEY);

  const resolvedSrc =
    scriptSrc ||
    (variant === "native"
      ? process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SRC || DEFAULT_NATIVE_SRC
      : process.env.NEXT_PUBLIC_ADSTERRA_BANNER_SRC || DEFAULT_BANNER_SRC);

  const isExcludedRoute =
    pathname?.startsWith("/login") || pathname?.startsWith("/render-card");

  useEffect(() => {
    if (isAuthenticated || isExcludedRoute || !resolvedKey || !resolvedSrc) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const invokeScript = document.createElement("script");
    invokeScript.setAttribute("data-cfasync", "false");

    if (variant === "native") {
      // Mount container first, then load the high-priority native banner script
      invokeScript.async = true;
      invokeScript.setAttribute("fetchpriority", "high");
      invokeScript.src = resolvedSrc;

      const targetDiv = document.createElement("div");
      targetDiv.id = `container-${resolvedKey}`;

      container.appendChild(invokeScript);
      container.appendChild(targetDiv);
    } else {
      // Standard 468x60 banner sets atOptions right before the invoke script
      const configScript = document.createElement("script");
      configScript.text = `atOptions = ${JSON.stringify({
        key: resolvedKey,
        format: "iframe",
        height,
        width,
        params: {},
      })};`;

      invokeScript.src = resolvedSrc;

      container.appendChild(configScript);
      container.appendChild(invokeScript);
    }

    return () => {
      container.innerHTML = "";
    };
  }, [
    isAuthenticated,
    isExcludedRoute,
    variant,
    resolvedKey,
    resolvedSrc,
    width,
    height,
  ]);

  if (isAuthenticated || isExcludedRoute || !resolvedKey || !resolvedSrc) {
    return null;
  }

  const surfaceClasses =
    surface === "card"
      ? "rounded-2xl bg-white/95 p-4 border border-slate-200/80 shadow-sm"
      : "";

  return (
    <div
      data-adsterra={variant}
      className={`ad-unit-wrapper my-6 flex w-full justify-center overflow-x-auto text-center ${surfaceClasses} ${className}`}
    >
      <div
        ref={containerRef}
        className={
          variant === "native"
            ? "w-full max-w-4xl"
            : "flex min-h-[60px] items-center justify-center"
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
