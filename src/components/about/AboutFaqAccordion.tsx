"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail } from "lucide-react";

interface AboutFaqItem {
  question: string;
  answer: React.ReactNode;
}

export const ABOUT_FAQ_DATA: Array<{ question: string; textAnswer: string }> = [
  {
    question: "What is ReviewCraft?",
    textAnswer:
      "ReviewCraft is an independent, browser-based visual prototyping platform for creating realistic UI mockups across review cards, messaging conversations, social posts, e-commerce listings, sample invoices, and payment flow simulations.",
  },
  {
    question: "Who is ReviewCraft built for?",
    textAnswer:
      "ReviewCraft is designed for UI/UX designers, frontend developers, product teams, educators, content creators, and QA engineers who need realistic fictional layouts for wireframes, documentation, accessibility audits, and presentations.",
  },
  {
    question: "Is ReviewCraft affiliated with the platforms shown?",
    textAnswer:
      "No. ReviewCraft is an independent design and educational tool. It is not affiliated with, endorsed by, sponsored by, or connected to Google, Meta, Apple, Amazon, PhonePe, or any third-party brand depicted for interface prototyping.",
  },
  {
    question: "How can ReviewCraft mockups be used responsibly?",
    textAnswer:
      "Use exports strictly for non-deceptive contexts such as UX wireframes, classroom case studies, portfolio showcases, automated layout testing, and tutorial illustrations. Never publish fabricated testimonials, fake reviews, or misleading transaction confirmations.",
  },
  {
    question: "Are accounts or subscriptions required to use the studio?",
    textAnswer:
      "No account or sign-up is required to open the editor, customize templates, preview responsive frames, or export mockup images in PNG, JPEG, or WebP formats.",
  },
  {
    question: "How is user privacy handled in the workspace?",
    textAnswer:
      "Mockup composition, layout rendering, and image export execute directly inside your browser, with optional local draft saving in browser storage. Only explicit requests sent to the AI copy generator leave your browser.",
  },
  {
    question: "What export formats and viewports are supported?",
    textAnswer:
      "You can inspect previews in both mobile (390px) and desktop frames and export clean, watermarked demonstration graphics as PNG, JPEG, or WebP files.",
  },
  {
    question: "Why do exports include demonstration labels?",
    textAnswer:
      "Clear demonstration indicators (such as simulated mockup labels on financial and review previews) help prevent fictional prototypes, UI test fixtures, and educational examples from being misinterpreted as real records.",
  },
  {
    question: "Does ReviewCraft publish design guides and documentation?",
    textAnswer:
      "Yes. Our Guides and Journal publish practical breakdowns of review card anatomy, typography scales, contrast accessibility, chat bubble ergonomics, and payment UX conventions.",
  },
  {
    question: "How can I contact the ReviewCraft team or report misuse?",
    textAnswer:
      "You can reach out for technical support, partnership inquiries, feedback, or misuse reports anytime through the Contact page.",
  },
];

const FAQ_ITEMS: AboutFaqItem[] = ABOUT_FAQ_DATA.map((item, idx) => {
  if (idx === 2) {
    return {
      question: item.question,
      answer: (
        <>
          No. ReviewCraft is an independent design and educational tool. It is not affiliated with,
          endorsed by, sponsored by, or connected to Google, Meta, Apple, Amazon, PhonePe, or any
          third-party brand depicted for interface prototyping. Read our{" "}
          <Link href="/disclaimer" className="font-medium text-violet-700 hover:underline">
            Independence Disclaimer
          </Link>{" "}
          for details.
        </>
      ),
    };
  }
  if (idx === 3) {
    return {
      question: item.question,
      answer: (
        <>
          Use exports strictly for non-deceptive contexts such as UX wireframes, classroom case
          studies, portfolio showcases, automated layout testing, and tutorial illustrations. Never
          publish fabricated testimonials, fake reviews, or misleading transaction confirmations. See
          our{" "}
          <Link href="/acceptable-use" className="font-medium text-violet-700 hover:underline">
            Acceptable Use Policy
          </Link>
          .
        </>
      ),
    };
  }
  if (idx === 5) {
    return {
      question: item.question,
      answer: (
        <>
          Mockup composition, layout rendering, and image export execute directly inside your
          browser, with optional local draft saving in browser storage. Only explicit requests sent
          to the AI copy generator leave your browser. Analytics and ads follow your{" "}
          <Link href="/privacy-policy" className="font-medium text-violet-700 hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/cookie-policy" className="font-medium text-violet-700 hover:underline">
            Cookie Policy
          </Link>{" "}
          preferences.
        </>
      ),
    };
  }
  if (idx === 9) {
    return {
      question: item.question,
      answer: (
        <>
          You can reach out for technical support, partnership inquiries, feedback, or misuse reports
          anytime through our{" "}
          <Link href="/contact" className="font-medium text-violet-700 hover:underline">
            Contact page
          </Link>
          .
        </>
      ),
    };
  }
  return {
    question: item.question,
    answer: item.textAnswer,
  };
});

export const AboutFaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="about-faq-heading"
      className="bg-white py-16 sm:py-24 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              FAQ &amp; SUPPORT
            </p>
            <h2
              id="about-faq-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
            >
              Frequently asked questions
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600">
              Answers about how ReviewCraft works, supported exports, independence from third-party
              platforms, and responsible mockup use.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-violet-300 hover:bg-violet-50/40"
              >
                <Mail className="h-4 w-4 text-violet-700" aria-hidden="true" />
                Contact support
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `about-faq-panel-${idx}`;
                const triggerId = `about-faq-trigger-${idx}`;
                return (
                  <div key={item.question}>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                    >
                      <span className="text-[15px] font-semibold text-zinc-900 sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-violet-700" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="pb-5 pr-8 text-[14.5px] leading-relaxed text-zinc-600"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
