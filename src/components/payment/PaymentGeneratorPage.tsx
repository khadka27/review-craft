"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TransactionData, PaymentPlatform } from "@/types/payment";
import { PaymentPreview } from "./PaymentPreview";
import { getDeviceConfig } from "@/config/devices";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { exportCanvasToFile, copyCanvasToClipboard } from "@/lib/screenshot-export/exportCanvas";
import { SharedEditorShell } from "@/components/studio-shell/SharedEditorShell";
import { PlatformCommandDialog } from "@/components/studio-shell/PlatformCommandDialog";
import { SimpleExportModal } from "@/components/studio-shell/SimpleExportModal";
import {
  DesignTabPanel,
  DeviceTabPanel,
  FieldLabel,
  SettingsTabPanel,
} from "@/components/studio-shell/PlatformPropertyTabs";
import type { EditorTabId } from "@/components/studio-shell/tokens";
import type { ExportOptionsConfig, PresentationMode } from "@/types/editor";
import { Shield, ShieldAlert, Sparkles, Zap, Lock, ChevronRight } from "lucide-react";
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

  const router = useRouter();
  const [deviceId, setDeviceId] = useState<string>("iphone-13");
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [presentationMode, setPresentationMode] = useState<PresentationMode>("device-framed");
  const [showStatusBar, setShowStatusBar] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<EditorTabId>("content");
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [past, setPast] = useState<TransactionData[]>([]);
  const [future, setFuture] = useState<TransactionData[]>([]);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    setHydrated(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleExportFile = async (config: ExportOptionsConfig & { fileName: string }) => {
    try {
      await exportCanvasToFile({
        elementId: "payment-receipt-capture",
        fileName: config.fileName,
        format: config.format,
        pixelRatio: config.pixelRatio,
        quality: config.quality,
        transparentBackground: config.transparentBackground,
        customWidth: config.customWidth,
        customHeight: config.customHeight,
        disclosureMode: config.disclosureMode,
        disclosureText: "FICTIONAL FINANCIAL SANDBOX •  DEMO ONLY",
        includeExif: config.includeExif,
        isMobile: true,
      });
      trackExportDownload(`payment_${paymentData.platform}`, config.format);
      success(`${config.format.toUpperCase()} exported cleanly!`);
    } catch {
      toastError("Failed to export payment sandbox image.");
    }
  };

  const handleCopy = async () => {
    const ok = await copyCanvasToClipboard("payment-receipt-capture", {
      isMobile: true,
      pixelRatio: 2,
    });
    if (ok) success("Copied PNG to clipboard!");
    else toastError("Clipboard access denied.");
  };

  const updatePaymentData = (updates: Partial<TransactionData>) => {
    setPast((p) => [...p.slice(-15), paymentData]);
    setFuture([]);
    setPaymentData((prev) => ({ ...prev, ...updates }));
    trackPaymentGenerate(updates.platform || paymentData.platform);
  };

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [paymentData, ...f]);
    setPast((p) => p.slice(0, -1));
    setPaymentData(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, paymentData]);
    setFuture((f) => f.slice(1));
    setPaymentData(next);
  };

  const handleReset = () => {
    updatePaymentData(getInitialTransactionDefaults(paymentData.platform));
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
              { icon: Shield, label: " Use", color: "#60a5fa" },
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

        {/* Unified Preview-First Emerald Workspace */}
        <div className="rounded-xl overflow-hidden border border-[#E2E8F0] shadow-xl bg-white mb-10">
          <SharedEditorShell
            platformId={`payment-${paymentData.platform}`}
            platformName={`${platformName} Sandbox`}
            templateLabel="Payment Sandbox"
            tokens={getPlatformTokens(`payment-${paymentData.platform}`)}
            deviceId={deviceId}
            theme={previewTheme}
            presentationMode={presentationMode}
            showStatusBar={showStatusBar}
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            exportElementId="payment-receipt-capture"
            disclosureLabel="FICTIONAL FINANCIAL SANDBOX •  DEMO ONLY"
            activeTab={activeTab}
            onActiveTabChange={setActiveTab}
            onOpenPlatformSwitcher={() => setCommandOpen(true)}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onReset={handleReset}
            onOpenExport={() => setExportOpen(true)}
            onDeviceChange={setDeviceId}
            onThemeChange={setPreviewTheme}
            onPresentationModeChange={setPresentationMode}
            readyAttr={hydrated}
            renderTabPanel={(tab) => {
              if (tab === "design") {
                return (
                  <DesignTabPanel
                    theme={previewTheme}
                    showStatusBar={showStatusBar}
                    onThemeChange={setPreviewTheme}
                    onStatusBarChange={setShowStatusBar}
                  />
                );
              }
              if (tab === "device") {
                return (
                  <DeviceTabPanel
                    deviceId={deviceId}
                    presentationMode={presentationMode}
                    onDeviceChange={setDeviceId}
                    onPresentationModeChange={setPresentationMode}
                  />
                );
              }
              if (tab === "settings") {
                return <SettingsTabPanel onReset={handleReset} />;
              }
              if (tab === "media") {
                return (
                  <p className="text-xs text-[#64748B]">
                    Payment sandboxes use platform-authentic system badges rather than photo uploads.
                  </p>
                );
              }
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <FieldLabel htmlFor="pay-amount">Amount</FieldLabel>
                      <input
                        id="pay-amount"
                        type="text"
                        value={paymentData.amount}
                        onChange={(e) => updatePaymentData({ amount: e.target.value })}
                        className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="pay-currency">Currency</FieldLabel>
                      <input
                        id="pay-currency"
                        type="text"
                        value={paymentData.currency}
                        onChange={(e) => updatePaymentData({ currency: e.target.value })}
                        className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                      />
                    </div>
                  </div>
                  <div>
                    <FieldLabel htmlFor="pay-receiver">Recipient / Merchant</FieldLabel>
                    <input
                      id="pay-receiver"
                      type="text"
                      value={paymentData.receiverName}
                      onChange={(e) => updatePaymentData({ receiverName: e.target.value })}
                      className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="pay-sender">Sender Name</FieldLabel>
                    <input
                      id="pay-sender"
                      type="text"
                      value={paymentData.senderName}
                      onChange={(e) => updatePaymentData({ senderName: e.target.value })}
                      className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <FieldLabel htmlFor="pay-txn">Reference ID</FieldLabel>
                      <input
                        id="pay-txn"
                        type="text"
                        value={paymentData.transactionId}
                        onChange={(e) => updatePaymentData({ transactionId: e.target.value })}
                        className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="pay-status">Status</FieldLabel>
                      <select
                        id="pay-status"
                        value={paymentData.status}
                        onChange={(e) =>
                          updatePaymentData({
                            status: e.target.value as TransactionData["status"],
                          })
                        }
                        className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                      >
                        <option value="success">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <FieldLabel htmlFor="pay-time">Timestamp</FieldLabel>
                    <input
                      id="pay-time"
                      type="text"
                      value={paymentData.timestamp}
                      onChange={(e) => updatePaymentData({ timestamp: e.target.value })}
                      className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                    />
                  </div>
                </div>
              );
            }}
          >
            <PaymentPreview paymentData={paymentData} bareSurface />
          </SharedEditorShell>
        </div>

        <PlatformCommandDialog
          open={commandOpen}
          currentPlatformId={`payment-${paymentData.platform}`}
          hasUnsavedChanges={past.length > 0}
          onClose={() => setCommandOpen(false)}
          onSelectPlatform={(entry) => {
            if (!lockPlatform && entry.kind === "payment") {
              updatePaymentData({ platform: entry.id.replace(/^payment-/, "") as PaymentPlatform });
            } else {
              router.push(entry.route);
            }
          }}
        />

        <SimpleExportModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          exportElementId="payment-receipt-capture"
          device={getDeviceConfig(deviceId)}
          defaultFileName={`reviewcraft-${paymentData.platform}-sandbox`}
          platformName={`${platformName} Sandbox`}
          isFinancialSandbox
          onExport={handleExportFile}
          onCopyPng={handleCopy}
        />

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
                  and professional design purposes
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
