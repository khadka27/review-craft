"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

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

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(saved) as { analytics?: ConsentState; ads?: ConsentState };
        applyConsentToGtag(parsed.analytics || "granted", parsed.ads || "denied");
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener("rc-open-cookie-settings", handleOpen);
    return () => window.removeEventListener("rc-open-cookie-settings", handleOpen);
  }, []);

  const savePreference = (analytics: ConsentState, ads: ConsentState) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ analytics, ads }));
    } catch {}
    applyConsentToGtag(analytics, ads);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and privacy consent preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-slate-700 bg-slate-900/95 p-4 text-white shadow-2xl backdrop-blur-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            We use privacy-safe analytics to measure tool performance and optional ad cookies. Mockup inputs stay in your browser.{" "}
            <Link href="/cookie-policy" className="underline text-indigo-300 hover:text-white">
              Cookie Policy
            </Link>
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => savePreference("denied", "denied")}
            className="px-3 py-1.5 rounded-lg border border-slate-600 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => savePreference("granted", "granted")}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
