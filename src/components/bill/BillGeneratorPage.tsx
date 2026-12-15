"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BillData, BillPlatform } from "@/types/bill";
import { BillForm } from "./BillForm";
import { BillPreview } from "./BillPreview";
import { getDeviceConfig } from "@/config/devices";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { exportCanvasToFile, copyCanvasToClipboard } from "@/lib/screenshot-export/exportCanvas";
import { SharedEditorShell } from "@/components/studio-shell/SharedEditorShell";
import { PlatformCommandDialog } from "@/components/studio-shell/PlatformCommandDialog";
import { SimpleExportModal } from "@/components/studio-shell/SimpleExportModal";
import {
  DesignTabPanel,
  DeviceTabPanel,
  SettingsTabPanel,
} from "@/components/studio-shell/PlatformPropertyTabs";
import type { EditorTabId } from "@/components/studio-shell/tokens";
import type { ExportOptionsConfig, PresentationMode } from "@/types/editor";
import { Shield, Sparkles, Zap, Lock, ChevronRight } from "lucide-react";
import type { SeoPlatformContent } from "@/content/types";
import { PlatformSeoSection, buildPlatformJsonLd } from "@/components/seo/PlatformSeoSection";
import Link from "next/link";
import { useToast } from "@/components/ui/Toast";
import AdUnit from "@/components/AdUnit";
import { trackBillGenerate, trackExportDownload } from "@/utils/analytics";

interface BillGeneratorPageProps {
  initialPlatform?: BillPlatform;
  lockPlatform?: boolean;
  heroTitle?: string;
  heroDescription?: string;
  seoContent?: SeoPlatformContent;
  extraContent?: React.ReactNode;
}

const DEFAULT_MOCK_DATA: Record<BillPlatform, BillData> = {
  amazon: {
    platform: "amazon",
    orderId: "408-9872134-8219382",
    orderDate: "Jun 18, 2026",
    invoiceDate: "Jun 19, 2026",
    invoiceNumber: "INV-28394819",
    paymentMethod: "Visa ending in 4821",
    sellerName: "Amazon.com Services LLC",
    sellerAddress: "410 Terry Ave N, Seattle, WA 98109, US",
    sellerTaxId: "TAX-92-09281",
    billingName: "Abish Khadka",
    billingAddress: "1044 Broad St, Suite 2A\nNewark, NJ 07102\nUnited States",
    shippingName: "Abish Khadka",
    shippingAddress: "1044 Broad St, Suite 2A\nNewark, NJ 07102\nUnited States",
    items: [
      {
        id: "amz-item-1",
        name: "Ring Video Doorbell (2024 release) - 1080p HD Video, Improved Motion Detection, Satin Nickel",
        price: "99.99",
        quantity: 1,
        sku: "B08N5N65X2",
        specifications: "Satin Nickel / Standard"
      }
    ],
    shippingCost: "0.00",
    taxRate: "8.875",
    discount: "15.00",
    currencySymbol: "$",
    currencyCode: "USD",
    logoName: "amazon",
    logoExtension: ".com"
  },
  walmart: {
    platform: "walmart",
    orderId: "392817293817",
    orderDate: "Jun 17, 2026",
    invoiceDate: "Jun 17, 2026",
    invoiceNumber: "WM-9812739",
    paymentMethod: "Mastercard ending in 0922",
    sellerName: "Walmart.com",
    sellerAddress: "702 SW 8th St, Bentonville, AR 72716, US",
    sellerTaxId: "TX-829102",
    billingName: "Abish Khadka",
    billingAddress: "522 W End Ave, Apt 3\nNew York, NY 10024\nUnited States",
    shippingName: "Abish Khadka",
    shippingAddress: "522 W End Ave, Apt 3\nNew York, NY 10024\nUnited States",
    items: [
      {
        id: "wm-item-1",
        name: "Roku Express 4K+ Streaming Media Player with Voice Remote",
        price: "39.99",
        quantity: 1,
        sku: "592817",
        specifications: "Black / 4K Ultra HD"
      }
    ],
    shippingCost: "5.99",
    taxRate: "8.25",
    discount: "5.00",
    currencySymbol: "$",
    currencyCode: "USD",
    logoName: "walmart",
    logoExtension: ""
  },
  supplement: {
    platform: "supplement",
    orderId: "NUTR-20839",
    orderDate: "Jun 15, 2026",
    invoiceDate: "Jun 15, 2026",
    invoiceNumber: "VV-92810",
    paymentMethod: "Apple Pay",
    sellerName: "VitaVibe LLC",
    sellerAddress: "VitaVibe Fulfillment Center\n1800 Health Parkway, Suite 100\nDenver, CO 80202\nUnited States",
    sellerTaxId: "TAX-72-831920",
    billingName: "Abish Khadka",
    billingAddress: "382 Ocean Ave, Apt 5A\nJersey City, NJ 07305\nUnited States",
    shippingName: "Abish Khadka",
    shippingAddress: "382 Ocean Ave, Apt 5A\nJersey City, NJ 07305\nUnited States",
    items: [
      {
        id: "supp-item-1",
        name: "Optimum Nutrition Gold Standard 100% Whey Protein Powder",
        price: "74.99",
        quantity: 1,
        sku: "ON-WHEY-CHOC",
        specifications: "Double Rich Chocolate / 5 lbs"
      }
    ],
    shippingCost: "0.00",
    taxRate: "6.625",
    discount: "10.00",
    currencySymbol: "$",
    currencyCode: "USD",
    logoName: "vitavibe",
    logoExtension: ".com"
  }
};

