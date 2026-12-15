import type { StudioLocale } from "@/types/editor";

export interface LocaleMeta {
  code: StudioLocale;
  label: string;
  flag: string;
  dir: "ltr" | "rtl";
}

export const STUDIO_LOCALES: LocaleMeta[] = [
  { code: "en-US", label: "English (US)", flag: "US", dir: "ltr" },
  { code: "en-GB", label: "English (UK)", flag: "GB", dir: "ltr" },
  { code: "en-CA", label: "English (CA)", flag: "CA", dir: "ltr" },
  { code: "en-AU", label: "English (AU)", flag: "AU", dir: "ltr" },
  { code: "de-DE", label: "Deutsch (DE)", flag: "DE", dir: "ltr" },
  { code: "fr-FR", label: "Français (FR)", flag: "FR", dir: "ltr" },
  { code: "es-ES", label: "Español (ES)", flag: "ES", dir: "ltr" },
];

export function formatLocalizedDate(
  dateInput: Date | string,
  locale: StudioLocale = "en-US"
): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return typeof dateInput === "string" ? dateInput : "";
  }
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatLocalizedCount(
  value: number,
  locale: StudioLocale = "en-US",
  compact = true
): string {
  if (!Number.isFinite(value)) return "0";
  return new Intl.NumberFormat(locale, {
    notation: compact && Math.abs(value) >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

export function getRelativeDateLabel(
  dateInput: Date | string,
  locale: StudioLocale = "en-US"
): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "Recently";

  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  if (absSeconds < 60) return rtf.format(diffSeconds, "second");
  if (absSeconds < 3600) return rtf.format(Math.round(diffSeconds / 60), "minute");
  if (absSeconds < 86400) return rtf.format(Math.round(diffSeconds / 3600), "hour");
  if (absSeconds < 2592000) return rtf.format(Math.round(diffSeconds / 86400), "day");
  if (absSeconds < 31536000) return rtf.format(Math.round(diffSeconds / 2592000), "month");
  return rtf.format(Math.round(diffSeconds / 31536000), "year");
}
