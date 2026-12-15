export type DeviceOS = "ios" | "android" | "ipados" | "desktop";

export type DeviceCategory = "mobile" | "tablet" | "desktop";

export type DeviceNavigationStyle =
  | "dynamic-island"
  | "notch"
  | "punch-hole"
  | "status-bar"
  | "window-chrome";

export type DeviceOrientation = "portrait" | "landscape";

export type SafeAreaInsets = {
  top: number;
  bottom: number;
  left: number;
  right: number;
};

export interface DeviceConfig {
  id: string;
  displayName: string;
  shortName: string;
  os: DeviceOS;
  category: DeviceCategory;
  logicalWidth: number;
  logicalHeight: number;
  devicePixelRatio: number;
  dprConfigurable?: boolean;
  safeArea: SafeAreaInsets;
  defaultOrientation: DeviceOrientation;
  supportedThemes: Array<"light" | "dark">;
  navigationStyle: DeviceNavigationStyle;
  presentationFrame: {
    bezelColor: string;
    cornerRadius: number;
    bezelThickness: number;
    homeIndicator: boolean;
  };
  notes?: string;
}
