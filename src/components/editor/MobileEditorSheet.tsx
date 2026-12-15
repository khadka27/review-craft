"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface MobileEditorSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Responsive bottom-sheet inspector for narrow screens (320px–1023px)
 * with drag handle indicator, backdrop dismiss, and Escape key handling.
 */
export const MobileEditorSheet: React.FC<MobileEditorSheetProps> = ({
  open,
  title,
  onClose,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-h-[82vh] rounded-t-2xl bg-white shadow-2xl border-t border-slate-200 flex flex-col overflow-hidden">
        <div className="pt-2.5 pb-2 px-4 border-b border-slate-100 flex flex-col items-center">
          <div className="w-10 h-1 rounded-full bg-slate-300 mb-2" />
          <div className="w-full flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sheet"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-h-[38px] min-w-[38px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3">{children}</div>
      </div>
    </div>
  );
};
