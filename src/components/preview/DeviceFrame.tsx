"use client";

import React from "react";
import type { DeviceConfig } from "@/types/device";
import type { PresentationMode } from "@/types/editor";

interface DeviceFrameProps {
  device: DeviceConfig;
  presentationMode: PresentationMode;
  logicalWidth?: number;
  autoHeight?: boolean;
  children: React.ReactNode;
}

/**
 * External hardware frame wrapper kept strictly outside the platform content component.
 * Screen-only mode renders clean square/subtle-rounded logical pixels with zero artificial bezels.
 */
export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  device,
  presentationMode,
  logicalWidth,
  autoHeight = false,
  children,
}) => {
  const frameWidth = logicalWidth ?? device.logicalWidth;
  const frameHeight = autoHeight ? "auto" : `${device.logicalHeight}px`;

  if (presentationMode === "screen-only") {
    return (
      <div
        className="overflow-hidden"
        style={{
          width: `${frameWidth}px`,
          height: frameHeight,
          borderRadius: device.category === "desktop" ? "8px" : "20px",
          boxShadow: "0 8px 28px rgba(15, 23, 42, 0.10)",
          border: "1px solid rgba(15, 23, 42, 0.12)",
          backgroundColor: "#ffffff",
        }}
      >
        {children}
      </div>
    );
  }

  const { bezelColor, cornerRadius, bezelThickness } = device.presentationFrame;
  const isDesktop = device.category === "desktop";

  return (
    <div
      style={{
        padding: `${bezelThickness}px`,
        backgroundColor: bezelColor,
        borderRadius: `${cornerRadius}px`,
        boxShadow: "0 18px 42px rgba(15, 23, 42, 0.20)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
      }}
    >
      {isDesktop && (
        <div
          className="flex items-center gap-1.5 px-3 select-none"
          style={{
            height: "24px",
            backgroundColor: "#181a20",
            borderTopLeftRadius: `${Math.max(cornerRadius - bezelThickness, 6)}px`,
            borderTopRightRadius: `${Math.max(cornerRadius - bezelThickness, 6)}px`,
          }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[11px] font-medium text-slate-400">
            {device.displayName} ({frameWidth}×{autoHeight ? "auto" : device.logicalHeight})
          </span>
        </div>
      )}
      <div
        className="overflow-hidden"
        style={{
          width: `${frameWidth}px`,
          height: frameHeight,
          borderRadius: isDesktop
            ? `0 0 ${Math.max(cornerRadius - bezelThickness, 6)}px ${Math.max(cornerRadius - bezelThickness, 6)}px`
            : `${Math.max(cornerRadius - bezelThickness, 14)}px`,
          backgroundColor: "#ffffff",
        }}
      >
        {children}
      </div>
    </div>
  );
};
