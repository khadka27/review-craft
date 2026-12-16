import { toCanvas, toJpeg, toPng } from "html-to-image";
import { jsPDF } from "jspdf";
import {
  generateExifBytes,
  getRandomDevice,
  injectExifToJpeg,
  injectExifToPng,
  injectExifToWebP,
} from "@/utils/exifUtils";
import type { DisclosureMode, ExportFormat } from "@/types/editor";

export interface CanvasExportRequest {
  elementId: string;
  fileName?: string;
  format?: ExportFormat | "jpg";
  pixelRatio?: 1 | 2 | 3 | 4;
  quality?: number;
  transparentBackground?: boolean;
  customWidth?: number;
  customHeight?: number;
  disclosureMode?: DisclosureMode;
  disclosureText?: string;
  includeExif?: boolean;
  isMobile?: boolean;
}

export interface CanvasExportResult {
  dataUrl: string;
  width: number;
  height: number;
  pixelRatio: number;
  format: string;
}

const TRANSPARENT_PNG_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

async function convertImageElementToDataUrl(img: HTMLImageElement): Promise<string> {
  const src = img.currentSrc || img.src;
  if (!src || src.startsWith("data:") || src.startsWith("blob:")) {
    return src;
  }

  try {
    const response = await fetch(src, { mode: "cors", credentials: "omit" });
    if (response.ok) {
      const blob = await response.blob();
      return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string) || src);
        reader.onerror = () => resolve(src);
        reader.readAsDataURL(blob);
      });
    }
  } catch {
    // Fall back to canvas conversion if CORS blocks fetch
  }

  return await new Promise<string>((resolve) => {
    const proxy = new Image();
    proxy.crossOrigin = "anonymous";
    proxy.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = proxy.naturalWidth || 120;
        canvas.height = proxy.naturalHeight || 120;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(TRANSPARENT_PNG_PIXEL);
        ctx.drawImage(proxy, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(TRANSPARENT_PNG_PIXEL);
      }
    };
    proxy.onerror = () => resolve(TRANSPARENT_PNG_PIXEL);
    proxy.src = src;
  });
}

