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
  children,
}) => {
  return (
    <DeviceFrame device={device} presentationMode={presentationMode}>
      <div
        id={exportId ?? viewportId}
        data-logical-width={device.logicalWidth}
        data-logical-height={device.logicalHeight}
        data-device-id={device.id}
        style={{
          width: `${device.logicalWidth}px`,
          height: `${device.logicalHeight}px`,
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
