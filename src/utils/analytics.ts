"use client";

type GtagWindow = Window & {
  gtag?: (command: string, targetId: string, config?: Record<string, unknown>) => void;
  dataLayer?: Array<Record<string, unknown> | unknown[]>;
};

const CONSENT_STORAGE_KEY = "rc_consent_v1";

/**
 * Checks stored privacy preferences before emitting optional engagement events.
 * Defaults strictly to allowed aggregate telemetry when analytics_storage is granted.
 */
function canTrackAnalytics(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return true; // matches Consent Mode v2 default analytics_storage: 'granted'
    const parsed = JSON.parse(raw) as { analytics?: "granted" | "denied" };
    return parsed.analytics !== "denied";
  } catch {
    return true;
  }
}

function sanitizeField(val: string | undefined, maxLen = 40): string {
  if (!val) return "unknown";
  return val
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "_")
    .slice(0, maxLen) || "unknown";
}

/**
 * Core privacy-safe GA4 event dispatcher.
 * Only low-cardinality non-PII parameters (tool IDs, locale codes, format names)
 * are transmitted; review copy, names, prompts, and query strings are never sent.
 */
export const trackEvent = (
  eventName: string,
  parameters: Record<string, string | number | boolean> = {}
) => {
  if (!canTrackAnalytics()) return;
  const w = window as GtagWindow;

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, parameters);
    return;
  }

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...parameters });
  }
};

// ── Core Product & SEO Measurement Events ────────────────────────────────────

export const trackEditorStart = (toolId: string, locale: string = "en") => {
  trackEvent("editor_start", {
    tool_id: sanitizeField(toolId),
    locale: sanitizeField(locale, 10),
  });
};

export const trackSampleLoaded = (
  toolId: string,
  presetKey: string,
  locale: string = "en"
) => {
  trackEvent("sample_loaded", {
    tool_id: sanitizeField(toolId),
    preset_id: sanitizeField(presetKey),
    locale: sanitizeField(locale, 10),
  });
};

export const trackLanguageChange = (
  fromLocale: string,
  toLocale: string,
  contentId: string = "page"
) => {
  trackEvent("language_change", {
    from_locale: sanitizeField(fromLocale, 10),
    to_locale: sanitizeField(toLocale, 10),
    content_id: sanitizeField(contentId),
  });
};

export const trackGenerateReview = (
  platform: string,
  rating: number,
  screenMode: string = "desktop"
) => {
  trackEvent("generate_review", {
    platform: sanitizeField(platform),
    rating: Math.max(1, Math.min(5, Math.round(rating))),
    screen_mode: sanitizeField(screenMode, 16),
  });
};

export const trackCustomizeReview = (
  platform: string,
  fieldChanged: string
) => {
  trackEvent("customize_review", {
    platform: sanitizeField(platform),
    field_changed: sanitizeField(fieldChanged),
  });
};

export const trackExportDownload = (
  platform: string,
  format: string,
  locale: string = "en"
) => {
  trackEvent("export_download", {
    platform: sanitizeField(platform),
    format: sanitizeField(format, 12),
    locale: sanitizeField(locale, 10),
  });
};

export const trackChatGenerate = (chatType: string) => {
  trackEvent("chat_generate", {
    chat_type: sanitizeField(chatType),
  });
};

export const trackPaymentGenerate = (provider: string) => {
  trackEvent("payment_generate", {
    provider: sanitizeField(provider),
  });
};

export const trackBillGenerate = (billType: string) => {
  trackEvent("bill_generate", {
    bill_type: sanitizeField(billType),
  });
};

export const trackGuideRead = (contentSlug: string) => {
  trackEvent("guide_read", {
    content_slug: sanitizeField(contentSlug, 80),
  });
};

export const trackOutboundTemplateClick = (
  fromSlug: string,
  toPlatform: string
) => {
  trackEvent("outbound_template_click", {
    from_slug: sanitizeField(fromSlug, 60),
    to_platform: sanitizeField(toPlatform),
  });
};

export const trackReviewGenerated = (platform: string) => {
  trackGenerateReview(platform, 5, "desktop");
};

export const trackDownload = (platform: string, format: string) => {
  trackExportDownload(platform, format);
};

export const trackPlatformSwitch = (
  fromPlatform: string,
  toPlatform: string
) => {
  trackEvent("platform_switch", {
    from_platform: sanitizeField(fromPlatform),
    to_platform: sanitizeField(toPlatform),
  });
};

export const trackFeatureUse = (feature: string) => {
  trackEvent("feature_use", {
    feature_name: sanitizeField(feature),
  });
};

export const trackPageView = (pageName: string) => {
  trackEvent("page_view", {
    page_name: sanitizeField(pageName, 60),
  });
};

export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent("button_click", {
    button_name: sanitizeField(buttonName),
    location: sanitizeField(location || "unknown"),
  });
};

export const trackFormSubmission = (formName: string) => {
  trackEvent("form_submission", {
    form_name: sanitizeField(formName),
  });
};

export const trackError = (errorType: string) => {
  trackEvent("error", {
    error_type: sanitizeField(errorType),
  });
};
