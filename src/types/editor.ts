export type PresentationMode = "screen-only" | "device-framed";

export type CanvasBackground = "grid" | "slate" | "paper" | "transparent";

export type StudioLocale =
  | "en-US"
  | "en-GB"
  | "en-CA"
  | "en-AU"
  | "de-DE"
  | "fr-FR"
  | "es-ES";

export type DisclosureMode = "clean" | "footer" | "badge";

export type ExportFormat = "png" | "jpeg" | "webp" | "pdf";

export interface ExportOptionsConfig {
  format: ExportFormat;
  pixelRatio: 1 | 2 | 3 | 4;
  quality: number;
  transparentBackground: boolean;
  customWidth?: number;
  customHeight?: number;
  disclosureMode: DisclosureMode;
  includeExif: boolean;
}

export interface EditorStateSnapshot {
  platformId: string;
  deviceId: string;
  theme: "light" | "dark";
  presentationMode: PresentationMode;
  canvasBackground: CanvasBackground;
  locale: StudioLocale;
  zoom: number | "fit";
}
