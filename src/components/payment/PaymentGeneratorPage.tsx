"use client";

import { useState, useEffect } from "react";
import { TransactionData, PaymentPlatform } from "@/types/payment";
import { PaymentForm } from "./PaymentForm";
import { PaymentPreview } from "./PaymentPreview";
import { Shield, Download, Copy, Loader2, Sparkles, Zap, Lock, ChevronRight } from "lucide-react";
import { downloadComponentAsImage, copyComponentToClipboard } from "@/utils/export";
import { CustomDropdown, DropdownOption } from "@/components/ui/CustomDropdown";

const exportFormatOptions: DropdownOption[] = [
  { value: "png", label: "PNG Image", badge: "HD" },
  { value: "webp", label: "WEBP Image", badge: "Web" },
  { value: "jpg", label: "JPG Image", badge: "Fast" },
  { value: "pdf", label: "PDF Document", badge: "Doc" },
];
import { useToast } from "@/components/ui/Toast";
import AdUnit from "@/components/AdUnit";

interface PaymentGeneratorPageProps {
  initialPlatform?: PaymentPlatform;
  lockPlatform?: boolean;
  heroTitle?: string;
  heroDescription?: string;
  theme?: {
    pageGradient: string;
    heroGradient: string;
    heroDescriptionColor: string;
  };
  extraContent?: React.ReactNode;
}

