"use client";

import React from "react";
import type { DeviceConfig } from "@/types/device";
import type { PresentationMode } from "@/types/editor";
import { DeviceFrame } from "./DeviceFrame";
import { SafeArea } from "./SafeArea";

interface ViewportContainerProps {
  device: DeviceConfig;
  theme?: "light" | "dark";
  presentationMode?: PresentationMode;
  showStatusBar?: boolean;
  showHomeIndicator?: boolean;
  exportId?: string;
  viewportId?: string;
  logicalWidthOverride?: number;
  autoHeight?: boolean;
  children: React.ReactNode;
}

/**
 * Renders the logical device viewport at its fixed pixel dimensions inside an optional DeviceFrame.
 * `exportId` attaches directly to the logical screen content node so screenshots export cleanly
 * at native logical dimensions rather than editor-scaled CSS sizes.
 */
export const ViewportContainer: React.FC<ViewportContainerProps> = ({
  device,
  theme = "light",
  presentationMode = "screen-only",
  showStatusBar = true,
  showHomeIndicator = true,
  exportId,
  viewportId,
  logicalWidthOverride,
  autoHeight = false,
  children,
}) => {
  const effectiveWidth = logicalWidthOverride ?? device.logicalWidth;

  return (
    <DeviceFrame
      device={device}
      presentationMode={presentationMode}
      logicalWidth={effectiveWidth}
      autoHeight={autoHeight}
    >
      <div
        id={exportId ?? viewportId}
        data-logical-width={effectiveWidth}
        data-logical-height={autoHeight ? undefined : device.logicalHeight}
        data-device-id={device.id}
        style={{
          width: `${effectiveWidth}px`,
          height: autoHeight ? "auto" : `${device.logicalHeight}px`,
        }}
      >
        <SafeArea
          device={device}
          theme={theme}
          showStatusBar={showStatusBar}
          showHomeIndicator={showHomeIndicator}
        >
          {children}
        </SafeArea>
      </div>
    </DeviceFrame>
  );
};
