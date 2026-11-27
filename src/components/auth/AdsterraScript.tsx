"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

interface AdsterraScriptProps {
  socialBarSrc?: string;
}

const DEFAULT_SOCIAL_BAR_SRC =
  "https://bauval.org/14/261b9f49c9765ebabfee045522b7e948";

/**
 * Conditionally loads the Adsterra Social Bar script right before </body>
 * only for public non-authenticated visitors (suppressed on /login and /render-card).
 */
export default function AdsterraScript({
  socialBarSrc = process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR_SRC ||
    DEFAULT_SOCIAL_BAR_SRC,
}: AdsterraScriptProps) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const isExcludedRoute =
    pathname?.startsWith("/login") || pathname?.startsWith("/render-card");

  if (isAuthenticated || isExcludedRoute || !socialBarSrc) {
    return null;
  }

  return (
    <Script
      src={socialBarSrc}
      strategy="lazyOnload"
      id="adsterra-social-bar"
      data-cfasync="false"
      data-adsterra="social-bar"
    />
  );
}
