"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Palette,
  Smartphone,
  Image as ImageIcon,
  Settings2,
  Undo2,
  Redo2,
  RotateCcw,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Monitor,
  Tablet,
  Sun,
  Moon,
  Frame,
  Square,
  Command,
  Check,
  AlertCircle,
} from "lucide-react";
import { DEVICE_REGISTRY, getDeviceConfig } from "@/config/devices";
import type { PresentationMode } from "@/types/editor";
import type { PlatformDesignTokens } from "@/types/platform";
import { PreviewCanvas } from "@/components/preview/PreviewCanvas";
import { EMERALD_THEME, EDITOR_TABS, type EditorTabId } from "./tokens";

export type BottomSheetSnap = "collapsed" | "half" | "full";

interface SharedEditorShellProps {
  platformId: string;
  platformName: string;
  appTitle?: string;
  templateLabel?: string;
  tokens: PlatformDesignTokens;
  deviceId: string;
  theme: "light" | "dark";
  presentationMode: PresentationMode;
  showStatusBar?: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
  savedLabel?: string;
  exportElementId?: string;
  viewportId?: string;
  fitContentFrame?: boolean;
  cardMaxWidth?: number;
  disclosureLabel?: string;
  activeTab?: EditorTabId;
  onActiveTabChange?: (tab: EditorTabId) => void;
  onOpenPlatformSwitcher: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onReset: () => void;
  onOpenExport: () => void;
  onDeviceChange: (deviceId: string) => void;
  onThemeChange: (theme: "light" | "dark") => void;
  onPresentationModeChange: (mode: PresentationMode) => void;
  renderTabPanel: (tab: EditorTabId) => React.ReactNode;
  children: React.ReactNode;
  readyAttr?: boolean;
}

const TAB_ICONS: Record<EditorTabId, React.ComponentType<{ className?: string }>> = {
  content: FileText,
  design: Palette,
  device: Smartphone,
  media: ImageIcon,
  settings: Settings2,
};

const SNAP_HEIGHTS: Record<BottomSheetSnap, string> = {
  collapsed: "15vh",
  half: "45vh",
  full: "85vh",
};

