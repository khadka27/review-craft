"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2, X, Copy, ChevronDown, ShieldAlert, Check } from "lucide-react";
import type { DisclosureMode, ExportFormat, ExportOptionsConfig } from "@/types/editor";
import type { DeviceConfig } from "@/types/device";
import { renderLogicalCanvasDataUrl } from "@/lib/screenshot-export/exportCanvas";

interface SimpleExportModalProps {
  open: boolean;
  onClose: () => void;
  exportElementId: string;
  device: DeviceConfig;
  defaultFileName: string;
  platformName: string;
  isFinancialSandbox?: boolean;
  onExport: (config: ExportOptionsConfig & { fileName: string }) => Promise<void>;
  onCopyPng?: () => Promise<void>;
}

export const SimpleExportModal: React.FC<SimpleExportModalProps> = ({
  open,
  onClose,
  exportElementId,
  device,
  defaultFileName,
  platformName,
  isFinancialSandbox = false,
  onExport,
  onCopyPng,
}) => {
  const [format, setFormat] = useState<ExportFormat>("png");
  const [pixelRatio, setPixelRatio] = useState<1 | 2 | 3 | 4>(2);
  const [fileName, setFileName] = useState<string>(defaultFileName);
  const [quality, setQuality] = useState<number>(0.95);
  const [transparentBackground, setTransparentBackground] = useState<boolean>(false);
  const [useCustomDimensions, setUseCustomDimensions] = useState<boolean>(false);
  const [customWidth, setCustomWidth] = useState<number>(device.logicalWidth * 2);
  const [customHeight, setCustomHeight] = useState<number>(device.logicalHeight * 2);
  const [disclosureMode, setDisclosureMode] = useState<DisclosureMode>(
    isFinancialSandbox ? "footer" : "clean"
  );
  const [includeExif, setIncludeExif] = useState<boolean>(false);
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [previewThumb, setPreviewThumb] = useState<string | null>(null);
  const [measuredSize, setMeasuredSize] = useState<{ width: number; height: number } | null>(null);

  const syncSize =
    open && typeof document !== "undefined"
      ? (() => {
          const el = document.getElementById(exportElementId);
          if (!el) return null;
          const attrW = Number(el.getAttribute("data-logical-width"));
          const attrH = Number(el.getAttribute("data-logical-height"));
          const w = attrW > 0 ? attrW : Math.round(el.scrollWidth || el.offsetWidth || device.logicalWidth);
          const h = attrH > 0 ? attrH : Math.round(el.scrollHeight || el.offsetHeight || device.logicalHeight);
          return w > 0 && h > 0 ? { width: w, height: h } : null;
        })()
      : null;

  const baseWidth = measuredSize?.width ?? syncSize?.width ?? device.logicalWidth;
  const baseHeight = measuredSize?.height ?? syncSize?.height ?? device.logicalHeight;

  useEffect(() => {
    setFileName(defaultFileName);
    setCustomWidth(baseWidth * pixelRatio);
    setCustomHeight(baseHeight * pixelRatio);
  }, [defaultFileName, baseWidth, baseHeight, pixelRatio]);

  useEffect(() => {
    if (!open) {
      setPreviewThumb(null);
      setMeasuredSize(null);
      return;
    }
    let active = true;
    renderLogicalCanvasDataUrl({
      elementId: exportElementId,
      format: "png",
      pixelRatio: 1,
      disclosureMode: isFinancialSandbox ? "footer" : disclosureMode,
      disclosureText: isFinancialSandbox
        ? "FICTIONAL FINANCIAL SANDBOX • DEMO ONLY"
        : undefined,
    })
      .then((res) => {
        if (active) {
          setPreviewThumb(res.dataUrl);
          setMeasuredSize({ width: res.width, height: res.height });
        }
      })
      .catch(() => {
        if (active) setPreviewThumb(null);
      });
    return () => {
      active = false;
    };
  }, [open, exportElementId, isFinancialSandbox, disclosureMode]);

  if (!open) return null;

  const expectedWidth = useCustomDimensions
    ? customWidth
    : baseWidth * pixelRatio;
  const expectedHeight = useCustomDimensions
    ? customHeight
    : baseHeight * pixelRatio;

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsExporting(true);
    try {
      await onExport({
        fileName: fileName.trim() || defaultFileName,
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

  const handleCopy = async () => {
    if (!onCopyPng) return;
    await onCopyPng();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="simple-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden text-[#111827]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]">
          <div>
            <h2 id="simple-export-title" className="text-base font-semibold text-[#111827]">
              Export {platformName}
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Output size: {expectedWidth} × {expectedHeight}px ({format.toUpperCase()} @ {pixelRatio}x)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-2 rounded-lg text-[#64748B] hover:bg-slate-100 hover:text-[#111827] min-h-[38px] min-w-[38px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleDownload} className="p-5 space-y-4">
          {/* Compact Preview Thumbnail + File Name */}
          <div className="flex items-center gap-4 p-3 rounded-lg bg-[#F4F5F7] border border-[#E2E8F0]">
            <div className="w-16 h-20 rounded-md bg-white border border-[#E2E8F0] overflow-hidden flex items-center justify-center shrink-0">
              {previewThumb ? (
                <img src={previewThumb} alt="Export preview" className="w-full h-full object-contain" />
              ) : (
                <Loader2 className="w-4 h-4 animate-spin text-[#64748B]" />
              )}
            </div>
            <div className="flex-1 min-w-0 space-y-1.5">
              <label htmlFor="export-filename-input" className="block text-[13px] font-medium text-[#111827]">
                File name
              </label>
              <input
                id="export-filename-input"
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
            </div>
          </div>

          {/* Primary Controls: Format + Resolution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[#111827] mb-1.5">
                Format
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(["png", "webp", "jpeg", "pdf"] as ExportFormat[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormat(f)}
                    className={`h-10 rounded-lg text-xs font-semibold uppercase border transition-colors ${format === f
                        ? "bg-[#059669] text-white border-[#059669]"
                        : "bg-white text-[#111827] border-[#E2E8F0] hover:bg-[#F8FAFC]"
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#111827] mb-1.5">
                Resolution
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {([1, 2, 3, 4] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    disabled={useCustomDimensions}
                    onClick={() => setPixelRatio(r)}
                    className={`h-10 rounded-lg text-xs font-semibold border transition-colors ${!useCustomDimensions && pixelRatio === r
                        ? "bg-[#ECFDF5] text-[#059669] border-[#059669]"
                        : "bg-white text-[#111827] border-[#E2E8F0] hover:bg-[#F8FAFC] disabled:opacity-50"
                      }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isFinancialSandbox && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Financial sandbox exports keep a demonstration notice so outputs stay distinguishable from real bank records.
              </span>
            </div>
          )}

          {/* Progressive Disclosure: Advanced Export Options */}
          <div className="border-t border-[#E2E8F0] pt-3">
            <button
              type="button"
              onClick={() => setAdvancedOpen((v) => !v)}
              aria-expanded={advancedOpen}
              className="w-full flex items-center justify-between text-[13px] font-medium text-[#64748B] hover:text-[#111827] py-1"
            >
              <span>Advanced settings (dimensions, transparency, disclosure, EXIF)</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${advancedOpen ? "rotate-180" : ""}`}
              />
            </button>

            {advancedOpen && (
              <div className="mt-3 space-y-3 pt-2 text-xs">
                {!isFinancialSandbox && (
                  <div>
                    <span className="block font-medium text-[#111827] mb-1.5">Demonstration disclosure</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: "clean", label: "None" },
                          { id: "footer", label: "Footer note" },
                          { id: "badge", label: "Corner tag" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDisclosureMode(opt.id)}
                          className={`py-2 px-2 rounded-lg font-medium border ${disclosureMode === opt.id
                              ? "bg-[#ECFDF5] text-[#059669] border-[#059669]"
                              : "bg-white text-[#64748B] border-[#E2E8F0]"
                            }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(format === "png" || format === "webp") && (
                  <label className="flex items-center justify-between text-[#111827] cursor-pointer">
                    <span>Transparent background</span>
                    <input
                      type="checkbox"
                      checked={transparentBackground}
                      onChange={(e) => setTransparentBackground(e.target.checked)}
                      className="rounded border-[#E2E8F0] text-[#059669] focus:ring-[#059669]"
                    />
                  </label>
                )}

                <label className="flex items-center justify-between text-[#111827] cursor-pointer">
                  <span>Custom pixel dimensions</span>
                  <input
                    type="checkbox"
                    checked={useCustomDimensions}
                    onChange={(e) => setUseCustomDimensions(e.target.checked)}
                    className="rounded border-[#E2E8F0] text-[#059669] focus:ring-[#059669]"
                  />
                </label>

                {useCustomDimensions && (
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      aria-label="Custom width"
                      min={100}
                      max={4096}
                      value={customWidth}
                      onChange={(e) => setCustomWidth(Number(e.target.value) || 400)}
                      className="h-9 rounded-lg border border-[#E2E8F0] px-2.5 text-[#111827]"
                    />
                    <input
                      type="number"
                      aria-label="Custom height"
                      min={100}
                      max={4096}
                      value={customHeight}
                      onChange={(e) => setCustomHeight(Number(e.target.value) || 600)}
                      className="h-9 rounded-lg border border-[#E2E8F0] px-2.5 text-[#111827]"
                    />
                  </div>
                )}

                <label className="flex items-center justify-between text-[#111827] cursor-pointer">
                  <span>Attach simulated EXIF metadata</span>
                  <input
                    type="checkbox"
                    checked={includeExif}
                    onChange={(e) => setIncludeExif(e.target.checked)}
                    className="rounded border-[#E2E8F0] text-[#059669] focus:ring-[#059669]"
                  />
                </label>

                {(format === "jpeg" || format === "webp") && (
                  <div>
                    <div className="flex justify-between text-[#64748B] mb-1">
                      <span>Compression quality</span>
                      <span>{Math.round(quality * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={1}
                      step={0.05}
                      value={quality}
                      onChange={(e) => setQuality(Number(e.target.value))}
                      className="w-full accent-[#059669]"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            {onCopyPng ? (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-sm font-medium text-[#111827]"
              >
                {copied ? <Check className="w-4 h-4 text-[#059669]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "Copy PNG"}</span>
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              disabled={isExporting}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold shadow-sm disabled:opacity-60 min-w-[150px]"
            >
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              <span>{isExporting ? "Rendering…" : `Download ${format.toUpperCase()}`}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
