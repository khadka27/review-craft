import React from "react";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Sparkles, Wrench } from "lucide-react";

export const ContactHero: React.FC = () => {
  return (
    <header className="border-b border-zinc-200/80 bg-white pt-8 pb-10 sm:pt-12 sm:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-zinc-500">
          <Link href="/" className="transition-colors hover:text-zinc-900">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
          <span className="text-zinc-900" aria-current="page">
            Contact &amp; Support
          </span>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px] space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              CONTACT &amp; SUPPORT
            </p>
            <h1 className="text-[34px] font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-[54px]">
              Let&apos;s make something better.
            </h1>
            <p className="text-[15.5px] leading-[1.68] text-zinc-600 sm:text-[17px]">
              Have a question, an idea for a new platform, or feedback about ReviewCraft? Whether
              you&apos;re exploring our design tools, experiencing a technical issue, requesting a
              new feature or interested in collaborating, we&apos;d love to hear from you.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:justify-end lg:pb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700">
              <Wrench className="h-3.5 w-3.5 text-violet-700" aria-hidden="true" />
              Bug &amp; Layout Triage
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700">
              <Sparkles className="h-3.5 w-3.5 text-violet-700" aria-hidden="true" />
              Platform Requests
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700">
              <ShieldCheck className="h-3.5 w-3.5 text-violet-700" aria-hidden="true" />
              Policy &amp; Misuse Reports
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
