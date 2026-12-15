"use client";

import React from "react";
import { Upload, ChevronDown, Smartphone, Tablet, Monitor, RotateCcw } from "lucide-react";
import { DEVICE_REGISTRY } from "@/config/devices";
import { STUDIO_LOCALES } from "@/lib/i18n/formatters";
import type { PresentationMode, StudioLocale } from "@/types/editor";

export const FieldLabel: React.FC<{ children: React.ReactNode; htmlFor?: string }> = ({
  children,
  htmlFor,
}) => (
  <label
    htmlFor={htmlFor}
    className="block text-[13px] font-medium text-[#111827] mb-1.5"
  >
    {children}
  </label>
);

export const FieldHint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-[11px] text-[#64748B] mt-1">{children}</p>
);

export const DeviceTabPanel: React.FC<{
  deviceId: string;
  presentationMode: PresentationMode;
  onDeviceChange: (id: string) => void;
  onPresentationModeChange: (mode: PresentationMode) => void;
}> = ({ deviceId, presentationMode, onDeviceChange, onPresentationModeChange }) => {
  return (
    <div className="space-y-5">
      <div>
        <FieldLabel>Device Frame Presentation</FieldLabel>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onPresentationModeChange("screen-only")}
            className={`h-11 rounded-lg border text-xs font-semibold transition-colors ${presentationMode === "screen-only"
                ? "bg-[#ECFDF5] text-[#059669] border-[#059669]"
                : "bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#111827]"
              }`}
          >
            Clean Screen
          </button>
          <button
            type="button"
            onClick={() => onPresentationModeChange("device-framed")}
            className={`h-11 rounded-lg border text-xs font-semibold transition-colors ${presentationMode === "device-framed"
                ? "bg-[#ECFDF5] text-[#059669] border-[#059669]"
                : "bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#111827]"
              }`}
          >
            Device Hardware Frame
          </button>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0] pt-4">
        <FieldLabel htmlFor="device-preset-select">Logical Viewport Preset</FieldLabel>
        <div className="space-y-1.5">
          {DEVICE_REGISTRY.map((d) => {
            const active = d.id === deviceId;
            const Icon =
              d.category === "mobile"
                ? Smartphone
                : d.category === "tablet"
                  ? Tablet
                  : Monitor;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => onDeviceChange(d.id)}
                className={`w-full px-3 py-2.5 rounded-lg border flex items-center justify-between text-left transition-colors min-h-[42px] ${active
                    ? "bg-[#ECFDF5] border-[#059669] text-[#059669]"
                    : "bg-white border-[#E2E8F0] text-[#111827] hover:bg-[#F8FAFC]"
                  }`}
              >
                <span className="flex items-center gap-2 text-xs font-semibold">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{d.displayName}</span>
                </span>
                <span className="text-[11px] opacity-75 tabular-nums">
                  {d.logicalWidth}×{d.logicalHeight}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const DesignTabPanel: React.FC<{
  theme: "light" | "dark";
  showStatusBar?: boolean;
  onThemeChange: (theme: "light" | "dark") => void;
  onStatusBarChange?: (show: boolean) => void;
  extraDesignControls?: React.ReactNode;
}> = ({
  theme,
  showStatusBar = true,
  onThemeChange,
  onStatusBarChange,
  extraDesignControls,
}) => (
    <div className="space-y-5">
      <div>
        <FieldLabel>Preview Surface Theme</FieldLabel>
        <div className="grid grid-cols-2 gap-2">
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onThemeChange(mode)}
              className={`h-11 rounded-lg border text-xs font-semibold capitalize transition-colors ${theme === mode
                  ? "bg-[#ECFDF5] text-[#059669] border-[#059669]"
                  : "bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#111827]"
                }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {onStatusBarChange && (
        <div className="border-t border-[#E2E8F0] pt-4">
          <label className="flex items-center justify-between cursor-pointer text-sm text-[#111827]">
            <span>Display OS status bar</span>
            <input
              type="checkbox"
              checked={showStatusBar}
              onChange={(e) => onStatusBarChange(e.target.checked)}
              className="w-4 h-4 rounded border-[#E2E8F0] text-[#059669] focus:ring-[#059669]"
            />
          </label>
        </div>
      )}

      {extraDesignControls && (
        <div className="border-t border-[#E2E8F0] pt-4 space-y-4">{extraDesignControls}</div>
      )}
    </div>
  );

export const MediaTabPanel: React.FC<{
  avatarUrl?: string;
  attachmentUrl?: string;
  onAvatarChange: (url: string) => void;
  onAttachmentChange?: (url: string) => void;
  onGenerateRandomAvatar?: () => void;
}> = ({
  avatarUrl = "",
  attachmentUrl = "",
  onAvatarChange,
  onAttachmentChange,
  onGenerateRandomAvatar,
}) => {
    const handleUpload = (
      e: React.ChangeEvent<HTMLInputElement>,
      cb: (url: string) => void
    ) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") cb(reader.result);
      };
      reader.readAsDataURL(file);
    };

    return (
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <FieldLabel htmlFor="studio-avatar-url">Profile / Contact Avatar</FieldLabel>
            {onGenerateRandomAvatar && (
              <button
                type="button"
                onClick={onGenerateRandomAvatar}
                className="text-xs font-medium text-[#059669] hover:underline"
              >
                Randomize
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <input
              id="studio-avatar-url"
              type="url"
              value={avatarUrl}
              onChange={(e) => onAvatarChange(e.target.value)}
              placeholder="Paste avatar image URL or upload"
              className="flex-1 h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
            />
            <label className="h-11 px-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-slate-100 flex items-center justify-center cursor-pointer text-[#111827]">
              <Upload className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleUpload(e, onAvatarChange)}
              />
            </label>
          </div>
          <FieldHint>Tip: Click directly on any avatar in the preview to open this tab.</FieldHint>
        </div>

        {onAttachmentChange && (
          <div className="border-t border-[#E2E8F0] pt-4">
            <FieldLabel htmlFor="studio-media-url">Attachment Image</FieldLabel>
            <div className="flex gap-2">
              <input
                id="studio-media-url"
                type="url"
                value={attachmentUrl}
                onChange={(e) => onAttachmentChange(e.target.value)}
                placeholder="Paste photo attachment URL…"
                className="flex-1 h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
              <label className="h-11 px-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-slate-100 flex items-center justify-center cursor-pointer text-[#111827]">
                <Upload className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleUpload(e, onAttachmentChange)}
                />
              </label>
            </div>
            {attachmentUrl && (
              <button
                type="button"
                onClick={() => onAttachmentChange("")}
                className="mt-2 text-xs text-rose-600 hover:underline"
              >
                Remove attachment
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

export const SettingsTabPanel: React.FC<{
  locale?: StudioLocale;
  onLocaleChange?: (locale: StudioLocale) => void;
  verifiedFlag?: boolean;
  onVerifiedFlagChange?: (val: boolean) => void;
  onReset: () => void;
}> = ({
  locale = "en-US",
  onLocaleChange,
  verifiedFlag,
  onVerifiedFlagChange,
  onReset,
}) => (
    <div className="space-y-5">
      {onLocaleChange && (
        <div>
          <FieldLabel htmlFor="studio-locale-select">Date & Number Locale</FieldLabel>
          <select
            id="studio-locale-select"
            value={locale}
            onChange={(e) => onLocaleChange(e.target.value as StudioLocale)}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          >
            {STUDIO_LOCALES.map((loc) => (
              <option key={loc.code} value={loc.code}>
                {loc.flag} - {loc.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <details className="border-t border-[#E2E8F0] pt-4 group" open>
        <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          <span>Advanced Prototype Flags</span>
          <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pt-3 space-y-3">
          {onVerifiedFlagChange && (
            <label className="flex items-center justify-between text-sm text-[#111827] cursor-pointer">
              <span>Show sample status / reply badge</span>
              <input
                type="checkbox"
                checked={Boolean(verifiedFlag)}
                onChange={(e) => onVerifiedFlagChange(e.target.checked)}
                className="w-4 h-4 rounded border-[#E2E8F0] text-[#059669]"
              />
            </label>
          )}
          <p className="text-xs text-[#64748B] leading-relaxed">
            All edits remain private in your local browser session. Always disclose fictional examples when publishing.
          </p>
        </div>
      </details>

      <div className="border-t border-[#E2E8F0] pt-4">
        <button
          type="button"
          onClick={onReset}
          className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-xs font-semibold text-[#111827] flex items-center justify-center gap-2 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restore Default Sample Data</span>
        </button>
      </div>
    </div>
  );
