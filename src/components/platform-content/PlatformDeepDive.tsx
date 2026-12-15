import React from "react";
import { ShieldCheck } from "lucide-react";
import type { NormalizedPlatformContent } from "@/lib/platform-content-adapter";
import { SectionContainer, SectionHeading } from "./SectionPrimitives";

interface PlatformDeepDiveProps {
  content: NormalizedPlatformContent;
}

export const PlatformDeepDive: React.FC<PlatformDeepDiveProps> = ({ content }) => {
  if (!content.educationalSection) return null;
  const sec = content.educationalSection;

  return (
    <SectionContainer surface="muted" ariaLabelledBy="seo-education-heading">
      <div className="max-w-[780px] mx-auto space-y-6">
        <SectionHeading
          eyebrow="Deep-Dive & Best Practices"
          heading={sec.heading}
          headingId="seo-education-heading"
        />

        <div className="space-y-4">
          {sec.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-[16px] sm:text-[17px] text-[#3F3F46] leading-[1.75]"
            >
              {p}
            </p>
          ))}
        </div>

        {sec.table && (
          <div className="overflow-x-auto rounded-xl border border-[#E4E4E7] bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <caption className="sr-only">{sec.table.caption}</caption>
              <thead>
                <tr className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-[#18181B]">
                  {sec.table.headers.map((h) => (
                    <th key={h} className="py-3 px-4 font-semibold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7] text-[#52525B]">
                {sec.table.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-3 px-4 align-top leading-relaxed">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-5 sm:p-6 space-y-3">
          <h3 className="text-sm sm:text-base font-semibold text-[#18181B] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#7C3AED] shrink-0" />
            <span>{sec.guidanceTitle}</span>
          </h3>
          <ul className="space-y-2">
            {sec.guidancePoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-sm text-[#52525B] leading-relaxed">
                <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7C3AED] shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionContainer>
  );
};