async function prepareLogicalClone(
  source: HTMLElement,
  options: {
    transparentBackground: boolean;
    disclosureMode: DisclosureMode;
    disclosureText: string;
  }
): Promise<{ host: HTMLDivElement; target: HTMLElement; width: number; height: number; cleanup: () => void }> {
  const attrWidth = Number(source.getAttribute("data-logical-width"));
  const attrHeight = Number(source.getAttribute("data-logical-height"));
  const rect = source.getBoundingClientRect();

  const logicalWidth = attrWidth > 0 ? attrWidth : Math.round(source.scrollWidth || source.offsetWidth || rect.width || 400);
  const logicalHeight = attrHeight > 0 ? attrHeight : Math.round(source.scrollHeight || source.offsetHeight || rect.height || 600);

  const host = document.createElement("div");
  host.setAttribute("data-export-offscreen-host", "true");
  host.style.position = "fixed";
  host.style.top = "-10000px";
  host.style.left = "-10000px";
  host.style.width = `${logicalWidth}px`;
  host.style.height = "auto";
  host.style.zIndex = "-1";
  host.style.pointerEvents = "none";
  host.style.margin = "0";
  host.style.padding = "0";
  host.style.background = options.transparentBackground ? "transparent" : "none";

  const clone = source.cloneNode(true) as HTMLElement;
  clone.style.width = `${logicalWidth}px`;
  clone.style.minWidth = `${logicalWidth}px`;
  clone.style.maxWidth = `${logicalWidth}px`;
  clone.style.height = attrHeight > 0 ? `${logicalHeight}px` : "auto";
  clone.style.transform = "none";
  clone.style.margin = "0";
  clone.style.animation = "none";
  clone.style.transition = "none";
  clone.style.outline = "none";
  clone.style.boxShadow = "none";

  if (options.transparentBackground) {
    clone.style.backgroundColor = "transparent";
  }

  // Disable animations and remove editor selection outlines on descendants
  clone.querySelectorAll<HTMLElement>("*").forEach((el) => {
    el.style.animation = "none";
    el.style.transition = "none";
    if (el.getAttribute("data-editor-only") === "true") {
      el.remove();
    }
  });

  if (options.disclosureMode === "badge") {
    const badge = document.createElement("div");
    badge.style.position = "absolute";
    badge.style.top = "10px";
    badge.style.right = "10px";
    badge.style.padding = "4px 8px";
    badge.style.borderRadius = "6px";
    badge.style.backgroundColor = "rgba(15, 23, 42, 0.84)";
    badge.style.color = "#f8fafc";
    badge.style.fontSize = "10px";
    badge.style.fontWeight = "700";
    badge.style.letterSpacing = "0.04em";
    badge.style.zIndex = "9999";
    badge.textContent = options.disclosureText;
    clone.style.position = "relative";
    clone.appendChild(badge);
  } else if (
    options.disclosureMode === "footer" &&
    !clone.querySelector('[data-disclosure-bar="true"]')
  ) {
    clone.style.height = "auto";
    if (attrHeight > 0) {
      clone.style.minHeight = `${logicalHeight}px`;
    }
    clone.style.display = "flex";
    clone.style.flexDirection = "column";

    const footer = document.createElement("div");
    footer.setAttribute("data-disclosure-bar", "true");
    footer.style.width = "100%";
    footer.style.flexShrink = "0";
    footer.style.padding = "7px 12px";
    footer.style.backgroundColor = "#f1f5f9";
    footer.style.color = "#475569";
    footer.style.borderTop = "1px solid #cbd5e1";
    footer.style.fontSize = "10px";
    footer.style.fontWeight = "600";
    footer.style.letterSpacing = "0.02em";
    footer.style.textAlign = "center";
    footer.textContent = options.disclosureText;
    clone.appendChild(footer);
  }

  host.appendChild(clone);
  document.body.appendChild(host);

  await document.fonts.ready;

  const images = Array.from(clone.querySelectorAll("img"));
  await Promise.all(
    images.map(async (img) => {
      const resolvedSrc = await convertImageElementToDataUrl(img);
      if (resolvedSrc && resolvedSrc !== img.src) {
        img.src = resolvedSrc;
      }
      await img.decode().catch(() => undefined);
    })
  );

  // Measure final clone height after disclosure footer / font stabilization
  const finalHeight = Math.max(logicalHeight, clone.scrollHeight || clone.offsetHeight || logicalHeight);

  return {
    host,
    target: clone,
    width: logicalWidth,
    height: finalHeight,
    cleanup: () => {
      if (host.parentNode) {
        host.parentNode.removeChild(host);
      }
    },
  };
}

function maybeResizeCanvas(
  sourceCanvas: HTMLCanvasElement,
  customWidth?: number,
  customHeight?: number
): HTMLCanvasElement {
  if (!customWidth && !customHeight) {
    return sourceCanvas;
  }
  const targetWidth = customWidth || Math.round((sourceCanvas.width / sourceCanvas.height) * (customHeight || sourceCanvas.height));
  const targetHeight = customHeight || Math.round((sourceCanvas.height / sourceCanvas.width) * targetWidth);

  const resized = document.createElement("canvas");
  resized.width = targetWidth;
  resized.height = targetHeight;
  const ctx = resized.getContext("2d");
  if (!ctx) return sourceCanvas;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(sourceCanvas, 0, 0, targetWidth, targetHeight);
  return resized;
}

