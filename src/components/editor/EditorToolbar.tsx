"use client";

import React from "react";
import {
  Undo2,
  Redo2,
  RotateCcw,
  Download,
  Sun,
  Moon,
  Smartphone,
  Monitor,
  Command,
  Maximize2,
  Copy,
} from "lucide-react";
import { DEVICE_REGISTRY } from "@/config/devices";
import type { CanvasBackground, PresentationMode } from "@/types/editor";

interface EditorToolbarProps {
  projectTitle: string;
  platformName: string;
  deviceId: string;
  theme: "light" | "dark";
  presentationMode: PresentationMode;
  canvasBackground: CanvasBackground;
  zoom: number | "fit";
  effectiveScale: number;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onDeviceChange: (deviceId: string) => void;
  onThemeToggle: () => void;
  onPresentationModeChange: (mode: PresentationMode) => void;
  onBackgroundChange: (bg: CanvasBackground) => void;
  onZoomChange: (zoom: number | "fit") => void;
  onOpenCommandMenu: () => void;
  onCopy: () => void;
  onReset: () => void;
  onOpenExport: () => void;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  projectTitle,
  platformName,
  deviceId,
  theme,
  presentationMode,
  canvasBackground,
  zoom,
  effectiveScale,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onDeviceChange,
  onThemeToggle,
  onPresentationModeChange,
  onBackgroundChange,
  onZoomChange,
  onOpenCommandMenu,
  onCopy,
  onReset,
  onOpenExport,
}) => {
  const displayZoom = `${Math.round((zoom === "fit" ? effectiveScale : zoom) * 100)}%`;

  return (
    <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
      {/* Left: Project & Platform Quick Picker */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="hidden sm:inline-block text-xs font-semibold text-slate-400">
          {projectTitle}
        </span>
        <span className="hidden sm:inline-block text-slate-300">/</span>
        <button
          type="button"
          onClick={onOpenCommandMenu}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 min-h-[36px]"
          title="Switch platform (⌘K)"
        >
          <span className="truncate max-w-[140px] sm:max-w-[200px]">{platformName}</span>
          <span className="hidden md:inline-flex items-center gap-0.5 text-[10px] text-slate-500 bg-white border border-slate-200 rounded px-1.5 py-0.5">
            <Command className="w-2.5 h-2.5" />K
          </span>
        </button>

        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo"
            title="Undo"
            className="p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 min-h-[34px] min-w-[34px] flex items-center justify-center"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo"
            title="Redo"
            className="p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 border-l border-slate-200 min-h-[34px] min-w-[34px] flex items-center justify-center"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center: Device Preset, Zoom & Presentation */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Logical Device Preset"
          value={deviceId}
          onChange={(e) => onDeviceChange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 min-h-[36px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {DEVICE_REGISTRY.map((dev) => (
            <option key={dev.id} value={dev.id}>
              {dev.displayName} ({dev.logicalWidth}×{dev.logicalHeight})
            </option>
          ))}
        </select>

        <select
          aria-label="Canvas Zoom"
          value={zoom === "fit" ? "fit" : String(zoom)}
          onChange={(e) =>
            onZoomChange(e.target.value === "fit" ? "fit" : Number(e.target.value))
          }
          className="hidden md:block rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 min-h-[36px]"
        >
          <option value="fit">Fit ({displayZoom})</option>
          <option value="0.5">50%</option>
          <option value="0.75">75%</option>
          <option value="1">100%</option>
        </select>

        <button
          type="button"
          onClick={() => onZoomChange("fit")}
          aria-label="Fit to screen"
          title="Fit to screen"
          className="hidden lg:inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 min-h-[36px] min-w-[36px]"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        {/* Presentation Mode */}
        <div className="hidden sm:flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
          <button
            type="button"
            onClick={() => onPresentationModeChange("screen-only")}
            className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 min-h-[30px] ${
              presentationMode === "screen-only"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Screen</span>
          </button>
          <button
            type="button"
            onClick={() => onPresentationModeChange("device-framed")}
            className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 min-h-[30px] ${
              presentationMode === "device-framed"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Frame</span>
          </button>
        </div>

        {/* Canvas BG */}
        <select
          aria-label="Canvas Background"
          value={canvasBackground}
          onChange={(e) => onBackgroundChange(e.target.value as CanvasBackground)}
          className="hidden xl:block rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 min-h-[36px]"
        >
          <option value="grid">Dot Grid</option>
          <option value="paper">Paper</option>
          <option value="slate">Dark Slate</option>
          <option value="transparent">Transparent</option>
        </select>
      </div>

      {/* Right: Theme, Reset, Copy, Export */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          title="Toggle platform Light/Dark theme"
          className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 min-h-[36px] min-w-[36px] flex items-center justify-center"
        >
          {theme === "dark" ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onReset}
          aria-label="Reset mockup fields"
          title="Reset"
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 min-h-[36px]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>

        <button
          type="button"
          onClick={onCopy}
          aria-label="Copy PNG"
          title="Copy PNG"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[36px]"
        >
          <Copy className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Copy</span>
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs min-h-[36px]"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
};
