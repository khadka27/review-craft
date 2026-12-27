"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ReviewPreview } from "@/components/ReviewPreview";
import type { ReviewData } from "@/types/review";

interface MatrixScenario {
  id: string;
  label: string;
  badge: string;
  description: string;
  data: ReviewData;
}

const SAMPLE_DATE = new Date("2026-12-10T10:15:00Z");

const MATRIX_SCENARIOS: MatrixScenario[] = [
  {
    id: "long-product",
    label: "Long English Copy",
    badge: "Sample · Multi-line Wrapping",
    description:
      "Validates 4-line paragraph wrapping, rating row alignment, and card height balance inside constrained viewports.",
    data: {
      id: "matrix-long",
      platform: "amazon",
      name: "Alexandria Montgomery-Hayes",
      username: "alexandria.qa",
      avatar: "/images/default-avatar.svg",
      gender: "female",
      title: "Testing multi-line titles on narrow 320px viewports without clipping",
      content:
        "This fictional mechanical keyboard sample evaluates how extended product reviews wrap across narrow mobile viewports, tablet grids, and desktop containers without overflowing horizontal bounds.",
      rating: 4,
      date: SAMPLE_DATE,
      likes: 28,
      replies: 4,
      shares: 1,
      verified: true,
      deviceViewMode: "mobile",
    },
  },
  {
    id: "missing-avatar-de",
    label: "German Long Labels (DE)",
    badge: "Sample · Localization Stress",
    description:
      "Tests German compound nouns, accented umlauts, and initial-circle avatar fallback inside narrow cards.",
    data: {
      id: "matrix-de",
      platform: "google",
      name: "Maximilian Donaudampfschiffahrt",
      username: "max.berlin",
      avatar: "",
      gender: "male",
      title: "",
      content:
        "Beispieltext für die Überprüfung von Benutzeroberflächen: Klare Kontraste, saubere Zeilenumbrüche und lesbare Bewertungsabstände auf schmalen Mobilgeräten.",
      rating: 5,
      date: SAMPLE_DATE,
      likes: 12,
      replies: 2,
      shares: 0,
      verified: false,
      deviceViewMode: "mobile",
    },
  },
  {
    id: "saas-testimonial-fr",
    label: "French SaaS Quote (FR)",
    badge: "Sample · Role Attribution",
    description:
      "Verifies two-line testimonial layout with accented French copy and multi-word job role attribution.",
    data: {
      id: "matrix-fr",
      platform: "testimonial",
      name: "Camille Beaulieu",
      username: "Directrice Design Produit, Atelier Nord",
      avatar: "/images/default-avatar.svg",
      gender: "female",
      title: "Validation rapide avant mise en production",
      content:
        "« Tester nos cartes d’évaluation avec des textes réalistes nous a permis d’éviter deux défauts d’alignement sur écran 320 px. »",
      rating: 5,
      date: SAMPLE_DATE,
      likes: 19,
      replies: 0,
      shares: 3,
      verified: true,
      deviceViewMode: "desktop",
    },
  },
];

const WIDTH_COLUMNS = [
  { key: "320px", widthClass: "w-[320px]", label: "320px (Small Phone Edge)" },
  { key: "390px", widthClass: "w-[390px]", label: "390px (Standard Mobile)" },
  { key: "768px", widthClass: "w-full max-w-[768px]", label: "768px (Tablet Container)" },
] as const;

export const DesignSystemTestMatrix: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(MATRIX_SCENARIOS[0].id);
  const activeScenario =
    MATRIX_SCENARIOS.find((s) => s.id === selectedId) ?? MATRIX_SCENARIOS[0];

  return (
    <section
      id="responsive-test-matrix"
      aria-labelledby="matrix-heading"
      className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-gray-100 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-700">
            CITABLE REFERENCE MATRIX
          </p>
          <h2 id="matrix-heading" className="text-2xl font-bold text-gray-950">
            Responsive Review-Card QA Matrix (320px / 390px / 768px)
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Inspect the same fictional review component rendered simultaneously at small phone,
            standard mobile, and tablet widths to catch text clipping, missing avatar fallbacks, and
            localized compound-word wrapping before shipping code.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Test matrix fixture">
          {MATRIX_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(sc.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:border-indigo-300"
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>{activeScenario.badge}:</strong> {activeScenario.description}
        </span>
        <Link
          href={`/review-card-generator?n=${encodeURIComponent(activeScenario.data.name)}&t=${encodeURIComponent(activeScenario.data.title)}&c=${encodeURIComponent(activeScenario.data.content)}&r=${activeScenario.data.rating}`}
          className="font-semibold text-indigo-700 hover:underline whitespace-nowrap"
        >
          Open sample in Review Card Editor →
        </Link>
      </div>

      {/* Rendered Viewport Stress Containers */}
      <div className="space-y-6">
        {WIDTH_COLUMNS.map((col) => (
          <div key={col.key} className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
              <span>{col.label}</span>
              <span className="font-mono text-[11px] text-gray-500">min-w-0 + break-words QA</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-dashed border-gray-300 bg-slate-50 p-3 sm:p-4">
              <div className={`${col.widthClass} mx-auto`}>
                <ReviewPreview reviewData={activeScenario.data} hideControls onRefresh={() => {}} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
