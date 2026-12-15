"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CONTACT_FAQ_DATA } from "./contact-faq-data";

export const ContactFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="bg-white py-14 sm:py-20 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              COMMON QUESTIONS
            </p>
            <h2
              id="contact-faq-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
            >
              Frequently asked questions
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600">
              Quick answers about bug reporting, platform requests, privacy handling, and how
              feedback improves ReviewCraft.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {CONTACT_FAQ_DATA.map((item, idx) => {
                const isOpen = openIndex === idx;
                const triggerId = `contact-faq-trigger-${idx}`;
                const panelId = `contact-faq-panel-${idx}`;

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
