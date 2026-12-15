"use client";

import React from "react";
import type { DeviceConfig } from "@/types/device";
import type { CanvasBackground, PresentationMode } from "@/types/editor";
import type { PlatformDesignTokens } from "@/types/platform";
import { CanvasScaler } from "./CanvasScaler";
import { ViewportContainer } from "./ViewportContainer";

interface PreviewCanvasProps {
  device: DeviceConfig;
  tokens: PlatformDesignTokens;
  theme: "light" | "dark";
  presentationMode?: PresentationMode;
  canvasBackground?: CanvasBackground;
  zoom?: number | "fit";
  exportId?: string;
  viewportId?: string;
  autoHeight?: boolean;
  maxLogicalWidth?: number;
  showStatusBar?: boolean;
  showHomeIndicator?: boolean;
  disclosureLabel?: string;
  onScaleChange?: (scale: number) => void;
  children: React.ReactNode;
}

const BACKGROUND_CLASSES: Record<CanvasBackground, string> = {
  grid: "rc-canvas-grid-bg",
  slate: "rc-canvas-slate-bg",
  paper: "rc-canvas-paper-bg",
  transparent: "bg-transparent",
};

/**
 * Top-level preview surface uniting background canvas, responsive uniform CanvasScaler,
 * logical ViewportContainer, and scoped platform CSS custom properties.
 */
export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({
  device,
  tokens,
  theme,
  presentationMode = "screen-only",
  canvasBackground = "grid",
  zoom = "fit",
  exportId,
  viewportId,
  autoHeight = false,
  maxLogicalWidth,
  showStatusBar = true,
  showHomeIndicator = true,
  disclosureLabel,
  onScaleChange,
  children,
}) => {
  const effectiveLogicalWidth = maxLogicalWidth
    ? Math.min(device.logicalWidth, maxLogicalWidth)
    : device.logicalWidth;
  const bezelPad =
    presentationMode === "device-framed"
      ? device.presentationFrame.bezelThickness * 2
      : 0;
  const chromeHeight =
    presentationMode === "device-framed" && device.category === "desktop" ? 24 : 0;

  const canvasWidth = effectiveLogicalWidth + bezelPad;
  const canvasHeight = device.logicalHeight + bezelPad + chromeHeight;

  const palette = theme === "dark" && tokens.darkColors ? tokens.darkColors : tokens.colors;

  return (
    <div
      className={`w-full rounded-2xl border border-slate-200/80 ${BACKGROUND_CLASSES[canvasBackground]}`}
      style={{
        minHeight: autoHeight ? "240px" : device.category === "desktop" ? "420px" : "560px",
      }}
    >
      <CanvasScaler
        canvasWidth={canvasWidth}
        canvasHeight={canvasHeight}
        autoHeight={autoHeight}
        zoom={zoom}
        padding={20}
        onScaleChange={onScaleChange}
      >
        <ViewportContainer
          device={device}
          theme={theme}
          presentationMode={presentationMode}
          showStatusBar={showStatusBar}
          showHomeIndicator={showHomeIndicator}
          exportId={exportId}
          viewportId={viewportId}
          logicalWidthOverride={effectiveLogicalWidth}
          autoHeight={autoHeight}
        >
          <div
            className="rc-platform-scope w-full h-full flex flex-col justify-between overflow-y-auto"
            style={
              {
                "--rc-font-family": tokens.typography.fontFamily,
                "--rc-heading-size": `${tokens.typography.headingSize}px`,
                "--rc-body-size": `${tokens.typography.bodySize}px`,
                "--rc-caption-size": `${tokens.typography.captionSize}px`,
                "--rc-line-height": String(tokens.typography.lineHeight),
                "--rc-text": palette.text,
                "--rc-secondary-text": palette.secondaryText,
                "--rc-bg": palette.background,
                "--rc-surface": palette.surface,
                "--rc-border": palette.border,
                "--rc-primary": palette.primary,
                backgroundColor: palette.background,
                color: palette.text,
              } as React.CSSProperties
            }
          >
            <div className="flex-1 min-h-0 flex flex-col">{children}</div>
            {disclosureLabel && (
              <div
                data-disclosure-bar="true"
                className="shrink-0 w-full px-3 py-1.5 text-center border-t"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.secondarySurface ?? palette.surface,
                  color: palette.secondaryText,
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                }}
              >
                {disclosureLabel}
              </div>
            )}
          </div>
        </ViewportContainer>
      </CanvasScaler>
    </div>
  );
};
