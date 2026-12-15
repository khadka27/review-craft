"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight, Upload, RotateCcw } from "lucide-react";
import { STUDIO_LOCALES } from "@/lib/i18n/formatters";
import type { StudioLocale } from "@/types/editor";
import type { PlatformRegistryEntry } from "@/types/platform";

export interface StudioSampleFields {
  authorName: string;
  handleOrSubtext: string;
  headline: string;
  bodyText: string;
  replyText: string;
  rating: number;
  likesCount: number;
  amount: string;
  currency: string;
  avatarUrl: string;
  mediaUrl: string;
  verifiedSampleFlag: boolean;
  dateIso: string;
}

interface PropertiesPanelProps {
  platform: PlatformRegistryEntry;
  fields: StudioSampleFields;
  locale: StudioLocale;
  theme: "light" | "dark";
  showStatusBar: boolean;
  onFieldsChange: (patch: Partial<StudioSampleFields>) => void;
  onLocaleChange: (locale: StudioLocale) => void;
  onThemeChange: (theme: "light" | "dark") => void;
  onStatusBarChange: (show: boolean) => void;
  onReset: () => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  platform,
  fields,
  locale,
  theme,
  showStatusBar,
  onFieldsChange,
  onLocaleChange,
  onThemeChange,
  onStatusBarChange,
  onReset,
}) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    content: true,
    metrics: true,
    media: false,
    locale: true,
  });

  const toggleGroup = (key: string) =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "avatarUrl" | "mediaUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onFieldsChange({ [target]: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <aside className="h-full flex flex-col border-l border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Properties
          </h2>
          <p className="text-xs font-semibold text-slate-900 truncate max-w-[190px]">
            {platform.name}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {/* Content Group */}
        <AccordionGroup
          title="Sample Content"
          open={openGroups.content}
          onToggle={() => toggleGroup("content")}
        >
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {platform.kind === "payment" ? "Recipient / Merchant" : "Display Name"}
              </label>
              <input
                type="text"
                value={fields.authorName}
                onChange={(e) => onFieldsChange({ authorName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {platform.kind === "chat"
                  ? "Status Line"
                  : platform.kind === "payment"
                    ? "Sender / Account Handle"
                    : "Handle / Subtitle"}
              </label>
              <input
                type="text"
                value={fields.handleOrSubtext}
                onChange={(e) => onFieldsChange({ handleOrSubtext: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {platform.kind === "payment" ? (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Amount
                  </label>
                  <input
                    type="text"
                    value={fields.amount}
                    onChange={(e) => onFieldsChange({ amount: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Currency
                  </label>
                  <input
                    type="text"
                    value={fields.currency}
                    onChange={(e) => onFieldsChange({ currency: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    {platform.kind === "chat" ? "Incoming Sample Message" : "Headline / Title"}
                  </label>
                  <input
                    type="text"
                    value={fields.headline}
                    onChange={(e) => onFieldsChange({ headline: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    {platform.kind === "chat" ? "Outgoing Sample Message" : "Body Copy"}
                  </label>
                  <textarea
                    rows={3}
                    value={fields.bodyText}
                    onChange={(e) => onFieldsChange({ bodyText: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </>
            )}
          </div>
        </AccordionGroup>

        {/* Rating & Metrics */}
        {platform.kind === "review" && (
          <AccordionGroup
            title="Rating & Sample Metrics"
            open={openGroups.metrics}
            onToggle={() => toggleGroup("metrics")}
          >
            <div className="space-y-3">
              {platform.hasRatings !== false && (
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>Rating</span>
                    <span>{fields.rating} / 5</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={0.5}
                    value={fields.rating}
                    onChange={(e) => onFieldsChange({ rating: Number(e.target.value) })}
                    className="w-full accent-indigo-600"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Helpful / Likes
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={fields.likesCount}
                    onChange={(e) => onFieldsChange({ likesCount: Number(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={fields.dateIso}
                    onChange={(e) => onFieldsChange({ dateIso: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-900"
                  />
                </div>
              </div>
            </div>
          </AccordionGroup>
        )}

        {/* Avatar & Media */}
        <AccordionGroup
          title="Avatar & Media"
          open={openGroups.media}
          onToggle={() => toggleGroup("media")}
        >
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Avatar Image URL
              </label>
              <div className="flex gap-1.5">
                <input
                  type="url"
                  value={fields.avatarUrl}
                  onChange={(e) => onFieldsChange({ avatarUrl: e.target.value })}
                  className="flex-1 rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-900"
                />
                <label className="inline-flex items-center justify-center px-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer text-slate-700">
                  <Upload className="w-3.5 h-3.5" />
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleImageUpload(e, "avatarUrl")}
                  />
                </label>
              </div>
            </div>

            {platform.hasMedia && (
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Attachment URL
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="url"
                    value={fields.mediaUrl}
                    onChange={(e) => onFieldsChange({ mediaUrl: e.target.value })}
                    placeholder="https://…"
                    className="flex-1 rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-900"
                  />
                  <label className="inline-flex items-center justify-center px-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer text-slate-700">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleImageUpload(e, "mediaUrl")}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </AccordionGroup>

        {/* Locale & Appearance */}
        <AccordionGroup
          title="Locale & Appearance"
          open={openGroups.locale}
          onToggle={() => toggleGroup("locale")}
        >
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                International Locale
              </label>
              <select
                value={locale}
                onChange={(e) => onLocaleChange(e.target.value as StudioLocale)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                {STUDIO_LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.flag} — {loc.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["light", "dark"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onThemeChange(mode)}
                    className={`py-1.5 rounded-lg text-xs font-semibold capitalize border min-h-[34px] ${
                      theme === mode
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
              <span>Show OS Status Bar</span>
              <input
                type="checkbox"
                checked={showStatusBar}
                onChange={(e) => onStatusBarChange(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600"
              />
            </label>
          </div>
        </AccordionGroup>
      </div>
    </aside>
  );
};

function AccordionGroup({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="py-2.5 px-4">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left py-1 text-xs font-semibold text-slate-800"
      >
        <span>{title}</span>
        {open ? (
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        )}
      </button>
      {open && <div className="pt-2.5 pb-1">{children}</div>}
    </div>
  );
}
