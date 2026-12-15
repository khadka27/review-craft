"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HOME_FAQ_DATA } from "./home-faq-data";

export const HomeFaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2
              id="home-faq-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
            >
              Answers to common questions
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600">
              Details on browser-based prototyping, supported exports, mobile previews, privacy,
              and responsible mockup guidelines.
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800"
              >
                Still have a question? Contact Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white px-5 sm:px-7">
              {HOME_FAQ_DATA.map((item, idx) => {
                const isOpen = openIndex === idx;
                const triggerId = `home-faq-trigger-${idx}`;
                const panelId = `home-faq-panel-${idx}`;

                return (
                  <div key={item.question}>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4.5 text-left transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                    >
                      <span className="text-[15px] font-semibold text-zinc-900">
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
                        className="pb-4.5 pr-8 text-[14.5px] leading-relaxed text-zinc-600"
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
