"use client";

import React from "react";
import {
  Bug,
  Handshake,
  Headset,
  LayoutGrid,
  Lightbulb,
  Mail,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_CATEGORIES,
  type ContactCategoryId,
} from "@/lib/contact/schema";

interface ContactCategorySelectorProps {
  selectedCategory: ContactCategoryId;
  onSelectCategory: (id: ContactCategoryId) => void;
}

const CATEGORY_ICONS: Record<ContactCategoryId, React.ElementType> = {
  "technical-support": Headset,
  "bug-report": Bug,
  "feature-request": Lightbulb,
  "request-platform": LayoutGrid,
  "design-feedback": MessageSquare,
  partnership: Handshake,
  "privacy-legal": ShieldCheck,
  general: Mail,
};

export const ContactCategorySelector: React.FC<ContactCategorySelectorProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="space-y-3" role="radiogroup" aria-label="How can we help?">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-900">
          How Can We Help?
        </h2>
        <p className="text-sm text-zinc-600">
          Choose an inquiry topic to tailor the form fields on the right.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {CONTACT_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          const isSelected = category.id === selectedCategory;

          return (
            <button
              key={category.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectCategory(category.id)}
              className={`group flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-1 ${
                isSelected
                  ? "border-violet-600 bg-violet-50/60 shadow-xs"
                  : "border-zinc-200/90 bg-white hover:border-zinc-300 hover:bg-zinc-50/80"
              }`}
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                  isSelected
                    ? "border-violet-200 bg-violet-600 text-white"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700 group-hover:border-zinc-300"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      isSelected ? "text-violet-950" : "text-zinc-900"
                    }`}
                  >
                    {category.label}
                  </span>
                  {isSelected && (
                    <span className="inline-block h-2 w-2 rounded-full bg-violet-600" aria-hidden="true" />
                  )}
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 line-clamp-2">
                  {category.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
