"use client";

import React, { useEffect, useRef, useState } from "react";

interface CanvasScalerProps {
  canvasWidth: number;
  canvasHeight: number;
  autoHeight?: boolean;
  zoom?: number | "fit";
  padding?: number;
  className?: string;
  onScaleChange?: (scale: number) => void;
  children: React.ReactNode;
}

/**
 * Uniformly scales a fixed-dimension logical canvas to fit inside any editor viewport
 * using `Math.min(availableWidth / canvasWidth, availableHeight / canvasHeight, 1)`
 * without mutating inner platform font sizes, icon sizes, or layout proportions.
 */
export const CanvasScaler: React.FC<CanvasScalerProps> = ({
  canvasWidth,
  canvasHeight,
  autoHeight = false,
  zoom = "fit",
  padding = 24,
  className = "",
  onScaleChange,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number>(canvasHeight);
  const [containerSize, setContainerSize] = useState<{ width: number; height: number }>({
    width: canvasWidth + padding * 2,
    height: canvasHeight + padding * 2,
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoHeight) return;
    const inner = innerRef.current;
    if (!inner) return;
    const measure = () => {
      const h = inner.offsetHeight;
      if (h > 0) setMeasuredHeight(h);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [autoHeight, canvasWidth]);

  const effectiveHeight = autoHeight ? measuredHeight : canvasHeight;
  const availableWidth = Math.max(containerSize.width - padding * 2, 160);
  const availableHeight = Math.max(containerSize.height - padding * 2, 200);

  const fitScale = autoHeight
    ? Math.min(availableWidth / canvasWidth, 1)
    : Math.min(availableWidth / canvasWidth, availableHeight / effectiveHeight, 1);

  const scale = zoom === "fit" ? fitScale : Math.max(0.2, Math.min(2, zoom));

  useEffect(() => {
    onScaleChange?.(scale);
  }, [scale, onScaleChange]);

  const scaledWidth = Math.round(canvasWidth * scale);
  const scaledHeight = Math.round(effectiveHeight * scale);

  return (
    <div
      ref={containerRef}
      className={`w-full flex items-start justify-center overflow-hidden ${className}`}
      style={{
        padding: `${padding}px`,
      }}
    >
      <div
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
          position: "relative",
          flexShrink: 0,
        }}
      >
        <div
          ref={innerRef}
          style={{
            width: `${canvasWidth}px`,
            height: autoHeight ? "auto" : `${canvasHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