const getRealisticDefaultTimestamp = () => {
  const d = new Date();
  const day = d.getDate();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;
  const time = `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
  return `${day} ${month} ${year}, ${time}`;
};

export function PaymentGeneratorPage({
  initialPlatform = "paytm",
  lockPlatform = false,
  heroTitle = "Payment Receipt Generator",
  heroDescription = "Create realistic payment receipts for Paytm, Stripe, Google Pay, PhonePe, and PayPal.",
  theme,
  extraContent,
}: PaymentGeneratorPageProps) {
  const [paymentData, setPaymentData] = useState<TransactionData>({
    id: "1",
    platform: initialPlatform,
    amount: "500.00",
    currency: "₹",
    senderName: "Abish Khadka",
    receiverName: "ReviewCraft Store",
    timestamp: "3 Jun 2026, 03:15 PM",
    transactionId: "TXN78451296",
    status: "success",
    note: "Payment for subscription",
  });

  useEffect(() => {
    setPaymentData((prev) => ({
      ...prev,
      timestamp: getRealisticDefaultTimestamp(),
      transactionId: "TXN" + Math.random().toString(36).substring(2, 10).toUpperCase(),
    }));
  }, []);

  const { success, error: toastError } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg' | 'jpg' | 'webp' | 'pdf'>('png');
  const [includeExif, setIncludeExif] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    await downloadComponentAsImage(
      "payment-receipt-capture",
      `payment-${paymentData.platform}-${Date.now()}`,
      { format: exportFormat, includeExif, isMobile: true }
    );
    const finalFormat = exportFormat.toUpperCase();
    success(`${finalFormat} downloaded successfully!${includeExif ? " (with EXIF metadata)" : ""}`);
    setTimeout(() => setIsDownloading(false), 1500);
  };

  const handleCopy = async () => {
    if (isCopying) return;
    setIsCopying(true);
    try {
      await copyComponentToClipboard("payment-receipt-capture", { includeExif, isMobile: true });
      success(`Payment receipt copied to clipboard!${includeExif ? " (with EXIF metadata)" : ""}`);
    } catch (err) {
      console.error("Failed to copy receipt:", err);
      toastError("Failed to copy receipt to clipboard.");
    } finally {
      setIsCopying(false);
    }
  };

  const updatePaymentData = (updates: Partial<TransactionData>) => {
    setPaymentData((prev) => ({ ...prev, ...updates }));
  };

  const platformDisplayNames: Record<string, string> = {
    paytm: "Paytm",
    stripe: "Stripe",
    googlepay: "Google Pay",
    upi: "UPI",
    phonepay: "PhonePe",
    phonepe: "PhonePe",
    gpay: "GPay",
    bhim: "BHIM",
    googlewallet: "Google Wallet",
    applepay: "Apple Pay",
    venmo: "Venmo",
    fonepay: "Fonepay",
    cashapp: "Cash App",
  };

  const platformName = platformDisplayNames[paymentData.platform] || paymentData.platform;

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#0B0F14", fontFamily: "Inter, sans-serif" }}
    >
      {/* ── Subtle noise / grid overlay ── */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Ambient glow spots */}
      <div
        className="pointer-events-none fixed z-0"
        style={{
          top: "-120px",
          left: "-80px",
          width: "520px",
          height: "520px",
          background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        style={{
          bottom: "-80px",
          right: "-80px",
          width: "420px",
          height: "420px",
          background: "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* ──────────── Hero ──────────── */}
        <div className="mb-12 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm mb-6"
            style={{
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.25)",
              color: "#60a5fa",
            }}
          >
            <Sparkles size={13} />
            <span>Free Payment Receipt Generator</span>
          </div>

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 leading-tight tracking-tight"
            style={{ color: "#F8FAFC" }}
          >
            Generate{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #2563EB, #60a5fa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {platformName}
            </span>{" "}
            Receipts
          </h1>

          <p
            className="text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
            style={{ color: "#94A3B8" }}
          >
            {heroDescription}
          </p>

          {/* Stat pills */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: Zap, label: "Instant Generation", color: "#facc15" },
              { icon: Lock, label: "100% Private", color: "#34d399" },
              { icon: Shield, label: "Educational Use", color: "#60a5fa" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid #1E293B",
                  color: "#94A3B8",
                }}
              >
                <Icon size={14} style={{ color }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        {/* ──────────── 2-Column Layout ──────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">

          {/* ── LEFT: Form Card ── */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "#111827",
              border: "1px solid #1E293B",
              boxShadow: "0 0 0 1px rgba(37,99,235,0.08), 0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            {/* Card header */}
            <div
              className="px-6 pt-6 pb-5"
              style={{ borderBottom: "1px solid #1E293B" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(37,99,235,0.15)",
                    border: "1px solid rgba(37,99,235,0.3)",
                  }}
                >
                  <Sparkles size={16} style={{ color: "#60a5fa" }} />
                </div>
                <div>
                  <h2 className="text-base font-bold" style={{ color: "#F8FAFC" }}>
                    Transaction Details
                  </h2>
                  <p className="text-xs" style={{ color: "#94A3B8" }}>
                    Customize your receipt below
                  </p>
                </div>
              </div>
            </div>

            {/* Form body */}
            <div className="p-6">
              <PaymentForm
                paymentData={paymentData}
                onUpdate={updatePaymentData}
                showPlatformSelector={!lockPlatform}
              />
            </div>
          </div>

          {/* ── RIGHT: Preview Card ── */}
          <div
            className="rounded-2xl overflow-hidden xl:sticky xl:top-8"
            style={{
              background: "#111827",
              border: "1px solid #1E293B",
              boxShadow: "0 0 0 1px rgba(37,99,235,0.08), 0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            {/* Card header */}
            <div
              className="px-5 py-4"
              style={{ borderBottom: "1px solid #1E293B" }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(37,99,235,0.15)",
                      border: "1px solid rgba(37,99,235,0.3)",
                    }}
                  >
                    <Download size={16} style={{ color: "#60a5fa" }} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold" style={{ color: "#F8FAFC" }}>
                      Live Preview
                    </h2>
                    <p className="text-xs" style={{ color: "#94A3B8" }}>
                      Changes reflect instantly
                    </p>
                  </div>
                </div>

                {/* Export Options & Button */}
                <div className="flex flex-wrap items-center gap-2 max-w-full">
                  <CustomDropdown
                    value={exportFormat}
                    onChange={(val) => setExportFormat(val as any)}
                    options={exportFormatOptions}
                    ariaLabel="Export Format"
                  />

                  <label className="flex items-center gap-1.5 cursor-pointer bg-[#0B0F14] border border-[#1E293B] hover:border-blue-500/50 text-[#94A3B8] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold select-none transition-all duration-200"
                    style={{
                      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={includeExif}
                      onChange={(e) => setIncludeExif(e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-[#1E293B] bg-transparent rounded focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="font-semibold whitespace-nowrap text-[#F8FAFC]">Add EXIF</span>
                  </label>
                  
                  <button
                    onClick={handleCopy}
                    disabled={isCopying}
                    className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-60 text-white cursor-pointer bg-[#334155] hover:bg-[#475569]"
                    style={{
                      boxShadow: "0 2px 12px rgba(51,65,85,0.35)",
                    }}
                  >
                    {isCopying ? <Loader2 size={14} className="animate-spin" /> : <Copy size={14} />}
                    {isCopying ? "Copying..." : "Copy"}
                  </button>

                  <button
                    id="download-receipt-btn"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 disabled:opacity-60 text-white cursor-pointer whitespace-nowrap"
                    style={{
                      background: isDownloading ? "#1D4ED8" : "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
                      boxShadow: "0 2px 12px rgba(37,99,235,0.35)",
                    }}
                  >
                    <Download size={14} className={isDownloading ? "animate-bounce" : ""} />
                    {isDownloading ? "Generating..." : `Download ${exportFormat.toUpperCase()}`}
                  </button>
                </div>
              </div>
            </div>

            {/* Preview area */}
            <div className="p-1 sm:p-4 md:p-6">
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.07) 0%, rgba(11,15,20,0.6) 70%)",
                  border: "1px solid #1E293B",
                }}
              >
                <div className="flex justify-center p-1 sm:p-4 md:p-8 overflow-visible">
                  <PaymentPreview paymentData={paymentData} />
                </div>
              </div>

              <div
                className="mt-4 flex items-center justify-center gap-1.5 text-xs"
                style={{ color: "#94A3B8" }}
              >
                <ChevronRight size={11} />
                <span>High-quality {exportFormat.toUpperCase()} • Mobile size • No watermark</span>
              </div>
            </div>
          </div>
        </div>

        {/* Adsterra 4:1 Native Banner */}
        <AdUnit variant="native" surface="card" className="mt-10" />

        {/* ──────────── Disclaimer ──────────── */}
        <div
          className="mt-10 rounded-2xl p-5"
          style={{
            background: "rgba(234,179,8,0.05)",
            border: "1px solid rgba(234,179,8,0.15)",
          }}
        >
          <div className="flex gap-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(234,179,8,0.1)",
                border: "1px solid rgba(234,179,8,0.25)",
              }}
            >
              <Shield size={18} style={{ color: "#fbbf24" }} />
            </div>
            <div>
              <h3 className="font-bold text-sm mb-1" style={{ color: "#fcd34d" }}>
                ⚠️ Ethical Use Disclaimer
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(253,211,77,0.55)" }}>
                This tool is strictly for{" "}
                <strong style={{ color: "rgba(253,211,77,0.8)" }}>
                  educational and professional design purposes
                </strong>
                . Creating fake payment receipts to deceive others or for fraudulent activities is
                illegal and strictly prohibited. Always use these mockups responsibly.
              </p>
            </div>
          </div>
        </div>

        {/* ──────────── Extra Guide Content ──────────── */}
        {extraContent && (
          <div className="mt-16 border-t border-[#1E293B] pt-12">
            {extraContent}
          </div>
        )}
      </main>
    </div>
  );
}
