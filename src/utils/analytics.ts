"use client";

type GtagWindow = Window & {
  gtag?: (command: string, targetId: string, config?: Record<string, unknown>) => void;
  dataLayer?: Array<Record<string, unknown> | unknown[]>;
};

/**
 * Core GA4 event dispatcher. Uses window.gtag initialized in layout.tsx
 * and falls back to pushing to dataLayer if gtag is not yet hydrated.
 */
export const trackEvent = (
  eventName: string,
  parameters: Record<string, unknown> = {}
) => {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, parameters);
    return;
  }

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...parameters });
  }
};

// ── Section 9 GA4 Event Specification ────────────────────────────────────────

export const trackGenerateReview = (
  platform: string,
  rating: number,
  screenMode: string = "desktop"
) => {
  trackEvent("generate_review", {
    platform,
    rating,
    screen_mode: screenMode,
  });
};

export const trackCustomizeReview = (
  platform: string,
  fieldChanged: string
) => {
  trackEvent("customize_review", {
    platform,
    field_changed: fieldChanged,
  });
};

export const trackExportDownload = (platform: string, format: string) => {
  trackEvent("export_download", {
    platform,
    format: format.toLowerCase(),
  });
};

export const trackChatGenerate = (chatType: string) => {
  trackEvent("chat_generate", {
    chat_type: chatType,
  });
};

export const trackPaymentGenerate = (provider: string) => {
  trackEvent("payment_generate", {
    provider,
  });
};

export const trackBillGenerate = (billType: string) => {
  trackEvent("bill_generate", {
    bill_type: billType,
  });
};

export const trackGuideRead = (contentSlug: string) => {
  trackEvent("guide_read", {
    content_slug: contentSlug,
  });
};

export const trackOutboundTemplateClick = (
  fromSlug: string,
  toPlatform: string
) => {
  trackEvent("outbound_template_click", {
    from_slug: fromSlug,
    to_platform: toPlatform,
  });
};

// ── Backward-Compatible Wrappers ─────────────────────────────────────────────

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
    from_platform: fromPlatform,
    to_platform: toPlatform,
  });
};

export const trackFeatureUse = (feature: string) => {
  trackEvent("feature_use", {
    feature_name: feature,
  });
};

export const trackPageView = (pageName: string) => {
  trackEvent("page_view", {
    page_name: pageName,
  });
};

export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent("button_click", {
    button_name: buttonName,
    location: location || "unknown",
  });
};

export const trackFormSubmission = (formName: string) => {
  trackEvent("form_submission", {
    form_name: formName,
  });
};

export const trackError = (errorType: string, errorMessage?: string) => {
  trackEvent("error", {
    error_type: errorType,
    error_message: errorMessage || "Unknown error",
  });
};
