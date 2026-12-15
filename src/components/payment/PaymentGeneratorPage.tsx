"use client";

import { useState, useEffect } from "react";
import { TransactionData, PaymentPlatform } from "@/types/payment";
import { PaymentForm } from "./PaymentForm";
import { PaymentPreview } from "./PaymentPreview";
import { Shield, ShieldAlert, Download, Copy, Loader2, Sparkles, Zap, Lock, ChevronRight } from "lucide-react";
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
import { trackPaymentGenerate, trackExportDownload } from "@/utils/analytics";
import type { SeoPlatformContent } from "@/content/types";
import { PlatformSeoSection, buildPlatformJsonLd } from "@/components/seo/PlatformSeoSection";
import Link from "next/link";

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
  seoContent?: SeoPlatformContent;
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

const AU_PAYMENT_RAILS: PaymentPlatform[] = ["payid", "afterpay", "zip", "osko", "bpay", "beem"];
const AU_BANK_SCAM_RAILS: PaymentPlatform[] = ["payid", "osko", "bpay"];
const CN_PAYMENT_RAILS: PaymentPlatform[] = ["alipay", "wechatpay", "unionpay"];

function getInitialTransactionDefaults(platform: PaymentPlatform): TransactionData {
  if (AU_PAYMENT_RAILS.includes(platform)) {
    return {
      id: "1",
      platform,
      amount: "250.00",
      currency: "AUD",
      senderName: "Liam Carter",
      receiverName: platform === "bpay" ? "Sydney Water" : "Bondi Coffee Co",
      receiverId: platform === "payid" ? "payments@bondicoffee.com.au" : undefined,
      timestamp: "04 Dec 2026, 12:30 PM",
      transactionId: "NPP78451296",
      status: "success",
      note: "Invoice UI prototype",
    };
  }
  if (CN_PAYMENT_RAILS.includes(platform)) {
    return {
      id: "1",
      platform,
      amount: "128.00",
      currency: "CNY",
      senderName: "Alex Chen",
      receiverName: "Shanghai Boutique Café",
      timestamp: "04 Dec 2026, 12:30 PM",
      transactionId: "CN88421094",
      status: "success",
      note: "Traveller UX prototype",
    };
  }
  return {
    id: "1",
    platform,
    amount: "500.00",
    currency: "₹",
    senderName: "Abish Khadka",
    receiverName: "ReviewCraft Store",
    timestamp: "3 Jun 2026, 03:15 PM",
    transactionId: "TXN78451296",
    status: "success",
    note: "Payment for subscription",
  };
}

