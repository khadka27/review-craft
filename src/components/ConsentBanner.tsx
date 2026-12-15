"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

const CONSENT_STORAGE_KEY = "rc_consent_preferences_v1";

type ConsentState = "granted" | "denied";

function applyConsentToGtag(analytics: ConsentState, ads: ConsentState) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  const payload = {
    analytics_storage: analytics,
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  };
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", payload);
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push(["consent", "update", payload]);
  }
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState<ConsentState>("granted");
  const [adsConsent, setAdsConsent] = useState<ConsentState>("denied");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(saved) as { analytics?: ConsentState; ads?: ConsentState };
        const a = parsed.analytics || "granted";
        const ad = parsed.ads || "denied";
        setAnalyticsConsent(a);
        setAdsConsent(ad);
        applyConsentToGtag(a, ad);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => {
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener("rc-open-cookie-settings", handleOpen);
    return () => window.removeEventListener("rc-open-cookie-settings", handleOpen);
  }, []);

  const savePreference = (analytics: ConsentState, ads: ConsentState) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ analytics, ads }));
    } catch {}
    setAnalyticsConsent(analytics);
    setAdsConsent(ads);
    applyConsentToGtag(analytics, ads);
    setVisible(false);
    setShowPrefs(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie and privacy consent preferences"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:w-[390px] z-40 rounded-xl border border-[#E4E4E7] bg-white/95 p-3.5 text-[#18181B] shadow-lg backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
          <p className="text-xs text-[#52525B] leading-relaxed">
            Privacy-safe cookies help measure tools &amp; ads. Mockup data never leaves your browser.{" "}
            <Link href="/cookie-policy" className="underline text-[#18181B] hover:text-[#7C3AED]">
              Cookie Policy
            </Link>
          </p>
        </div>
        <button
          type="button"
          onClick={() => savePreference("denied", "denied")}
          aria-label="Dismiss and keep essential cookies only"
          className="p-1 rounded-md text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {showPrefs && (
        <div className="mt-2.5 pt-2.5 border-t border-[#E4E4E7] space-y-2 text-xs">
          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <span className="text-[#18181B] font-medium">Privacy-safe Analytics</span>
            <input
              type="checkbox"
              checked={analyticsConsent === "granted"}
              onChange={(e) => setAnalyticsConsent(e.target.checked ? "granted" : "denied")}
              className="accent-[#7C3AED] w-3.5 h-3.5"
            />
          </label>
          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <span className="text-[#18181B] font-medium">Optional Ad Personalization</span>
            <input
              type="checkbox"
              checked={adsConsent === "granted"}
              onChange={(e) => setAdsConsent(e.target.checked ? "granted" : "denied")}
              className="accent-[#7C3AED] w-3.5 h-3.5"
            />
          </label>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowPrefs((v) => !v)}
          className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>{showPrefs ? "Hide preferences" : "Preferences"}</span>
        </button>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={() => savePreference("denied", "denied")}
            className="px-2.5 py-1.5 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] text-xs font-semibold text-[#18181B] transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          {showPrefs ? (
            <button
              type="button"
              onClick={() => savePreference(analyticsConsent, adsConsent)}
              className="px-3 py-1.5 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Save Choices
            </button>
          ) : (
            <button
              type="button"
              onClick={() => savePreference("granted", "granted")}
              className="px-3 py-1.5 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Accept All
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
