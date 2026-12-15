import React from "react";
import { Check, Minus } from "lucide-react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";
import { DeviceIllustration } from "@/components/illustrations/DeviceIllustration";

interface DeviceAndCapabilitiesProps {
  content: NormalizedPlatformContent;
}

export const DeviceAndCapabilities: React.FC<DeviceAndCapabilitiesProps> = ({
  content,
}) => {
  const { capabilities } = content;

  const specRows: { label: string; value: string; supported?: boolean }[] = [
    { label: "Export Formats", value: capabilities.formats.join(" · ") },
    { label: "Output Resolutions", value: capabilities.resolutions },
    {
      label: "Theme Modes",
      value: capabilities.supportsDark ? "Light & Dark modes" : "Light surface mode",
    },
    {
      label: "Device Presets",
      value: [
        capabilities.supportsMobile ? "Mobile" : null,
        capabilities.supportsTablet ? "Tablet" : null,
        capabilities.supportsDesktop ? "Desktop" : null,
      ]
        .filter(Boolean)
        .join(" · "),
    },
    { label: "Transparent Export", value: "Available for PNG & WebP" },
    {
      label: "Local Browser Processing",
      value: "Runs 100% locally — no server storage",
      supported: true,
    },
  ];

  return (
    <SectionContainer surface="white" ariaLabelledBy="device-export-heading">
      {/* Row A: Alternating Customization Feature (Text Left / Visual Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 sm:pb-16 border-b border-[#E4E4E7]">
        <div className="lg:col-span-6 space-y-4">
          <SectionHeading
            eyebrow="Responsive Preview"
            heading={`Built for ${content.displayName} Across Device Sizes`}
            headingId="device-export-heading"
            description="Keep icons, fonts, and spacing locked to realistic viewport ratios whether you are previewing a compact 390px phone or a wide desktop frame."
          />
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            In the workspace above, the editor sidebar adapts cleanly while your mockup canvas scales proportionally. Toggle between framed hardware views on screen and clean, tight-cropped screenshot exports on download.
          </p>
        </div>

        <div className="lg:col-span-6">
          <DeviceIllustration
            supportsMobile={capabilities.supportsMobile}
            supportsTablet={capabilities.supportsTablet}
            supportsDesktop={capabilities.supportsDesktop}
          />
        </div>
      </div>

      {/* Row B: Alternating Export Compatibility Matrix (Visual Left / Specs Right) */}
      <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7C3AED] mb-2">
            Export Specifications
          </p>
          <h3 className="text-2xl font-bold text-[#18181B] tracking-tight mb-3">
            Clean Screenshot Output &amp; Formats
          </h3>
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            Export crisp raster or PDF assets directly at 1x through 4x DPR. Fonts and sample images wait for full decode before capture so avatars and ratings never clip.
          </p>
        </div>

        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
          <dl className="divide-y divide-[#E4E4E7]">
            {specRows.map((row) => (
              <div
                key={row.label}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
              >
                <dt className="text-xs sm:text-sm font-medium text-[#71717A]">{row.label}</dt>
                <dd className="text-xs sm:text-sm font-semibold text-[#18181B] inline-flex items-center gap-1.5">
                  {row.supported === true && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  {row.supported === false && <Minus className="w-3.5 h-3.5 text-[#71717A]" />}
                  <span>{row.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </SectionContainer>
  );
};
