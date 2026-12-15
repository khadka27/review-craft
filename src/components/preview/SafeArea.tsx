"use client";

import React from "react";
import type { DeviceConfig } from "@/types/device";

interface SafeAreaProps {
  device: DeviceConfig;
  theme?: "light" | "dark";
  showStatusBar?: boolean;
  showHomeIndicator?: boolean;
  timeLabel?: string;
  children: React.ReactNode;
}

/**
 * Renders top OS status bar, hardware cutout (Dynamic Island / notch / punch-hole),
 * and bottom home indicator strictly using logical pixel sizes (never viewport breakpoints)
 * so canvas scaling preserves exact proportions across all editor widths.
 */
export const SafeArea: React.FC<SafeAreaProps> = ({
  device,
  theme = "light",
  showStatusBar = true,
  showHomeIndicator = true,
  timeLabel = "9:41",
  children,
}) => {
  const isDark = theme === "dark";
  const fgColor = isDark ? "#F8FAFC" : "#111827";
  const topInset = device.safeArea.top;
  const bottomInset = device.safeArea.bottom;
  const isDesktop = device.category === "desktop";

  return (
    <div
      className="relative flex flex-col w-full h-full overflow-hidden"
      style={{
        backgroundColor: isDark ? "#000000" : "#ffffff",
      }}
    >
      {/* Top Status Bar / Safe Area */}
      {!isDesktop && showStatusBar && topInset > 0 && (
        <div
          className="relative shrink-0 w-full flex items-center justify-between select-none pointer-events-none"
          style={{
            height: `${Math.max(topInset, 28)}px`,
            paddingLeft: "20px",
            paddingRight: "18px",
            color: fgColor,
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Helvetica Neue", Roboto, sans-serif',
          }}
        >
          {/* Left Time */}
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            {timeLabel}
          </span>

          {/* Center Cutout (hardware bezel overlay - hidden during clean screenshot export) */}
          {device.navigationStyle === "dynamic-island" && (
            <div
              aria-hidden="true"
              data-editor-only="true"
              style={{
                width: "92px",
                height: "24px",
                borderRadius: "9999px",
                backgroundColor: "#09090b",
                boxShadow: isDark ? "0 0 0 1px rgba(255,255,255,0.08)" : "none",
              }}
            />
          )}
          {device.navigationStyle === "notch" && (
            <div
              aria-hidden="true"
              data-editor-only="true"
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "126px",
                height: "22px",
                borderBottomLeftRadius: "14px",
                borderBottomRightRadius: "14px",
                backgroundColor: "#09090b",
              }}
            />
          )}
          {device.navigationStyle === "punch-hole" && (
            <div
              aria-hidden="true"
              data-editor-only="true"
              style={{
                position: "absolute",
                top: "10px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#09090b",
              }}
            />
          )}

          {/* Right Vector Status Indicators (no Lucide strokes) */}
          <div className="flex items-center gap-[6px]">
            <svg width="15" height="10" viewBox="0 0 15 10" fill="none" aria-hidden="true">
              <rect x="0.5" y="6.5" width="2.5" height="3.5" rx="0.6" fill={fgColor} />
              <rect x="4.2" y="4.5" width="2.5" height="5.5" rx="0.6" fill={fgColor} />
              <rect x="7.9" y="2.5" width="2.5" height="7.5" rx="0.6" fill={fgColor} />
              <rect x="11.6" y="0.5" width="2.5" height="9.5" rx="0.6" fill={fgColor} />
            </svg>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path
                d="M7 8.4a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Zm-3.25-2.1a4.7 4.7 0 0 1 6.5 0l-.98 1.02a3.3 3.3 0 0 0-4.54 0L3.75 6.3Zm-2.5-2.55a8.2 8.2 0 0 1 11.5 0l-.98 1.02a6.8 6.8 0 0 0-9.54 0L1.25 3.75Z"
                transform="translate(0,-1)"
                fill={fgColor}
              />
            </svg>
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none" aria-hidden="true">
              <rect
                x="0.75"
                y="0.75"
                width="18"
                height="9.5"
                rx="2.6"
                stroke={fgColor}
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <rect x="2.3" y="2.3" width="13.8" height="6.4" rx="1.4" fill={fgColor} />
              <path
                d="M19.8 3.6v3.8a1.4 1.4 0 0 0 0-3.8Z"
                fill={fgColor}
                fillOpacity="0.55"
              />
            </svg>
          </div>
        </div>
      )}

      {/* Main Content Slot */}
      <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
        {children}
      </div>

      {/* Bottom Safe Area / Home Indicator */}
      {!isDesktop && showHomeIndicator && bottomInset > 0 && (
        <div
          className="relative shrink-0 w-full flex items-end justify-center select-none pointer-events-none"
          style={{
            height: `${Math.min(bottomInset, 20)}px`,
            paddingBottom: "6px",
          }}
        >
          <div
            style={{
              width: "118px",
              height: "4px",
              borderRadius: "9999px",
              backgroundColor: isDark ? "rgba(255,255,255,0.45)" : "rgba(15,23,42,0.32)",
            }}
          />
        </div>
      )}
    </div>
  );
};
