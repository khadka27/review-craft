import React from "react";
import { ShieldCheck, AlertTriangle } from "lucide-react";

interface PaymentSafetyIllustrationProps {
  platformName: string;
}

export const PaymentSafetyIllustration: React.FC<PaymentSafetyIllustrationProps> = ({
  platformName,
}) => {
  return (
    <figure className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
          {platformName} Verification Model
        </span>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800">
          Safety Education Diagram
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            <span>Authoritative Proof</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#52525B] leading-relaxed">
            <li>• Live balance update inside your own app</li>
            <li>• Unique bank UTR / NPP / FedNow reference</li>
            <li>• Verified settlement webhook or bank statement</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <AlertTriangle className="w-4 h-4" />
            <span>Never Sufficient Alone</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#52525B] leading-relaxed">
            <li>• Forwarded confirmation images or PDFs</li>
            <li>• Email alerts claiming held or pending fees</li>
            <li>• Static UI screenshots sent over chat</li>
          </ul>
        </div>
      </div>

      <figcaption className="mt-3 text-[11px] text-[#71717A]">
        Educational verification guide explaining why financial settlements must always be confirmed inside your official bank or wallet app.
      </figcaption>
    </figure>
  );
};
