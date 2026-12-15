"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { SlidersHorizontal, Layers, Search, ShieldAlert, ExternalLink } from "lucide-react";
import { getDeviceConfig } from "@/config/devices";
import { PLATFORM_REGISTRY, getPlatformEntry } from "@/config/platforms";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { PreviewCanvas } from "@/components/preview/PreviewCanvas";
import { EditorToolbar } from "./EditorToolbar";
import { PlatformSidebar } from "./PlatformSidebar";
import { PropertiesPanel, type StudioSampleFields } from "./PropertiesPanel";
import { MobileEditorSheet } from "./MobileEditorSheet";
import { ExportDialog } from "./ExportDialog";
import { exportCanvasToFile, copyCanvasToClipboard } from "@/lib/screenshot-export/exportCanvas";
import { formatLocalizedDate } from "@/lib/i18n/formatters";
import type {
  CanvasBackground,
  ExportOptionsConfig,
  PresentationMode,
  StudioLocale,
} from "@/types/editor";
import type { ReviewData, Platform } from "@/types/review";
import type { ChatData, ChatPlatform } from "@/types/chat";
import type { TransactionData, PaymentPlatform } from "@/types/payment";
import type { BillData, BillPlatform } from "@/types/bill";

const GoogleReview = dynamic(() => import("@/components/platforms/GoogleReview").then((m) => m.GoogleReview));
const TrustpilotReview = dynamic(() => import("@/components/platforms/TrustpilotReview").then((m) => m.TrustpilotReview));
const AmazonReview = dynamic(() => import("@/components/platforms/AmazonReview").then((m) => m.AmazonReview));
const YelpReview = dynamic(() => import("@/components/platforms/YelpReview").then((m) => m.YelpReview));
const RedditReview = dynamic(() => import("@/components/platforms/RedditReview").then((m) => m.RedditReview));
const TwitterReview = dynamic(() => import("@/components/platforms/TwitterReview").then((m) => m.TwitterReview));
const InstagramReview = dynamic(() => import("@/components/platforms/InstagramReview").then((m) => m.InstagramReview));
const FacebookReview = dynamic(() => import("@/components/platforms/FacebookReview").then((m) => m.FacebookReview));
const AirbnbReview = dynamic(() => import("@/components/platforms/AirbnbReview").then((m) => m.AirbnbReview));
const TripadvisorReview = dynamic(() => import("@/components/platforms/TripadvisorReview").then((m) => m.TripadvisorReview));
const DiscordReview = dynamic(() => import("@/components/platforms/DiscordReview").then((m) => m.DiscordReview));
const SteamReview = dynamic(() => import("@/components/platforms/SteamReview").then((m) => m.SteamReview));

const WhatsAppChat = dynamic(() => import("@/components/chat/platforms/WhatsAppChat").then((m) => m.WhatsAppChat));
const IMessageChat = dynamic(() => import("@/components/chat/platforms/IMessageChat").then((m) => m.IMessageChat));
const MessengerChat = dynamic(() => import("@/components/chat/platforms/MessengerChat").then((m) => m.MessengerChat));
const InstagramChat = dynamic(() => import("@/components/chat/platforms/InstagramChat").then((m) => m.InstagramChat));
const TelegramChat = dynamic(() => import("@/components/chat/platforms/TelegramChat").then((m) => m.TelegramChat));
const DiscordChat = dynamic(() => import("@/components/chat/platforms/DiscordChat").then((m) => m.DiscordChat));
const TwitterChat = dynamic(() => import("@/components/chat/platforms/TwitterChat").then((m) => m.TwitterChat));

const ReviewPreviewLazy = dynamic(() => import("@/components/ReviewPreview").then((m) => m.ReviewPreview));
const PaymentPreviewLazy = dynamic(() => import("@/components/payment/PaymentPreview").then((m) => m.PaymentPreview));
const BillPreviewLazy = dynamic(() => import("@/components/bill/BillPreview").then((m) => m.BillPreview));

