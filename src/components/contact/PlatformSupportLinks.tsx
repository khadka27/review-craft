"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { useContactSupport } from "./ContactSupportContext";

const CURATED_SUPPORT_PLATFORMS = [
  { id: "google", name: "Google Reviews", label: "Business Reviews" },
  { id: "amazon", name: "Amazon", label: "E-Commerce" },
  { id: "trustpilot", name: "Trustpilot", label: "Business Reviews" },
  { id: "chat-whatsapp", name: "WhatsApp Chat", label: "Messaging" },
  { id: "chat-messenger", name: "Messenger Chat", label: "Messaging" },
  { id: "instagram", name: "Instagram", label: "Social Media" },
  { id: "chat-telegram", name: "Telegram Chat", label: "Messaging" },
  { id: "chat-discord", name: "Discord Chat", label: "Messaging" },
  { id: "youtube", name: "YouTube", label: "Social Media" },
];

const IMPROVEMENT_AREAS = [
  "Review card layouts",
  "Messaging interface components",
  "Social media post designs",
  "Marketplace interface patterns",
  "Platform logos and icons",
  "Typography and spacing",
  "Mobile and desktop previews",
  "Image export quality",
  "Accessibility",
  "Educational guides",
];

export const PlatformSupportLinks: React.FC = () => {
  const { platformId, selectPlatformForSupport } = useContactSupport();

  return (
    <section
      aria-labelledby="platform-support-heading"
      className="bg-zinc-50/70 py-14 sm:py-20 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
                PLATFORM-SPECIFIC FEEDBACK
              </p>
              <h2
                id="platform-support-heading"
                className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
              >
                Need help with a specific platform?
              </h2>
              <p className="text-[15px] leading-relaxed text-zinc-600">
                Choose the tool you&apos;re using to prefill the form above with the affected
                platform and provide more relevant feedback.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/90 bg-white p-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Your feedback helps improve
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {IMPROVEMENT_AREAS.map((area) => (
                  <li key={area} className="flex items-center gap-2 text-xs text-zinc-700">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-violet-600" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/platforms"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              View all supported platforms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {CURATED_SUPPORT_PLATFORMS.map((platform) => {
                const isSelected = platformId === platform.id;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => selectPlatformForSupport(platform.id, platform.name)}
                    className={`group flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                      isSelected
                        ? "border-violet-600 bg-violet-50/70"
                        : "border-zinc-200 bg-white hover:border-violet-300 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <PlatformLogo platform={platform.id} size={24} decorative />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-zinc-900">
                          {platform.name}
                        </span>
                        <span className="block truncate text-[11px] text-zinc-500">
                          {platform.label}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-violet-700"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => selectPlatformForSupport("other-not-listed", "Other or Not Listed")}
                className="group flex items-center justify-between gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/80 p-3.5 text-left transition-colors hover:border-violet-400 hover:bg-violet-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-zinc-900">
                    Other / Not Listed
                  </span>
                  <span className="block text-[11px] text-zinc-500">
                    Prefill custom tool inquiry
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-violet-700"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
