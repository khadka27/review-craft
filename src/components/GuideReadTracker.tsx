"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { trackGuideRead, trackOutboundTemplateClick } from "@/utils/analytics";

interface GuideReadTrackerProps {
  contentSlug: string;
}

/**
 * Fires GA4 `guide_read` once per page visit when reader passes 75% scroll depth.
 */
export function GuideReadTracker({ contentSlug }: GuideReadTrackerProps) {
  const firedRef = useRef(false);

  useEffect(() => {
    firedRef.current = false;

    const handleScroll = () => {
      if (firedRef.current) return;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      if (scrollTop / maxScroll >= 0.75) {
        firedRef.current = true;
        trackGuideRead(contentSlug);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [contentSlug]);

  return null;
}

interface TrackedToolLinkProps {
  href: string;
  fromSlug: string;
  toPlatform: string;
  className?: string;
  children: React.ReactNode;
}

export function TrackedToolLink({
  href,
  fromSlug,
  toPlatform,
  className = "",
  children,
}: TrackedToolLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => trackOutboundTemplateClick(fromSlug, toPlatform)}
      className={className}
    >
      {children}
    </Link>
  );
}