export async function renderLogicalCanvasDataUrl(
  request: CanvasExportRequest
): Promise<CanvasExportResult> {
  const source = document.getElementById(request.elementId);
  if (!source) {
    throw new Error(`Export target #${request.elementId} was not found.`);
  }

  const pixelRatio = request.pixelRatio ?? 2;
  const quality = request.quality ?? 0.95;
  const format = request.format === "jpg" ? "jpeg" : (request.format ?? "png");
  const transparentBackground = Boolean(request.transparentBackground && format !== "jpeg");
  const disclosureMode = request.disclosureMode ?? "clean";
  const disclosureText =
    request.disclosureText || "SIMULATED PROTOTYPE •  MOCKUP";

  const { target, width, height, cleanup } = await prepareLogicalClone(source, {
    transparentBackground,
    disclosureMode,
    disclosureText,
  });

  try {
    const captureBackground = transparentBackground ? undefined : "#ffffff";

    // Render base canvas at requested DPR
    const baseCanvas = await toCanvas(target, {
      width,
      height,
      pixelRatio,
      backgroundColor: captureBackground,
      cacheBust: true,
      style: {
        transform: "none",
        margin: "0",
      },
    });

    const outputCanvas = maybeResizeCanvas(baseCanvas, request.customWidth, request.customHeight);
    let dataUrl = "";

    if (format === "png") {
      dataUrl =
        request.customWidth || request.customHeight
          ? outputCanvas.toDataURL("image/png")
          : await toPng(target, {
            width,
            height,
            pixelRatio,
            backgroundColor: captureBackground,
            cacheBust: true,
          });
    } else if (format === "jpeg") {
      dataUrl =
        request.customWidth || request.customHeight
          ? outputCanvas.toDataURL("image/jpeg", quality)
          : await toJpeg(target, {
            width,
            height,
            pixelRatio,
            quality,
            backgroundColor: "#ffffff",
            cacheBust: true,
          });
    } else if (format === "webp") {
      dataUrl = outputCanvas.toDataURL("image/webp", quality);
    } else {
      dataUrl = outputCanvas.toDataURL("image/png", 1.0);
    }

    if (request.includeExif && format !== "pdf") {
      const device = getRandomDevice(Boolean(request.isMobile));
      const exifBytes = generateExifBytes(device);
      if (format === "jpeg") dataUrl = injectExifToJpeg(dataUrl, exifBytes);
      else if (format === "png") dataUrl = injectExifToPng(dataUrl, exifBytes);
      else if (format === "webp") dataUrl = injectExifToWebP(dataUrl, exifBytes);
    }

    return {
      dataUrl,
      width: outputCanvas.width,
      height: outputCanvas.height,
      pixelRatio,
      format,
    };
  } finally {
    cleanup();
  }
}

export async function exportCanvasToFile(request: CanvasExportRequest): Promise<CanvasExportResult> {
  const result = await renderLogicalCanvasDataUrl(request);
  const safeFileName = (request.fileName || "reviewcraft-mockup").replace(/[^\w.-]+/g, "-");

  if (result.format === "pdf") {
    const orientation = result.width > result.height ? "l" : "p";
    const pdf = new jsPDF({
      orientation,
      unit: "px",
      format: [result.width, result.height],
    });
    pdf.addImage(result.dataUrl, "PNG", 0, 0, result.width, result.height);
    pdf.save(`${safeFileName}.pdf`);
    return result;
  }

  const link = document.createElement("a");
  link.download = `${safeFileName}.${result.format}`;
  link.href = result.dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return result;
}

export async function copyCanvasToClipboard(
  elementId: string,
  options: {
    includeExif?: boolean;
    isMobile?: boolean;
    pixelRatio?: 1 | 2 | 3 | 4;
    disclosureMode?: DisclosureMode;
    disclosureText?: string;
  } = {}
): Promise<boolean> {
  try {
    const result = await renderLogicalCanvasDataUrl({
      elementId,
      format: "png",
      pixelRatio: options.pixelRatio ?? 2,
      includeExif: options.includeExif,
      isMobile: options.isMobile,
      disclosureMode: options.disclosureMode ?? "clean",
      disclosureText: options.disclosureText,
    });

    const res = await fetch(result.dataUrl);
    const blob = await res.blob();
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