export const SharedEditorShell: React.FC<SharedEditorShellProps> = ({
  platformName,
  appTitle,
  templateLabel,
  tokens,
  deviceId,
  theme,
  presentationMode,
  showStatusBar = true,
  canUndo = false,
  canRedo = false,
  savedLabel = "Saved locally",
  exportElementId,
  viewportId,
  fitContentFrame = false,
  cardMaxWidth,
  disclosureLabel,
  activeTab: controlledTab,
  onActiveTabChange,
  onOpenPlatformSwitcher,
  onUndo,
  onRedo,
  onReset,
  onOpenExport,
  onDeviceChange,
  onThemeChange,
  onPresentationModeChange,
  renderTabPanel,
  children,
  readyAttr = true,
}) => {
  const [internalTab, setInternalTab] = useState<EditorTabId>("content");
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: EditorTabId) => {
    setInternalTab(tab);
    onActiveTabChange?.(tab);
  };

  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [panelWidth, setPanelWidth] = useState(360);
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [effectiveScale, setEffectiveScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sheetSnap, setSheetSnap] = useState<BottomSheetSnap>("collapsed");
  const [confirmReset, setConfirmReset] = useState(false);
  const [previewSelectedHint, setPreviewSelectedHint] = useState<string | null>(null);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartRef = useRef<{ y: number; startSnap: BottomSheetSnap } | null>(null);
  const panStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  const device = getDeviceConfig(deviceId);

  // Sync fullscreen state with browser Fullscreen API cleanly
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && workspaceRef.current) {
        await workspaceRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  // Resizable desktop contextual panel drag handler (bounded 300px–460px)
  const startPanelResize = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = panelWidth;
    const onMove = (ev: MouseEvent) => {
      const next = Math.max(300, Math.min(460, startWidth + (ev.clientX - startX)));
      setPanelWidth(next);
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  // Mobile 3-snap drag handling
  const onSheetPointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = { y: e.clientY, startSnap: sheetSnap };
  };
  const onSheetPointerUp = (e: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const deltaY = e.clientY - dragStartRef.current.y;
    const order: BottomSheetSnap[] = ["collapsed", "half", "full"];
    const curIdx = order.indexOf(dragStartRef.current.startSnap);
    if (deltaY < -36 && curIdx < 2) {
      setSheetSnap(order[curIdx + 1]);
    } else if (deltaY > 36 && curIdx > 0) {
      setSheetSnap(order[curIdx - 1]);
    }
    dragStartRef.current = null;
  };

  const stepZoom = (delta: number) => {
    const current = zoom === "fit" ? effectiveScale : zoom;
    const next = Math.max(0.4, Math.min(1.8, Number((current + delta).toFixed(2))));
    setZoom(next);
    if (next <= 1) setPanOffset({ x: 0, y: 0 });
  };

  // Direct preview interaction (§9): clicking preview elements focuses related editing tab
  const handlePreviewClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest("img")) {
      setActiveTab("media");
      if (sheetSnap === "collapsed") setSheetSnap("half");
      setPreviewSelectedHint("Media");
      setTimeout(() => setPreviewSelectedHint(null), 1600);
      return;
    }
    if (target.closest("p, h2, h3, article, blockquote")) {
      setActiveTab("content");
      if (sheetSnap === "collapsed") setSheetSnap("half");
      setPreviewSelectedHint("Content");
      setTimeout(() => setPreviewSelectedHint(null), 1600);
    }
  };

  const activeTabMeta = EDITOR_TABS.find((t) => t.id === activeTab) || EDITOR_TABS[0];

  const handleCategorySwitch = (category: "mobile" | "tablet" | "desktop") => {
    if (category === "mobile") onDeviceChange("iphone-13");
    else if (category === "tablet") onDeviceChange("tablet");
    else onDeviceChange("desktop");
  };

  return (
    <div
      ref={workspaceRef}
      data-studio-ready={readyAttr ? "true" : "false"}
      className="flex flex-col w-full bg-[#FFFFFF] text-[#111827] border-b border-[#E2E8F0]"
      style={{
        minHeight: isFullscreen ? "100vh" : "min(860px, calc(100vh - 64px))",
      }}
    >
      {/* 1. GLOBAL TOP TOOLBAR (60px) */}
      <header
        className="sticky top-0 z-30 shrink-0 w-full h-[60px] px-3 sm:px-4 bg-[#FFFFFF] border-b border-[#E2E8F0] flex items-center justify-between gap-2"
      >
        {/* Left: Mark + Optional App H1 + Searchable Platform Selector */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#059669] text-white font-bold text-xs flex items-center justify-center shrink-0">
            RC
          </div>
          {appTitle && (
            <span className="text-xs sm:text-sm font-bold text-[#111827] whitespace-nowrap">
              {appTitle}
            </span>
          )}
          <button
            type="button"
            onClick={onOpenPlatformSwitcher}
            aria-label="Switch platform"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#ECFDF5] hover:border-[#059669]/40 text-xs sm:text-sm font-semibold text-[#111827] transition-colors min-w-0"
          >
            <span className="truncate max-w-[125px] sm:max-w-[200px]">{platformName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            <span className="hidden lg:inline-flex items-center gap-0.5 text-[10px] text-[#64748B] bg-white border border-[#E2E8F0] rounded px-1.5 py-0.5">
              <Command className="w-2.5 h-2.5" />K
            </span>
          </button>
          {templateLabel && (
            <span className="hidden xl:inline-block text-xs text-[#64748B] truncate max-w-[160px]">
              {templateLabel}
            </span>
          )}
        </div>

        {/* Center: Undo / Redo + Saved Indicator */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-[#E2E8F0] bg-white overflow-hidden">
            <button
              type="button"
              onClick={onUndo}
              disabled={!onUndo || !canUndo}
              aria-label="Undo"
              title="Undo"
              className="h-9 w-9 flex items-center justify-center text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] disabled:opacity-35 transition-colors"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!onRedo || !canRedo}
              aria-label="Redo"
              title="Redo"
              className="h-9 w-9 flex items-center justify-center text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] disabled:opacity-35 border-l border-[#E2E8F0] transition-colors"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>
          <span className="hidden md:inline-flex items-center gap-1 text-xs text-[#64748B]">
            <Check className="w-3.5 h-3.5 text-[#059669]" />
            <span>{savedLabel}</span>
          </span>
        </div>

        {/* Right: Reset (with confirm) + Primary Export */}
        <div className="flex items-center gap-2 shrink-0">
          {confirmReset ? (
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 hidden sm:inline" />
              <span className="text-[11px] font-medium text-amber-900">Reset?</span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="px-2 py-1 rounded bg-amber-600 text-white text-[11px] font-semibold"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-1.5 py-1 rounded text-[11px] text-[#64748B] hover:text-[#111827]"
              >
                No
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              aria-label="Reset mockup"
              title="Reset fields to default sample"
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-medium text-[#64748B] hover:text-[#111827] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </header>

      {/* 2. DESKTOP / TABLET-LANDSCAPE WORKSPACE GRID */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        {/* Compact Vertical Navigation Rail (64px on tablet/desktop) */}
        <nav
          aria-label="Editor sections"
          className="hidden lg:flex flex-col items-center py-3 gap-1.5 w-[64px] shrink-0 bg-[#FFFFFF] border-r border-[#E2E8F0]"
        >
          {EDITOR_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id];
            const isActive = activeTab === tab.id && !panelCollapsed;
            return (
              <button
                key={tab.id}
                type="button"
                title={tab.label}
                aria-label={tab.label}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (panelCollapsed) setPanelCollapsed(false);
                }}
                className={`w-12 py-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive
                    ? "bg-[#ECFDF5] text-[#059669]"
                    : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium leading-none">{tab.label}</span>
              </button>
            );
          })}

          <div className="mt-auto pt-2 border-t border-[#E2E8F0] w-full flex justify-center">
            <button
              type="button"
              onClick={() => setPanelCollapsed((c) => !c)}
              aria-label={panelCollapsed ? "Expand editing panel" : "Collapse editing panel"}
              title={panelCollapsed ? "Expand editing panel" : "Collapse editing panel"}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
            >
              {panelCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Contextual Editing Panel (300–460px desktop, 300px tablet) */}
        {!panelCollapsed && (
          <aside
            aria-label={`${activeTabMeta.label} controls`}
            className="hidden lg:flex flex-col shrink-0 bg-[#FFFFFF] border-r border-[#E2E8F0] overflow-hidden"
            style={{ width: `${panelWidth}px` }}
          >
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[#111827]">{activeTabMeta.label}</h2>
                <p className="text-xs text-[#64748B] mt-0.5">{activeTabMeta.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setPanelCollapsed(true)}
                aria-label="Collapse panel"
                className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {renderTabPanel(activeTab)}
            </div>
          </aside>
        )}

        {/* Draggable Panel Splitter */}
        {!panelCollapsed && (
          <div
            onMouseDown={startPanelResize}
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize editing panel"
            className="hidden lg:block w-1.5 cursor-col-resize bg-transparent hover:bg-[#059669]/30 transition-colors shrink-0"
          />
        )}

        {/* Large Live Preview Workspace (remaining width - ~65-72% desktop) */}
        <main
          aria-label="Live preview workspace"
          className="flex-1 min-w-0 relative flex flex-col justify-between bg-[#F4F5F7] rc-emerald-dot-grid overflow-hidden pb-28 lg:pb-4"
        >
          {/* Floating Top Preview Bar */}
          <div className="relative z-20 pt-3 px-3 flex justify-center pointer-events-none">
            <div className="pointer-events-auto inline-flex flex-wrap items-center gap-1.5 px-2 py-1.5 rounded-xl bg-white/95 backdrop-blur border border-[#E2E8F0] shadow-sm">
              {/* Segmented Device Category */}
              <div className="flex items-center bg-[#F4F5F7] p-0.5 rounded-lg">
                {(
                  [
                    { id: "mobile", label: "Mobile", Icon: Smartphone },
                    { id: "tablet", label: "Tablet", Icon: Tablet },
                    { id: "desktop", label: "Desktop", Icon: Monitor },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = device.category === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleCategorySwitch(id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors min-h-[30px] ${
                        active
                          ? "bg-white text-[#111827] shadow-xs"
                          : "text-[#64748B] hover:text-[#111827]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="w-px h-4 bg-[#E2E8F0]" />

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
                aria-label={`Switch preview to ${theme === "light" ? "dark" : "light"} mode`}
                title="Toggle preview light/dark mode"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-[#F8FAFC] text-xs font-medium text-[#111827] min-h-[30px]"
              >
                {theme === "dark" ? (
                  <Moon className="w-3.5 h-3.5 text-[#059669]" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                )}
                <span className="hidden sm:inline capitalize">{theme}</span>
              </button>

              {/* Device Frame Toggle */}
              <button
                type="button"
                onClick={() =>
                  onPresentationModeChange(
                    presentationMode === "device-framed" ? "screen-only" : "device-framed"
                  )
                }
                aria-label="Toggle device frame"
                title="Toggle hardware bezel vs clean screen"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium min-h-[30px] ${
                  presentationMode === "device-framed"
                    ? "bg-[#ECFDF5] text-[#059669]"
                    : "hover:bg-[#F8FAFC] text-[#64748B]"
                }`}
              >
                {presentationMode === "device-framed" ? (
                  <Frame className="w-3.5 h-3.5" />
                ) : (
                  <Square className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">
                  {presentationMode === "device-framed" ? "Frame" : "Screen"}
                </span>
              </button>
            </div>
          </div>

          {/* Direct Preview Focus Pill */}
          {previewSelectedHint && (
            <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-[#111827] text-white text-[11px] font-medium shadow-md">
              Focused {previewSelectedHint} tab
            </div>
          )}

          {/* Centered Preview Surface with Pan Support & Direct Click */}
          <div
            className={`flex-1 min-h-0 flex items-center justify-center overflow-hidden p-2 sm:p-4 ${
              zoom !== "fit" && zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""
            }`}
            onMouseDown={(e) => {
              if (zoom !== "fit" && zoom > 1) {
                panStartRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  origX: panOffset.x,
                  origY: panOffset.y,
                };
              }
            }}
            onMouseMove={(e) => {
              if (panStartRef.current) {
                setPanOffset({
                  x: panStartRef.current.origX + (e.clientX - panStartRef.current.x),
                  y: panStartRef.current.origY + (e.clientY - panStartRef.current.y),
                });
              }
            }}
            onMouseUp={() => {
              panStartRef.current = null;
            }}
            onClick={handlePreviewClick}
          >
            <div
              className="w-full max-w-5xl transition-transform duration-150"
              style={{
                transform: `translate(${panOffset.x}px, ${panOffset.y}px)`,
              }}
            >
              <PreviewCanvas
                device={device}
                tokens={tokens}
                theme={theme}
                presentationMode={presentationMode}
                canvasBackground="transparent"
                zoom={zoom}
                exportId={exportElementId}
                viewportId={viewportId}
                autoHeight={fitContentFrame}
                maxLogicalWidth={cardMaxWidth}
                showStatusBar={showStatusBar}
                disclosureLabel={disclosureLabel}
                onScaleChange={setEffectiveScale}
              >
                {children}
              </PreviewCanvas>
            </div>
          </div>

          {/* Floating Bottom Zoom Toolbar */}
          <div className="relative z-20 pb-2 px-3 flex justify-center pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-white/95 backdrop-blur border border-[#E2E8F0] shadow-sm text-xs text-[#111827]">
              <button
                type="button"
                onClick={() => stepZoom(-0.15)}
                aria-label="Zoom out"
                title="Zoom out"
                className="p-1.5 rounded-md hover:bg-[#F8FAFC] text-[#64748B] hover:text-[#111827]"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-medium tabular-nums min-w-[46px] text-center">
                {Math.round((zoom === "fit" ? effectiveScale : zoom) * 100)}%
              </span>
              <button
                type="button"
                onClick={() => stepZoom(0.15)}
                aria-label="Zoom in"
                title="Zoom in"
                className="p-1.5 rounded-md hover:bg-[#F8FAFC] text-[#64748B] hover:text-[#111827]"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <div className="w-px h-4 bg-[#E2E8F0] mx-0.5" />
              <button
                type="button"
                onClick={() => {
                  setZoom("fit");
                  setPanOffset({ x: 0, y: 0 });
                }}
                className="px-2 py-1 rounded-md hover:bg-[#F8FAFC] font-medium text-[#64748B] hover:text-[#111827]"
              >
                Fit
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen preview" : "Fullscreen preview"}
                title={isFullscreen ? "Exit fullscreen" : "Fullscreen preview"}
                className="p-1.5 rounded-md hover:bg-[#F8FAFC] text-[#64748B] hover:text-[#111827]"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* 3. MOBILE & TABLET-PORTRAIT 3-SNAP BOTTOM SHEET (<1024px) */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 flex flex-col pointer-events-none">
        {/* Draggable Sheet Surface */}
        <section
          aria-label="Mobile property editor"
          className="pointer-events-auto bg-[#FFFFFF] border-t border-[#E2E8F0] rounded-t-2xl shadow-2xl flex flex-col overflow-hidden transition-[height] duration-200"
          style={{ height: SNAP_HEIGHTS[sheetSnap] }}
        >
          {/* Sheet Drag Handle + Accessible Snap Controls */}
          <div
            onPointerDown={onSheetPointerDown}
            onPointerUp={onSheetPointerUp}
            className="shrink-0 px-4 pt-2 pb-2 border-b border-[#E2E8F0] flex items-center justify-between touch-none cursor-ns-resize bg-[#FFFFFF]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold text-[#111827] truncate">
                {activeTabMeta.label}
              </span>
              <span className="text-[11px] text-[#64748B] truncate">
                ({sheetSnap === "collapsed" ? "Peek" : sheetSnap === "half" ? "Half" : "Full"})
              </span>
            </div>

            <div className="w-9 h-1 rounded-full bg-slate-300 mx-2 shrink-0" />

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Expand bottom sheet"
                onClick={() =>
                  setSheetSnap((s) => (s === "collapsed" ? "half" : "full"))
                }
                disabled={sheetSnap === "full"}
                className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-100 disabled:opacity-35 min-h-[32px] min-w-[32px] flex items-center justify-center"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Collapse bottom sheet"
                onClick={() =>
                  setSheetSnap((s) => (s === "full" ? "half" : "collapsed"))
                }
                disabled={sheetSnap === "collapsed"}
                className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-100 disabled:opacity-35 min-h-[32px] min-w-[32px] flex items-center justify-center"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Sheet Content */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {renderTabPanel(activeTab)}
          </div>
        </section>

        {/* Fixed 5-Tab Bottom Navigation Bar */}
        <nav
          aria-label="Mobile editor sections"
          className="pointer-events-auto bg-[#FFFFFF] border-t border-[#E2E8F0] grid grid-cols-5 px-1 py-1.5"
          style={{ paddingBottom: "max(6px, env(safe-area-inset-bottom))" }}
        >
          {EDITOR_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id];
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (sheetSnap === "collapsed") setSheetSnap("half");
                }}
                className={`flex flex-col items-center justify-center py-1.5 rounded-lg gap-0.5 min-h-[44px] ${
                  isActive ? "bg-[#ECFDF5] text-[#059669]" : "text-[#64748B]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium leading-none">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
