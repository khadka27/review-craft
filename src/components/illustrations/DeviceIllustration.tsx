import React from "react";
import { Smartphone, Tablet, Monitor } from "lucide-react";

interface DeviceIllustrationProps {
  supportsMobile?: boolean;
  supportsTablet?: boolean;
  supportsDesktop?: boolean;
}

export const DeviceIllustration: React.FC<DeviceIllustrationProps> = ({
  supportsMobile = true,
  supportsTablet = true,
  supportsDesktop = true,
}) => {
  return (
    <div className="grid grid-cols-3 gap-3 items-end rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5">
      {supportsMobile && (
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-28 rounded-xl border-2 border-[#18181B] bg-white p-1.5 flex flex-col justify-between shadow-2xs">
            <div className="w-6 h-1 rounded-full bg-[#18181B] mx-auto" />
            <div className="space-y-1">
              <div className="h-2 rounded bg-[#F4F4F5]" />
              <div className="h-2 w-4/5 rounded bg-[#E4E4E7]" />
              <div className="h-2 w-3/5 rounded bg-[#F5F3FF]" />
            </div>
            <div className="w-6 h-0.5 rounded-full bg-[#D4D4D8] mx-auto" />
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525B]">
            <Smartphone className="w-3 h-3 text-[#7C3AED]" /> Mobile
          </span>
        </div>
      )}

      {supportsTablet && (
        <div className="flex flex-col items-center gap-2">
          <div className="w-24 h-28 rounded-xl border-2 border-[#3F3F46] bg-white p-2 flex flex-col justify-between shadow-2xs">
            <div className="flex gap-1 items-center">
              <div className="w-3 h-3 rounded-full bg-[#F5F3FF] border border-[#DDD6FE]" />
              <div className="h-1.5 w-10 rounded bg-[#E4E4E7]" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 rounded bg-[#F4F4F5]" />
              <div className="h-2 w-11/12 rounded bg-[#E4E4E7]" />
              <div className="h-2 w-4/5 rounded bg-[#F4F4F5]" />
            </div>
            <div className="h-1.5 w-8 rounded bg-[#E4E4E7]" />
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525B]">
            <Tablet className="w-3 h-3 text-[#7C3AED]" /> Tablet
          </span>
        </div>
      )}

      {supportsDesktop && (
        <div className="flex flex-col items-center gap-2">
          <div className="w-full max-w-[132px] h-24 rounded-lg border-2 border-[#3F3F46] bg-white overflow-hidden flex flex-col shadow-2xs">
            <div className="h-3 bg-[#F4F4F5] border-b border-[#E4E4E7] flex items-center gap-1 px-1.5">
              <span className="w-1 h-1 rounded-full bg-[#D4D4D8]" />
              <span className="w-1 h-1 rounded-full bg-[#D4D4D8]" />
              <span className="w-1 h-1 rounded-full bg-[#D4D4D8]" />
            </div>
            <div className="p-2 space-y-1.5 flex-1">
              <div className="h-2 w-1/2 rounded bg-[#F5F3FF]" />
              <div className="h-2 rounded bg-[#F4F4F5]" />
              <div className="h-2 w-5/6 rounded bg-[#E4E4E7]" />
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525B]">
            <Monitor className="w-3 h-3 text-[#7C3AED]" /> Desktop
          </span>
        </div>
      )}
    </div>
  );
};