const DEFAULT_FIELDS: StudioSampleFields = {
  authorName: "Jordan Mercer",
  handleOrSubtext: "@jordan.ux · Design Systems QA",
  headline: "Crisp layout hierarchy across breakpoints",
  bodyText:
    "Testing multi-line wrapping, safe-area alignment, and dark mode contrast across 390px and 1440px reference frames.",
  replyText: "Thanks for testing the updated component spacing!",
  rating: 5,
  likesCount: 42,
  amount: "48.00",
  currency: "USD",
  avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=JM",
  mediaUrl: "",
  verifiedSampleFlag: false,
  dateIso: "2026-12-15",
};

interface WorkspaceHistoryItem {
  platformId: string;
  deviceId: string;
  theme: "light" | "dark";
  fields: StudioSampleFields;
}

export const EditorWorkspace: React.FC<{ initialPlatformId?: string }> = ({
  initialPlatformId = "google",
}) => {
  const [platformId, setPlatformId] = useState<string>(initialPlatformId);
  const [deviceId, setDeviceId] = useState<string>("iphone-13");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [presentationMode, setPresentationMode] = useState<PresentationMode>("screen-only");
  const [canvasBackground, setCanvasBackground] = useState<CanvasBackground>("grid");
  const [locale, setLocale] = useState<StudioLocale>("en-US");
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [effectiveScale, setEffectiveScale] = useState<number>(1);
  const [showStatusBar, setShowStatusBar] = useState<boolean>(true);
  const [fields, setFields] = useState<StudioSampleFields>(DEFAULT_FIELDS);

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [leftWidth, setLeftWidth] = useState<number>(256);
  const [rightWidth, setRightWidth] = useState<number>(308);
  const [mobileSheet, setMobileSheet] = useState<"platforms" | "properties" | null>(null);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [commandQuery, setCommandQuery] = useState<string>("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<string[]>(["google", "chat-whatsapp", "trustpilot"]);
  const [recentIds, setRecentIds] = useState<string[]>(["google"]);
  const [past, setPast] = useState<WorkspaceHistoryItem[]>([]);
  const [future, setFuture] = useState<WorkspaceHistoryItem[]>([]);

  const platform = useMemo(
    () => getPlatformEntry(platformId) ?? PLATFORM_REGISTRY[0],
    [platformId]
  );
  const device = useMemo(() => getDeviceConfig(deviceId), [deviceId]);
  const tokens = useMemo(() => getPlatformTokens(platform.id), [platform.id]);

  // Restore saved favorites/recents and wire Cmd/Ctrl+K shortcut
  useEffect(() => {
    setHydrated(true);
    try {
      const savedFavs = localStorage.getItem("rc_studio_favorites");
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      const savedRecents = localStorage.getItem("rc_studio_recents");
      if (savedRecents) setRecentIds(JSON.parse(savedRecents));
    } catch {
      // Ignore storage errors
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pushHistory = useCallback(() => {
    setPast((prev) => [...prev.slice(-19), { platformId, deviceId, theme, fields }]);
    setFuture([]);
  }, [platformId, deviceId, theme, fields]);

  const handleSelectPlatform = useCallback(
    (nextId: string) => {
      const entry = getPlatformEntry(nextId);
      if (!entry) return;
      pushHistory();
      setPlatformId(nextId);
      setDeviceId(entry.defaultDeviceId);
      setTheme(entry.supportedThemes.includes(theme) ? theme : entry.supportedThemes[0]);
      setMobileSheet(null);
      setCommandOpen(false);
      setRecentIds((prev) => {
        const next = [nextId, ...prev.filter((id) => id !== nextId)].slice(0, 6);
        try {
          localStorage.setItem("rc_studio_recents", JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [pushHistory, theme]
  );

  const handleFieldsChange = (patch: Partial<StudioSampleFields>) => {
    pushHistory();
    setFields((prev) => ({ ...prev, ...patch }));
  };

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [{ platformId, deviceId, theme, fields }, ...f]);
    setPast((p) => p.slice(0, -1));
    setPlatformId(prev.platformId);
    setDeviceId(prev.deviceId);
    setTheme(prev.theme);
    setFields(prev.fields);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, { platformId, deviceId, theme, fields }]);
    setFuture((f) => f.slice(1));
    setPlatformId(next.platformId);
    setDeviceId(next.deviceId);
    setTheme(next.theme);
    setFields(next.fields);
  };

  const handleReset = () => {
    pushHistory();
    setFields(DEFAULT_FIELDS);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("rc_studio_favorites", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  const handleExport = async (config: ExportOptionsConfig) => {
    const res = await exportCanvasToFile({
      elementId: "studio-logical-canvas",
      fileName: `reviewcraft-${platform.slug}-${device.id}`,
      format: config.format,
      pixelRatio: config.pixelRatio,
      quality: config.quality,
      transparentBackground: config.transparentBackground,
      customWidth: config.customWidth,
      customHeight: config.customHeight,
      disclosureMode: config.disclosureMode,
      disclosureText: platform.isFinancialSandbox
        ? "FICTIONAL FINANCIAL SANDBOX • NOT REAL TRANSACTION PROOF"
        : "SIMULATED PROTOTYPE • EDUCATIONAL MOCKUP",
      includeExif: config.includeExif,
      isMobile: device.category === "mobile",
    });
    showToast(`Exported ${res.width}×${res.height} ${res.format.toUpperCase()}`);
  };

  const handleCopy = async () => {
    const ok = await copyCanvasToClipboard("studio-logical-canvas", {
      isMobile: device.category === "mobile",
      pixelRatio: 2,
    });
    showToast(ok ? "Copied logical canvas PNG to clipboard" : "Clipboard blocked by browser");
  };

  // Drag resize handlers for desktop 3-panel split
  const startLeftDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = leftWidth;
    const onMove = (ev: MouseEvent) => {
      setLeftWidth(Math.max(200, Math.min(360, startW + (ev.clientX - startX))));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const startRightDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = rightWidth;
    const onMove = (ev: MouseEvent) => {
      setRightWidth(Math.max(260, Math.min(420, startW - (ev.clientX - startX))));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const renderCanvasContent = () => {
    const parsedDate = new Date(fields.dateIso || "2026-12-15");

    if (platform.kind === "chat") {
      const chatPlatform = platform.id.replace(/^chat-/, "") as ChatPlatform;
      const chatData: ChatData = {
        id: "studio-chat",
        platform: chatPlatform,
        contactName: fields.authorName,
        contactAvatar: fields.avatarUrl,
        contactStatus: fields.handleOrSubtext || "Online",
        deviceMode: device.category === "desktop" ? "desktop" : "mobile",
        theme,
        messages: [
          {
            id: "m1",
            sender: "them",
            text: fields.headline,
            timestamp: "09:41 AM",
            dateGroup: formatLocalizedDate(parsedDate, locale),
          },
          {
            id: "m2",
            sender: "me",
            text: fields.bodyText,
            timestamp: "09:42 AM",
            status: "read",
            replyTo: {
              senderName: fields.authorName,
              text: fields.headline,
            },
          },
        ],
      };

      switch (chatPlatform) {
        case "whatsapp":
          return <WhatsAppChat data={chatData} />;
        case "imessage":
          return <IMessageChat data={chatData} />;
        case "messenger":
          return <MessengerChat data={chatData} />;
        case "instagram":
          return <InstagramChat data={chatData} />;
        case "telegram":
          return <TelegramChat data={chatData} />;
        case "discord":
          return <DiscordChat data={chatData} />;
        case "twitter":
          return <TwitterChat data={chatData} />;
      }
    }

    if (platform.kind === "payment") {
      const paySlug = platform.id.replace(/^payment-/, "") as PaymentPlatform;
      const paymentData: TransactionData = {
        id: "SANDBOX-SAMPLE-01",
        platform: paySlug,
        amount: fields.amount,
        currency: fields.currency,
        senderName: fields.handleOrSubtext,
        receiverName: fields.authorName,
        timestamp: formatLocalizedDate(parsedDate, locale),
        transactionId: "SAMPLE-TXN-0001",
        status: "success",
        note: "Fictional sandbox demo",
      };
      return <PaymentPreviewLazy paymentData={paymentData} />;
    }

    if (platform.kind === "bill") {
      const billSlug = platform.id.replace(/^bill-/, "") as BillPlatform;
      const billData: BillData = {
        platform: billSlug,
        orderId: "SAMPLE-001-2026",
        orderDate: formatLocalizedDate(parsedDate, locale),
        invoiceDate: formatLocalizedDate(parsedDate, locale),
        invoiceNumber: "INV-SAMPLE-001",
        paymentMethod: "Sample Card •••• 0000",
        sellerName: "Sample Storefront Demo",
        sellerAddress: "100 Prototype Way, Sample City",
        billingName: fields.authorName,
        billingAddress: "742 Evergreen Example Ln, Demo",
        shippingName: fields.authorName,
        shippingAddress: "742 Evergreen Example Ln, Demo",
        shippingCost: "0.00",
        taxRate: "8.00",
        discount: "0.00",
        currencySymbol: "$",
        currencyCode: fields.currency || "USD",
        items: [
          { id: "1", name: fields.headline, quantity: 1, price: String(Number(fields.amount) || 48) },
        ],
      };
      return <BillPreviewLazy billData={billData} />;
    }

    const reviewData: ReviewData = {
      id: "studio-review",
      name: fields.authorName,
      username: fields.handleOrSubtext,
      avatar: fields.avatarUrl,
      gender: "random",
      platform: platform.id as Platform,
      title: fields.headline,
      content: fields.bodyText,
      rating: fields.rating,
      date: parsedDate,
      likes: fields.likesCount,
      replies: 4,
      shares: 2,
      verified: fields.verifiedSampleFlag,
      deviceViewMode: device.category === "desktop" ? "desktop" : "mobile",
      images: fields.mediaUrl ? [fields.mediaUrl] : [],
    };

    switch (platform.id) {
      case "google":
      case "google-au":
        return <GoogleReview data={reviewData} />;
      case "trustpilot":
        return <TrustpilotReview data={reviewData} />;
      case "amazon":
        return <AmazonReview data={reviewData} />;
      case "yelp":
        return <YelpReview data={reviewData} />;
      case "reddit":
        return <RedditReview data={reviewData} />;
      case "twitter":
        return <TwitterReview data={reviewData} />;
      case "instagram":
        return <InstagramReview data={reviewData} />;
      case "facebook":
        return <FacebookReview data={reviewData} />;
      case "airbnb":
        return <AirbnbReview data={reviewData} />;
      case "tripadvisor":
        return <TripadvisorReview data={reviewData} />;
      case "discord":
        return <DiscordReview data={reviewData} />;
      case "steam":
        return <SteamReview data={reviewData} />;
      default:
        return (
          <div className="p-3">
            <ReviewPreviewLazy reviewData={reviewData} onRefresh={handleReset} />
          </div>
        );
    }
  };

  const commandResults = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    return PLATFORM_REGISTRY.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [commandQuery]);

  return (
    <div
      data-studio-ready={hydrated ? "true" : "false"}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <EditorToolbar
        projectTitle="ReviewCraft Studio"
        platformName={platform.name}
        deviceId={deviceId}
        theme={theme}
        presentationMode={presentationMode}
        canvasBackground={canvasBackground}
        zoom={zoom}
        effectiveScale={effectiveScale}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onDeviceChange={setDeviceId}
        onThemeToggle={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        onPresentationModeChange={setPresentationMode}
        onBackgroundChange={setCanvasBackground}
        onZoomChange={setZoom}
        onOpenCommandMenu={() => setCommandOpen(true)}
        onCopy={handleCopy}
        onReset={handleReset}
        onOpenExport={() => setExportOpen(true)}
      />

      {/* Three-Panel Desktop / Responsive Studio */}
      <div className="flex-1 min-h-0 flex relative">
        {/* Left Library Panel (Desktop) */}
        <div
          className="hidden lg:block shrink-0"
          style={{ width: sidebarCollapsed ? "48px" : `${leftWidth}px` }}
        >
          <PlatformSidebar
            selectedPlatformId={platform.id}
            favorites={favorites}
            recentIds={recentIds}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
            onSelectPlatform={handleSelectPlatform}
            onToggleFavorite={toggleFavorite}
          />
        </div>

        {!sidebarCollapsed && (
          <div
            onMouseDown={startLeftDrag}
            role="separator"
            aria-orientation="vertical"
            title="Drag to resize platform library"
            className="hidden lg:block w-1 cursor-col-resize hover:bg-indigo-400/70 transition-colors bg-transparent"
          />
        )}

        {/* Center Live Logical Viewport */}
        <main className="flex-1 min-w-0 p-3 sm:p-5 flex flex-col gap-3 overflow-y-auto pb-24 lg:pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900">{device.displayName}</span>
              <span className="text-slate-400">•</span>
              <span>
                {device.logicalWidth}×{device.logicalHeight} @ {device.devicePixelRatio}x
              </span>
              <span className="hidden sm:inline text-slate-400">•</span>
              <span className="hidden sm:inline capitalize">{tokens.measurementSource}</span>
            </div>
            <Link
              href={platform.route}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
            >
              <span>Dedicated SEO Page</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          {platform.isFinancialSandbox && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>Financial Sandbox Mode:</strong> Displays fictional payment layout data strictly for software testing and UI demonstrations. Never use as transaction proof.
              </span>
            </div>
          )}

          <PreviewCanvas
            device={device}
            tokens={tokens}
            theme={theme}
            presentationMode={presentationMode}
            canvasBackground={canvasBackground}
            zoom={zoom}
            exportId="studio-logical-canvas"
            showStatusBar={showStatusBar}
            disclosureLabel={
              platform.isFinancialSandbox
                ? "FICTIONAL FINANCIAL SANDBOX • EDUCATIONAL DEMO ONLY"
                : undefined
            }
            onScaleChange={setEffectiveScale}
          >
            {renderCanvasContent()}
          </PreviewCanvas>
        </main>

        {/* Right Drag Handle & Properties Panel (Desktop) */}
        <div
          onMouseDown={startRightDrag}
          role="separator"
          aria-orientation="vertical"
          title="Drag to resize properties panel"
          className="hidden lg:block w-1 cursor-col-resize hover:bg-indigo-400/70 transition-colors bg-transparent"
        />
        <div className="hidden lg:block shrink-0" style={{ width: `${rightWidth}px` }}>
          <PropertiesPanel
            platform={platform}
            fields={fields}
            locale={locale}
            theme={theme}
            showStatusBar={showStatusBar}
            onFieldsChange={handleFieldsChange}
            onLocaleChange={setLocale}
            onThemeChange={setTheme}
            onStatusBarChange={setShowStatusBar}
            onReset={handleReset}
          />
        </div>
      </div>

      {/* Mobile / Tablet Bottom Dock */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 lg:hidden flex items-center gap-2 px-3 py-2 rounded-full bg-slate-900/95 text-white shadow-xl border border-slate-700">
        <button
          type="button"
          onClick={() => setMobileSheet("platforms")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-white/10 min-h-[36px]"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Platforms</span>
        </button>
        <div className="w-px h-4 bg-slate-700" />
        <button
          type="button"
          onClick={() => setMobileSheet("properties")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-white/10 min-h-[36px]"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Edit Props</span>
        </button>
      </div>

      {/* Mobile Bottom Sheets */}
      <MobileEditorSheet
        open={mobileSheet === "platforms"}
        title="Platform Library"
        onClose={() => setMobileSheet(null)}
      >
        <div className="h-[65vh]">
          <PlatformSidebar
            selectedPlatformId={platform.id}
            favorites={favorites}
            recentIds={recentIds}
            onSelectPlatform={handleSelectPlatform}
            onToggleFavorite={toggleFavorite}
          />
        </div>
      </MobileEditorSheet>

      <MobileEditorSheet
        open={mobileSheet === "properties"}
        title={`Edit ${platform.name}`}
        onClose={() => setMobileSheet(null)}
      >
        <PropertiesPanel
          platform={platform}
          fields={fields}
          locale={locale}
          theme={theme}
          showStatusBar={showStatusBar}
          onFieldsChange={handleFieldsChange}
          onLocaleChange={setLocale}
          onThemeChange={setTheme}
          onStatusBarChange={setShowStatusBar}
          onReset={handleReset}
        />
      </MobileEditorSheet>

      {/* Command Palette (⌘K) */}
      {commandOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/50 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCommandOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Jump to any platform (Google, WhatsApp, Trustpilot, Stripe…)"
                className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {commandResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPlatform(item.id)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-indigo-50 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-slate-900">{item.name}</span>
                  <span className="text-slate-400">{item.route}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Export Dialog */}
      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        device={device}
        platformName={platform.name}
        isFinancialSandbox={platform.isFinancialSandbox}
        onExport={handleExport}
      />

      {toastMsg && (
        <div className="fixed bottom-16 lg:bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
};
