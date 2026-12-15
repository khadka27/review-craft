"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

interface ContactSuccessPanelProps {
  referenceId: string;
  onReset: () => void;
}

export const ContactSuccessPanel: React.FC<ContactSuccessPanelProps> = ({
  referenceId,
  onReset,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-10 space-y-6"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
          Inquiry Submitted
        </p>
        <h3 className="text-2xl font-bold tracking-tight text-zinc-950">
          Your message has been received.
        </h3>
        <p className="text-[15px] leading-relaxed text-zinc-700">
          Thank you for contacting ReviewCraft. Your feedback helps us improve our tools and
          resources.
        </p>
      </div>

      {referenceId && (
        <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700">
          <span>Reference ID:</span>
          <code className="font-mono font-semibold text-zinc-950">{referenceId}</code>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
        >
          Return to homepage
        </Link>
        <Link
          href="/platforms"
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-violet-300 hover:bg-violet-50/40"
        >
          Explore design tools
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100/70"
        >
          Send another message
        </button>
      </div>
    </div>
  );
};

interface ContactFailureBannerProps {
  message: string;
  onRetry: () => void;
}

export const ContactFailureBanner: React.FC<ContactFailureBannerProps> = ({
  message,
  onRetry,
}) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5 space-y-2.5"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
        <div className="space-y-1 flex-1">
          <h3 className="text-sm font-semibold text-red-950">
            We couldn&apos;t send your message.
          </h3>
          <p className="text-xs leading-relaxed text-red-800">
            {message || "Please try again. Your entered information has been preserved."}
          </p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 transition-colors hover:bg-red-100/60"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
      </div>
    </div>
  );
};
