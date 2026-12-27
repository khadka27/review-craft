"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import {
  LOCALIZED_ROUTE_CLUSTERS,
  SITE_LOCALES,
  detectLocaleFromPathname,
  resolveContentIdFromPath,
  type SiteLocale,
} from "@/lib/seo/i18n-routes";
import { trackLanguageChange } from "@/utils/analytics";

const PUBLISHED_SWITCH_LOCALES: SiteLocale[] = ["en", "de", "fr", "es", "it"];

export const LanguageSwitcher: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const pathname = usePathname() || "/";
  const activeLocale = detectLocaleFromPathname(pathname);
  const contentId = resolveContentIdFromPath(pathname);

  useEffect(() => {
    document.documentElement.lang = activeLocale;
  }, [activeLocale]);

  const getTargetHref = (targetLocale: SiteLocale): string => {
    if (contentId) {
      const entry = LOCALIZED_ROUTE_CLUSTERS[contentId][targetLocale];
      if (entry?.published) {
        return entry.path;
      }
    }
    return LOCALIZED_ROUTE_CLUSTERS.home[targetLocale].path;
  };

  return (
    <nav
      aria-label="Language switcher"
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
    >
      <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#85858F] mr-1">
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Language:</span>
      </span>
      {PUBLISHED_SWITCH_LOCALES.map((loc) => {
        const meta = SITE_LOCALES[loc];
        if (!meta.published) return null;
        const isCurrent = loc === activeLocale;
        const href = getTargetHref(loc);

        return (
          <Link
            key={loc}
            href={href}
            hrefLang={meta.hreflang}
            lang={loc}
            aria-current={isCurrent ? "page" : undefined}
            onClick={() => {
              if (!isCurrent) {
                trackLanguageChange(activeLocale, loc, contentId || "global");
              }
            }}
            className={`rounded-md px-2 py-1 text-[12px] font-medium transition-colors ${
              isCurrent
                ? "bg-white/15 text-white border border-white/25"
                : "text-[#A1A1AA] hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            {meta.nativeName}
          </Link>
        );
      })}
    </nav>
  );
};
