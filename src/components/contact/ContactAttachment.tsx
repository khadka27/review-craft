"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, ImagePlus, Trash2, ShieldAlert } from "lucide-react";
import {
  ALLOWED_SCREENSHOT_MIMES,
  MAX_SCREENSHOT_BYTES,
} from "@/lib/contact/schema";

interface ContactAttachmentProps {
  file: File | null;
  error?: string;
  disabled?: boolean;
  onChange: (file: File | null, validationError?: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const ContactAttachment: React.FC<ContactAttachmentProps> = ({
  file,
  error,
  disabled = false,
  onChange,
}) => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const validateAndSelect = (candidate: File | null | undefined) => {
    if (!candidate) return;
    if (
      !ALLOWED_SCREENSHOT_MIMES.includes(
        candidate.type as (typeof ALLOWED_SCREENSHOT_MIMES)[number]
      )
    ) {
      onChange(null, "Only PNG, JPEG, or WebP screenshots are accepted.");
      return;
    }
    if (candidate.size > MAX_SCREENSHOT_BYTES) {
      onChange(
        null,
        `Screenshot is ${formatBytes(candidate.size)}. Maximum allowed size is 3 MB.`
      );
      return;
    }
    onChange(candidate, undefined);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const dropped = e.dataTransfer.files?.[0];
    validateAndSelect(dropped);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium text-zinc-900 sm:text-sm"
        >
          Attach a screenshot <span className="font-normal text-zinc-500">(optional)</span>
        </label>
        <span className="text-xs text-zinc-500">PNG, JPEG, WebP up to 3 MB</span>
      </div>

      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative rounded-[10px] border border-dashed px-4 py-5 transition-colors ${
            error
              ? "border-red-400 bg-red-50/40"
              : isDragging
                ? "border-violet-600 bg-violet-50/60"
                : "border-zinc-300 bg-zinc-50/60 hover:border-zinc-400 hover:bg-zinc-50"
          } ${disabled ? "opacity-60 pointer-events-none" : ""}`}
        >
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            disabled={disabled}
            onChange={(e) => {
              validateAndSelect(e.target.files?.[0]);
              e.target.value = "";
            }}
            className="sr-only"
          />
          <label
            htmlFor={inputId}
            className="flex cursor-pointer flex-col items-center justify-center gap-1.5 text-center"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700">
              <ImagePlus className="h-4 w-4 text-violet-700" aria-hidden="true" />
            </div>
            <p className="text-sm font-medium text-zinc-800">
              Drop a screenshot here, or{" "}
              <span className="text-violet-700 underline decoration-violet-300 underline-offset-2">
                browse files
              </span>
            </p>
            <p className="text-xs text-zinc-500">
              Add an image that helps explain the layout, bug, or visual issue.
            </p>
          </label>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-[10px] border border-zinc-200 bg-zinc-50/70 p-3">
          <div className="flex min-w-0 items-center gap-3">
            {previewUrl && (
              <img
                src={previewUrl}
                alt="Attached screenshot preview"
                className="h-12 w-12 shrink-0 rounded-lg border border-zinc-200 object-cover bg-white"
              />
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-zinc-900">{file.name}</p>
              <p className="text-xs text-zinc-500">
                {formatBytes(file.size)} · Ready to attach
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onChange(null, undefined)}
            aria-label={`Remove attachment ${file.name}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <p className="flex items-center gap-1.5 text-xs text-zinc-500">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
        <span>Please remove personal or confidential details from screenshots before uploading.</span>
      </p>
    </div>
  );
};
