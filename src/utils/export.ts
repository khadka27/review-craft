import {
  exportCanvasToFile,
  copyCanvasToClipboard,
} from "@/lib/screenshot-export/exportCanvas";
import type { DisclosureMode } from "@/types/editor";

/**
 * Legacy-compatible export entrypoint delegating to the upgraded logical-canvas export engine
 * (supports 1x–4x DPR, document.fonts.ready, img.decode(), PNG/JPEG/WebP/PDF, and EXIF tags).
 */
export const downloadComponentAsImage = async (
  elementId: string,
  fileName: string = "screenshot",
  options: {
    format?: "png" | "jpeg" | "jpg" | "webp" | "pdf";
    quality?: number;
    skipMobileResize?: boolean;
    includeExif?: boolean;
    isMobile?: boolean;
    pixelRatio?: 1 | 2 | 3 | 4;
    transparentBackground?: boolean;
    customWidth?: number;
    customHeight?: number;
    disclosureMode?: DisclosureMode;
    disclosureText?: string;
  } = {}
) => {
  await exportCanvasToFile({
    elementId,
    fileName,
    format: options.format ?? "png",
    quality: options.quality ?? 0.95,
    includeExif: options.includeExif ?? false,
    isMobile: options.isMobile ?? false,
    pixelRatio: options.pixelRatio ?? 2,
    transparentBackground: options.transparentBackground ?? false,
    customWidth: options.customWidth,
    customHeight: options.customHeight,
    disclosureMode: options.disclosureMode ?? "clean",
    disclosureText: options.disclosureText,
  });
};

export const copyComponentToClipboard = async (
  elementId: string,
  options: {
    includeExif?: boolean;
    isMobile?: boolean;
    skipMobileResize?: boolean;
    pixelRatio?: 1 | 2 | 3 | 4;
  } = {}
): Promise<boolean> => {
  return copyCanvasToClipboard(elementId, {
    includeExif: options.includeExif ?? false,
    isMobile: options.isMobile ?? false,
    pixelRatio: options.pixelRatio ?? 2,
  });
};