const US_NAMES = [
  "John Smith", "Emma Davis", "Michael Johnson", "Emily Watson", "Robert Miller",
  "Sophia Martinez", "David Wilson", "Olivia Taylor", "William Anderson", "Isabella Thomas",
  "James Taylor", "Ava Robinson", "Joseph Harris", "Mia Clark", "Charles Lewis",
  "Amelia Walker", "Daniel Young", "Charlotte Allen", "Matthew King", "Abigail Scott",
  "Anthony Green", "Harper Baker", "Mark Adams", "Evelyn Carter", "Donald Mitchell"
];

const getRandomUSName = () => {
  return US_NAMES[Math.floor(Math.random() * US_NAMES.length)];
};

export function BillGeneratorPage({
  initialPlatform = "amazon",
  lockPlatform = false,
  heroTitle = "E-Commerce Bill Generator",
  heroDescription = "Generate realistic e-commerce invoice screenshots for Amazon, Walmart, and custom supplement stores. Fully customize items, shipping dates, amounts, and tax rates.",
  seoContent,
  extraContent,
}: BillGeneratorPageProps) {
  const router = useRouter();
  const [billData, setBillData] = useState<BillData>(DEFAULT_MOCK_DATA[initialPlatform]);
  const [deviceId, setDeviceId] = useState<string>("desktop");
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [presentationMode, setPresentationMode] = useState<PresentationMode>("device-framed");
  const [activeTab, setActiveTab] = useState<EditorTabId>("content");
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [past, setPast] = useState<BillData[]>([]);
  const [future, setFuture] = useState<BillData[]>([]);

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

  // Sync state if initialPlatform changes and assign random names on mount/change to avoid hydration mismatch
  useEffect(() => {
    const randomName = getRandomUSName();

    // Check local storage for custom logo overrides (scoped by platform)
    const savedLogo = typeof window !== "undefined" ? localStorage.getItem(`reviewcraft_bill_${initialPlatform}_logo_image`) : null;
    const savedName = typeof window !== "undefined" ? localStorage.getItem(`reviewcraft_bill_${initialPlatform}_logo_name`) : null;
    const savedExt = typeof window !== "undefined" ? localStorage.getItem(`reviewcraft_bill_${initialPlatform}_logo_ext`) : null;

    setBillData({
      ...DEFAULT_MOCK_DATA[initialPlatform],
      billingName: randomName,
      shippingName: randomName,
      ...(savedLogo ? { logoImage: savedLogo } : {}),
      ...(savedName ? { logoName: savedName } : {}),
      ...(savedExt !== null ? { logoExtension: savedExt } : {}),
    });
  }, [initialPlatform]);

  // Save logo settings to LocalStorage when they change (scoped by platform)
  useEffect(() => {
    if (typeof window !== "undefined" && billData.platform) {
      if (billData.logoImage) {
        localStorage.setItem(`reviewcraft_bill_${billData.platform}_logo_image`, billData.logoImage);
      } else {
        localStorage.removeItem(`reviewcraft_bill_${billData.platform}_logo_image`);
      }
    }
  }, [billData.logoImage, billData.platform]);

  useEffect(() => {
    if (typeof window !== "undefined" && billData.platform) {
      if (billData.logoName) {
        localStorage.setItem(`reviewcraft_bill_${billData.platform}_logo_name`, billData.logoName);
      }
      if (billData.logoExtension !== undefined) {
        localStorage.setItem(`reviewcraft_bill_${billData.platform}_logo_ext`, billData.logoExtension);
      }
    }
  }, [billData.logoName, billData.logoExtension, billData.platform]);

  const { success, error: toastError } = useToast();

  const handleExportFile = async (config: ExportOptionsConfig & { fileName: string }) => {
    try {
      await exportCanvasToFile({
        elementId: "bill-invoice-capture",
        fileName: config.fileName,
        format: config.format,
        pixelRatio: config.pixelRatio,
        quality: config.quality,
        transparentBackground: config.transparentBackground,
        customWidth: config.customWidth,
        customHeight: config.customHeight,
        disclosureMode: config.disclosureMode,
        includeExif: config.includeExif,
        isMobile: false,
      });
      trackExportDownload(`bill_${billData.platform}`, config.format);
      success(`${config.format.toUpperCase()} downloaded cleanly!`);
    } catch {
      toastError("Failed to export sample invoice.");
    }
  };

  const handleCopy = async () => {
    const ok = await copyCanvasToClipboard("bill-invoice-capture", {
      isMobile: false,
      pixelRatio: 2,
    });
    if (ok) success("Invoice copied to clipboard!");
    else toastError("Clipboard permission unavailable.");
  };

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [billData, ...f]);
    setPast((p) => p.slice(0, -1));
    setBillData(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, billData]);
    setFuture((f) => f.slice(1));
    setBillData(next);
  };

  const handleReset = () => {
    setPast((p) => [...p.slice(-15), billData]);
    setFuture([]);
    setBillData(DEFAULT_MOCK_DATA[billData.platform]);
  };

  const updateBillData = (updates: Partial<BillData>) => {
    trackBillGenerate(updates.platform || billData.platform);
    // If platform changes, load its default mock data
    if (updates.platform && updates.platform !== billData.platform) {
      const randomName = getRandomUSName();
      const nextPlatform = updates.platform;

      const savedLogo = typeof window !== "undefined" ? localStorage.getItem(`reviewcraft_bill_${nextPlatform}_logo_image`) : null;
      const savedName = typeof window !== "undefined" ? localStorage.getItem(`reviewcraft_bill_${nextPlatform}_logo_name`) : null;
      const savedExt = typeof window !== "undefined" ? localStorage.getItem(`reviewcraft_bill_${nextPlatform}_logo_ext`) : null;

      setBillData({
        ...DEFAULT_MOCK_DATA[nextPlatform],
        billingName: randomName,
        shippingName: randomName,
        ...(savedLogo ? { logoImage: savedLogo } : {}),
        ...(savedName ? { logoName: savedName } : {}),
        ...(savedExt !== null ? { logoExtension: savedExt } : {}),
      });
    } else {
      setBillData((prev) => ({ ...prev, ...updates } as BillData));
    }
  };

  const platformDisplayNames: Record<BillPlatform, string> = {
    amazon: "Amazon",
    walmart: "Walmart",
    supplement: "Product Bill",
  };

  const platformName = platformDisplayNames[billData.platform];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#0B0F14", fontFamily: "Inter, sans-serif" }}
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Background ambient glows */}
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
          background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)",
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
            <Link href="/bill-generator" className="hover:text-white transition-colors">
              Sample Invoices
            </Link>
            <ChevronRight size={13} />
            <span className="text-slate-200 font-medium">{platformName}</span>
          </nav>
        )}

        {/* ──────────── Hero ──────────── */}
        <div className="mb-6 text-center scroll-mt-24">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm mb-3"
            style={{
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.25)",
              color: "#60a5fa",
            }}
          >
            <Sparkles size={13} />
            <span>{seoContent ? " Sample Invoice Layout" : "Premium Invoice Mockup Studio"}</span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 leading-tight tracking-tight text-white"
          >
            {seoContent ? (
              heroTitle
            ) : (
              <>
                Generate{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #2563EB, #10B981)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {platformName}
                </span>{" "}
                Invoices
              </>
            )}
          </h1>

          <p
            className="text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-4 leading-relaxed text-slate-300"
          >
            {heroDescription}
          </p>

          {/* Quick Stats Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {[
              { icon: Zap, label: "Live Calc Preview", color: "#facc15" },
              { icon: Lock, label: "No Server Uploads", color: "#34d399" },
              { icon: Shield, label: " Templates", color: "#60a5fa" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-xs sm:text-sm px-3 py-1 rounded-full bg-white/5 border border-[#1E293B] text-slate-300"
              >
                <Icon size={13} style={{ color }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        {/* Unified Preview-First Emerald Workspace */}
        <div className="rounded-xl overflow-hidden border border-[#E2E8F0] shadow-xl bg-white mb-10">
          <SharedEditorShell
            platformId={`bill-${billData.platform}`}
            platformName={`${platformName} Sample Invoice`}
            templateLabel="Sample Invoice"
            tokens={getPlatformTokens(`bill-${billData.platform}`)}
            deviceId={deviceId}
            theme={previewTheme}
            presentationMode={presentationMode}
            showStatusBar={false}
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            viewportId="bill-viewport-shell"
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
                    showStatusBar={false}
                    onThemeChange={setPreviewTheme}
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
              if (tab === "media") {
                return (
                  <p className="text-xs text-[#64748B]">
                    Use the Content panel logo controls to customize the header badge.
                  </p>
                );
              }
              if (tab === "settings") {
                return <SettingsTabPanel onReset={handleReset} />;
              }
              return (
                <div className="bg-slate-900 rounded-xl p-3">
                  <BillForm
                    billData={billData}
                    onUpdate={(u) => {
                      setPast((p) => [...p.slice(-15), billData]);
                      setFuture([]);
                      updateBillData(u);
                    }}
                    showPlatformSelector={!lockPlatform}
                  />
                </div>
              );
            }}
          >
            <BillPreview billData={billData} bareSurface />
          </SharedEditorShell>
        </div>

        <PlatformCommandDialog
          open={commandOpen}
          currentPlatformId={`bill-${billData.platform}`}
          hasUnsavedChanges={past.length > 0}
          onClose={() => setCommandOpen(false)}
          onSelectPlatform={(entry) => {
            if (!lockPlatform && entry.kind === "bill") {
              updateBillData({ platform: entry.id.replace(/^bill-/, "") as BillPlatform });
            } else {
              router.push(entry.route);
            }
          }}
        />

        <SimpleExportModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          exportElementId="bill-invoice-capture"
          device={getDeviceConfig(deviceId)}
          defaultFileName={`invoice-${billData.platform}-sample`}
          platformName={`${platformName} Sample Invoice`}
          onExport={handleExportFile}
          onCopyPng={handleCopy}
        />

        {/* Adsterra 4:1 Native Banner + Mid Banner */}
        <AdUnit variant="native" surface="card" className="mt-10" />
        <AdUnit variant="banner-300x250" className="mt-6" />
        <AdUnit variant="banner-468x60" minViewportWidth={520} className="mt-4" />

        {/* ────────────  Notice ──────────── */}
        <div
          className="mt-12 rounded-2xl p-5 bg-amber-500/5 border border-amber-500/15"
        >
          <div className="flex gap-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-amber-500/10 border border-amber-500/25"
            >
              <Shield size={18} className="text-[#fbbf24]" />
            </div>
            <div>
              <h3 className="font-bold text-sm mb-1 text-[#fcd34d]">
                ⚠️ Ethical & Design Material Disclaimer
              </h3>
              <p className="text-sm leading-relaxed text-[#fcd34d]/60">
                This receipt mockup editor is designed solely for **UI/UX prototyping, design demonstrations, and  design purposes**. Producing mock invoices or bills to masquerade as authentic vendor papers, claiming unpaid transactions, or deceiving financial organizations is **strictly prohibited**. Please review local state and federal codes regarding invoice representation.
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
