"use client";

import React, { useState } from "react";
import { Download, Loader2, X, ShieldAlert } from "lucide-react";
import type { ExportOptionsConfig, ExportFormat, DisclosureMode } from "@/types/editor";
import type { DeviceConfig } from "@/types/device";

interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
  device: DeviceConfig;
  platformName: string;
  isFinancialSandbox?: boolean;
  onExport: (config: ExportOptionsConfig) => Promise<void>;
}

export const ExportDialog: React.FC<ExportDialogProps> = ({
  open,
  onClose,
  device,
  platformName,
  isFinancialSandbox = false,
  onExport,
}) => {
  const [format, setFormat] = useState<ExportFormat>("png");
  const [pixelRatio, setPixelRatio] = useState<1 | 2 | 3 | 4>(2);
  const [quality, setQuality] = useState<number>(0.95);
  const [transparentBackground, setTransparentBackground] = useState<boolean>(false);
  const [useCustomDimensions, setUseCustomDimensions] = useState<boolean>(false);
  const [customWidth, setCustomWidth] = useState<number>(device.logicalWidth * 2);
  const [customHeight, setCustomHeight] = useState<number>(device.logicalHeight * 2);
  const [disclosureMode, setDisclosureMode] = useState<DisclosureMode>(
    isFinancialSandbox ? "footer" : "clean"
  );
  const [includeExif, setIncludeExif] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  if (!open) return null;

  const expectedWidth = useCustomDimensions
    ? customWidth
    : device.logicalWidth * pixelRatio;
  const expectedHeight = useCustomDimensions
    ? customHeight
    : device.logicalHeight * pixelRatio;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsExporting(true);
    try {
      await onExport({
        format,
        pixelRatio,
        quality,
        transparentBackground: format !== "jpeg" && transparentBackground,
        customWidth: useCustomDimensions ? customWidth : undefined,
        customHeight: useCustomDimensions ? customHeight : undefined,
        disclosureMode: isFinancialSandbox && disclosureMode === "clean" ? "footer" : disclosureMode,
        includeExif,
      });
      onClose();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-dialog-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <h2 id="export-dialog-title" className="text-base font-semibold text-slate-900">
              Export {platformName}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Logical viewport {device.logicalWidth}×{device.logicalHeight} ({device.displayName})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Format Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Format
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(["png", "jpeg", "webp", "pdf"] as ExportFormat[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFormat(f)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold uppercase border transition-colors min-h-[38px] ${
                    format === f
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Pixel Ratio */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Scale / DPR ({expectedWidth} × {expectedHeight}px)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {([1, 2, 3, 4] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  disabled={useCustomDimensions}
                  onClick={() => setPixelRatio(ratio)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors min-h-[38px] ${
                    !useCustomDimensions && pixelRatio === ratio
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 disabled:opacity-50"
                  }`}
                >
                  {ratio}x
                </button>
              ))}
            </div>
          </div>

          {/* Disclosure Mode */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Prototype Disclosure
            </label>
            {isFinancialSandbox ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs text-amber-900">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Financial sandbox exports always retain a visible educational sample footer so mockups cannot be confused with real payment records.
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "clean", label: "Clean Canvas" },
                    { id: "footer", label: "Footer Label" },
                    { id: "badge", label: "Corner Badge" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDisclosureMode(opt.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors min-h-[38px] ${
                      disclosureMode === opt.id
                        ? "bg-indigo-50 text-indigo-700 border-indigo-300"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Advanced toggles */}
          <div className="space-y-2.5 pt-1">
            {(format === "png" || format === "webp") && (
              <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                <span>Transparent background</span>
                <input
                  type="checkbox"
                  checked={transparentBackground}
                  onChange={(e) => setTransparentBackground(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </label>
            )}

            <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
              <span>Custom pixel dimensions</span>
              <input
                type="checkbox"
                checked={useCustomDimensions}
                onChange={(e) => setUseCustomDimensions(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>

            {useCustomDimensions && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-[11px] text-slate-500">Width (px)</span>
                  <input
                    type="number"
                    min={100}
                    max={4096}
                    value={customWidth}
                    onChange={(e) => setCustomWidth(Number(e.target.value) || 400)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500">Height (px)</span>
                  <input
                    type="number"
                    min={100}
                    max={4096}
                    value={customHeight}
                    onChange={(e) => setCustomHeight(Number(e.target.value) || 600)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
              </div>
            )}

            <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
              <span>Include simulated camera EXIF metadata</span>
              <input
                type="checkbox"
                checked={includeExif}
                onChange={(e) => setIncludeExif(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>

            {(format === "jpeg" || format === "webp") && (
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>Quality</span>
                  <span>{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={1}
                  step={0.05}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm disabled:opacity-60 min-h-[40px]"
            >
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {isExporting ? "Rendering…" : `Export ${format.toUpperCase()}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