export function PaymentGeneratorPage({
  initialPlatform = "paytm",
  lockPlatform = false,
  heroTitle = "Payment Receipt Generator",
  heroDescription = "Create realistic payment receipts for PayID, Afterpay, Zip, Alipay, WeChat Pay, Stripe, and PayPal.",
  theme,
  seoContent,
  extraContent,
}: PaymentGeneratorPageProps) {
  const [paymentData, setPaymentData] = useState<TransactionData>(() =>
    getInitialTransactionDefaults(initialPlatform),
  );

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
    trackExportDownload(`payment_${paymentData.platform}`, exportFormat);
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
    trackPaymentGenerate(updates.platform || paymentData.platform);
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
    payid: "PayID",
    afterpay: "Afterpay",
    zip: "Zip",
    osko: "Osko",
    bpay: "BPAY",
    beem: "Beem",
    alipay: "Alipay",
    wechatpay: "WeChat Pay",
    unionpay: "UnionPay",
  };

  const platformName = platformDisplayNames[paymentData.platform] || paymentData.platform;
  const isAuBankScamAlert = AU_BANK_SCAM_RAILS.includes(paymentData.platform);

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

      <main className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-6">
        {seoContent && buildPlatformJsonLd(seoContent).map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {lockPlatform && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link href="/payment" className="hover:text-white transition-colors">
              Payment Safety &amp; Sandboxes
            </Link>
            <ChevronRight size={13} />
            <span className="text-slate-200 font-medium">{platformName}</span>
          </nav>
        )}
        {/* ──────────── Hero ──────────── */}
        <div className="mb-6 text-center scroll-mt-24">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm mb-3"
            style={{
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.25)",
              color: "#60a5fa",
            }}
          >
            <Sparkles size={13} />
            <span>{seoContent ? "Payment Verification & UI Sandbox" : "Free Payment Receipt Generator"}</span>
          </div>

          {/* Title */}
          <h1
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 leading-tight tracking-tight"
            style={{ color: "#F8FAFC" }}
          >
            {seoContent ? (
              heroTitle
            ) : (
              <>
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
              </>
            )}
          </h1>

          <p
            className="text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-4 leading-relaxed text-slate-300"
          >
            {heroDescription}
          </p>

          {/* Stat pills */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {[
              { icon: Zap, label: "Instant Generation", color: "#facc15" },
              { icon: Lock, label: "100% Private", color: "#34d399" },
              { icon: Shield, label: "Educational Use", color: "#60a5fa" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-xs sm:text-sm px-3 py-1 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid #1E293B",
                  color: "#CBD5E1",
                }}
              >
                <Icon size={13} style={{ color }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        {/* Extra Prominent PayID / AU Bank Scam-Prevention Banner */}
        {isAuBankScamAlert && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border-2 border-rose-500/60 bg-rose-950/75 px-4 sm:px-6 py-4 shadow-lg"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300">
                <ShieldAlert size={20} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-200">
                  SIMULATED MOCKUP ONLY — Australian PayID &amp; Bank Scam Warning
                </p>
                <p className="mt-1 text-xs sm:text-sm text-rose-100/90 leading-relaxed">
                  Fake {platformName} transfer screenshots are a known scam pattern on Australian marketplaces. Every preview and export embeds a mandatory{" "}
                  <strong>SIMULATED BANK MOCKUP</strong> banner. Never rely on a screenshot as proof of payment — always confirm cleared funds inside your own bank app.
                </p>
              </div>
            </div>
          </div>
        )}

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
            className="rounded-2xl overflow-hidden xl:sticky xl:top-20"
            style={{
              background: "#111827",
              border: "1px solid #1E293B",
              boxShadow: "0 0 0 1px rgba(37,99,235,0.08), 0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            {/* Card header */}
            <div
              className="px-5 py-4 space-y-3"
              style={{ borderBottom: "1px solid #1E293B" }}
            >
              <div className="flex items-center justify-between gap-3">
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
              </div>

              {/* Export Options & Button — unified balanced toolbar across all viewports */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2 rounded-xl bg-[#0B0F14]/80 border border-[#1E293B] p-2">
                <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                  <CustomDropdown
                    value={exportFormat}
                    onChange={(val) => setExportFormat(val as any)}
                    options={exportFormatOptions}
                    ariaLabel="Export Format"
                  />

                  <label className="flex-1 sm:flex-initial flex items-center justify-center sm:justify-start gap-1.5 cursor-pointer bg-[#111827] border border-[#1E293B] hover:border-blue-500/50 text-[#E2E8F0] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold select-none transition-all duration-200">
                    <input
                      type="checkbox"
                      checked={includeExif}
                      onChange={(e) => setIncludeExif(e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-[#1E293B] bg-transparent rounded focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="font-semibold whitespace-nowrap text-[#F8FAFC]">Add EXIF</span>
                  </label>
                </div>

                <div className="col-span-2 sm:col-span-1 flex items-center gap-2 sm:ml-auto">
                  <button
                    onClick={handleCopy}
                    disabled={isCopying}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-60 text-white cursor-pointer bg-[#334155] hover:bg-[#475569]"
                  >
                    {isCopying ? <Loader2 size={14} className="animate-spin" /> : <Copy size={14} />}
                    {isCopying ? "Copying..." : "Copy"}
                  </button>

                  <button
                    id="download-receipt-btn"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 disabled:opacity-60 text-white cursor-pointer whitespace-nowrap"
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

        {/* Adsterra 4:1 Native Banner + Responsive Mid Banner */}
        <AdUnit variant="native" surface="card" className="mt-10" />
        <AdUnit variant="banner-300x250" className="mt-6" />
        <AdUnit variant="banner-468x60" minViewportWidth={520} className="mt-4" />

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

        {seoContent && <PlatformSeoSection content={seoContent} surface="dark" />}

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
