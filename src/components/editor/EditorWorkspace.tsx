"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { getDeviceConfig } from "@/config/devices";
import { CATEGORY_LABELS, PLATFORM_REGISTRY, getPlatformEntry } from "@/config/platforms";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { formatLocalizedDate } from "@/lib/i18n/formatters";
import { exportCanvasToFile, copyCanvasToClipboard } from "@/lib/screenshot-export/exportCanvas";
import { SharedEditorShell } from "@/components/studio-shell/SharedEditorShell";
import { PlatformCommandDialog } from "@/components/studio-shell/PlatformCommandDialog";
import { SimpleExportModal } from "@/components/studio-shell/SimpleExportModal";
import { MessageListEditor } from "@/components/studio-shell/MessageListEditor";
import {
  DesignTabPanel,
  DeviceTabPanel,
  FieldLabel,
  MediaTabPanel,
  SettingsTabPanel,
} from "@/components/studio-shell/PlatformPropertyTabs";
import type { EditorTabId } from "@/components/studio-shell/tokens";
import type { ExportOptionsConfig, PresentationMode, StudioLocale } from "@/types/editor";
import type { ReviewData, Platform } from "@/types/review";
import type { ChatData, ChatMessage, ChatPlatform } from "@/types/chat";
import type { TransactionData, PaymentPlatform } from "@/types/payment";
import type { BillData, BillPlatform } from "@/types/bill";
import type { PlatformRegistryEntry } from "@/types/platform";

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

interface StudioFields {
  authorName: string;
  handleOrSubtext: string;
  headline: string;
  bodyText: string;
  rating: number;
  likesCount: number;
  amount: string;
  currency: string;
  avatarUrl: string;
  mediaUrl: string;
  verifiedSampleFlag: boolean;
  dateIso: string;
  chatMessages: ChatMessage[];
}

const DEFAULT_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    sender: "them",
    text: "Hey! Ready to review the new mobile spacing?",
    timestamp: "09:41 AM",
    dateGroup: "Dec 15, 2026",
  },
  {
    id: "m2",
    sender: "me",
    text: "Yes - bubble padding and dark contrast look crisp across 390px and 1440px!",
    timestamp: "09:42 AM",
    status: "read",
  },
];

const DEFAULT_FIELDS: StudioFields = {
  authorName: "Jordan Mercer",
  handleOrSubtext: "@jordan.ux · Design Systems QA",
  headline: "Crisp layout hierarchy across breakpoints",
  bodyText:
    "Testing multi-line wrapping, safe-area alignment, and dark mode contrast across 390px and 1440px reference frames.",
  rating: 5,
  likesCount: 42,
  amount: "48.00",
  currency: "USD",
  avatarUrl: "/images/default-avatar.svg",
  mediaUrl: "",
  verifiedSampleFlag: false,
  dateIso: "2026-12-15",
  chatMessages: DEFAULT_CHAT_MESSAGES,
};

interface HistorySnapshot {
  platformId: string;
  deviceId: string;
  theme: "light" | "dark";
  fields: StudioFields;
}

export const EditorWorkspace: React.FC<{ initialPlatformId?: string }> = ({
  initialPlatformId = "google",
}) => {
  const [platformId, setPlatformId] = useState<string>(initialPlatformId);
  const [deviceId, setDeviceId] = useState<string>("iphone-13");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [presentationMode, setPresentationMode] = useState<PresentationMode>("device-framed");
  const [locale, setLocale] = useState<StudioLocale>("en-US");
  const [showStatusBar, setShowStatusBar] = useState<boolean>(true);
  const [fields, setFields] = useState<StudioFields>(DEFAULT_FIELDS);
  const [activeTab, setActiveTab] = useState<EditorTabId>("content");
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [recentIds, setRecentIds] = useState<string[]>(["google", "chat-whatsapp"]);
  const [past, setPast] = useState<HistorySnapshot[]>([]);
  const [future, setFuture] = useState<HistorySnapshot[]>([]);

  const platform = useMemo(
    () => getPlatformEntry(platformId) ?? PLATFORM_REGISTRY[0],
    [platformId]
  );
  const isFullscreenApp = platform.kind === "chat" || platform.kind === "payment";
  const exportTargetId = isFullscreenApp ? "studio-logical-canvas" : "studio-card-capture";
  const device = useMemo(() => getDeviceConfig(deviceId), [deviceId]);
  const tokens = useMemo(() => getPlatformTokens(platform.id), [platform.id]);

  useEffect(() => {
    setHydrated(true);
    try {
      const savedRecents = localStorage.getItem("rc_studio_recents");
      if (savedRecents) setRecentIds(JSON.parse(savedRecents));
    } catch { }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pushHistory = useCallback(() => {
    setPast((p) => [...p.slice(-19), { platformId, deviceId, theme, fields }]);
    setFuture([]);
  }, [platformId, deviceId, theme, fields]);

  const handleSelectPlatform = (entry: PlatformRegistryEntry) => {
    pushHistory();
    setPlatformId(entry.id);
    setDeviceId(entry.kind === "review" ? "tablet" : entry.defaultDeviceId);
    setTheme(entry.supportedThemes.includes(theme) ? theme : entry.supportedThemes[0]);
    setActiveTab("content");
    setRecentIds((prev) => {
      const next = [entry.id, ...prev.filter((x) => x !== entry.id)].slice(0, 6);
      try {
        localStorage.setItem("rc_studio_recents", JSON.stringify(next));
      } catch { }
      return next;
    });
  };

  const updateFields = (patch: Partial<StudioFields>) => {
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

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  const handleExport = async (config: ExportOptionsConfig & { fileName: string }) => {
    const res = await exportCanvasToFile({
      elementId: exportTargetId,
      fileName: config.fileName,
      format: config.format,
      pixelRatio: config.pixelRatio,
      quality: config.quality,
      transparentBackground: config.transparentBackground,
      customWidth: config.customWidth,
      customHeight: config.customHeight,
      disclosureMode: config.disclosureMode,
      disclosureText: platform.isFinancialSandbox
        ? "FICTIONAL FINANCIAL SANDBOX •  DEMO ONLY"
        : "SIMULATED PROTOTYPE •  MOCKUP",
      includeExif: config.includeExif,
      isMobile: device.category === "mobile",
    });
    showToast(`Exported ${res.width}×${res.height} ${res.format.toUpperCase()}`);
  };

  const handleCopyPng = async () => {
    const ok = await copyCanvasToClipboard(exportTargetId, {
      isMobile: device.category === "mobile",
      pixelRatio: 2,
    });
    showToast(ok ? "Copied PNG to clipboard" : "Clipboard access denied");
  };

  const renderTabPanel = (tab: EditorTabId) => {
    if (tab === "design") {
      return (
        <DesignTabPanel
          theme={theme}
          showStatusBar={showStatusBar}
          onThemeChange={setTheme}
          onStatusBarChange={setShowStatusBar}
          extraDesignControls={
            <div className="flex items-center justify-between text-xs text-[#64748B]">
              <span>Dedicated guide page</span>
              <Link href={platform.route} className="inline-flex items-center gap-1 text-[#059669] font-medium hover:underline">
                <span>Open route</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          }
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
        <MediaTabPanel
          avatarUrl={fields.avatarUrl}
          attachmentUrl={fields.mediaUrl}
          onAvatarChange={(url) => updateFields({ avatarUrl: url })}
          onAttachmentChange={
            platform.hasMedia ? (url) => updateFields({ mediaUrl: url }) : undefined
          }
          onGenerateRandomAvatar={() =>
            updateFields({
              avatarUrl: `https://api.dicebear.com/9.x/initials/svg?seed=${Math.floor(Math.random() * 999)}`,
            })
          }
        />
      );
    }

    if (tab === "settings") {
      return (
        <SettingsTabPanel
          locale={locale}
          onLocaleChange={setLocale}
          verifiedFlag={fields.verifiedSampleFlag}
          onVerifiedFlagChange={(val) => updateFields({ verifiedSampleFlag: val })}
          onReset={handleReset}
        />
      );
    }

    // Active Content tab adapts cleanly to the selected platform family
    return (
      <div className="space-y-4">
        {platform.isFinancialSandbox && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 flex items-start gap-2 text-xs text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span> UI sandbox only - never use exports as payment proof.</span>
          </div>
        )}

        <div>
          <FieldLabel htmlFor="studio-author-name">
            {platform.kind === "payment"
              ? "Recipient / Merchant"
              : platform.kind === "chat"
                ? "Contact Name"
                : "Display Name"}
          </FieldLabel>
          <input
            id="studio-author-name"
            type="text"
            value={fields.authorName}
            onChange={(e) => updateFields({ authorName: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        <div>
          <FieldLabel htmlFor="studio-handle">
            {platform.kind === "chat"
              ? "Header Status"
              : platform.kind === "payment"
                ? "Sender / Account Handle"
                : "Handle / Subtitle"}
          </FieldLabel>
          <input
            id="studio-handle"
            type="text"
            value={fields.handleOrSubtext}
            onChange={(e) => updateFields({ handleOrSubtext: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        {platform.kind === "chat" ? (
          <div className="border-t border-[#E2E8F0] pt-4">
            <MessageListEditor
              messages={fields.chatMessages}
              onChange={(next) => updateFields({ chatMessages: next })}
            />
          </div>
        ) : platform.kind === "payment" ? (
          <div className="grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-4">
            <div>
              <FieldLabel htmlFor="studio-amount">Amount</FieldLabel>
              <input
                id="studio-amount"
                type="text"
                value={fields.amount}
                onChange={(e) => updateFields({ amount: e.target.value })}
                className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
              />
            </div>
            <div>
              <FieldLabel htmlFor="studio-currency">Currency</FieldLabel>
              <input
                id="studio-currency"
                type="text"
                value={fields.currency}
                onChange={(e) => updateFields({ currency: e.target.value })}
                className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4 border-t border-[#E2E8F0] pt-4">
            {platform.hasRatings !== false && platform.kind !== "bill" && (
              <div>
                <div className="flex justify-between text-[13px] font-medium text-[#111827] mb-1.5">
                  <span>Rating</span>
                  <span>{fields.rating} / 5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={0.5}
                  value={fields.rating}
                  onChange={(e) => updateFields({ rating: Number(e.target.value) })}
                  className="w-full accent-[#059669]"
                />
              </div>
            )}

            <div>
              <FieldLabel htmlFor="studio-headline">
                {platform.kind === "bill" ? "Sample Item Title" : "Headline"}
              </FieldLabel>
              <input
                id="studio-headline"
                type="text"
                value={fields.headline}
                onChange={(e) => updateFields({ headline: e.target.value })}
                className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
            </div>

            {platform.kind !== "bill" && (
              <div>
                <FieldLabel htmlFor="studio-body">Body Copy</FieldLabel>
                <textarea
                  id="studio-body"
                  rows={4}
                  value={fields.bodyText}
                  onChange={(e) => updateFields({ bodyText: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel htmlFor="studio-likes">
                  {platform.kind === "bill" ? "Price" : "Helpful / Likes"}
                </FieldLabel>
                <input
                  id="studio-likes"
                  type="number"
                  min={0}
                  value={platform.kind === "bill" ? Number(fields.amount) || 48 : fields.likesCount}
                  onChange={(e) =>
                    platform.kind === "bill"
                      ? updateFields({ amount: e.target.value })
                      : updateFields({ likesCount: Number(e.target.value) || 0 })
                  }
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                />
              </div>
              <div>
                <FieldLabel htmlFor="studio-date">Date</FieldLabel>
                <input
                  id="studio-date"
                  type="date"
                  value={fields.dateIso}
                  onChange={(e) => updateFields({ dateIso: e.target.value })}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827]"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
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
        messages: fields.chatMessages,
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
      return <PaymentPreviewLazy paymentData={paymentData} bareSurface />;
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
          {
            id: "1",
            name: fields.headline,
            quantity: 1,
            price: String(Number(fields.amount) || 48),
          },
        ],
      };
      return <BillPreviewLazy billData={billData} bareSurface />;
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
            <ReviewPreviewLazy reviewData={reviewData} onRefresh={handleReset} hideControls />
          </div>
        );
    }
  };

  return (
    <>
      <SharedEditorShell
        platformId={platform.id}
        platformName={platform.name}
        appTitle="Studio"
        templateLabel={CATEGORY_LABELS[platform.category]}
        tokens={tokens}
        deviceId={deviceId}
        theme={theme}
        presentationMode={presentationMode}
        showStatusBar={showStatusBar}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        exportElementId={isFullscreenApp ? "studio-logical-canvas" : undefined}
        viewportId="studio-logical-canvas"
        fitContentFrame={!isFullscreenApp}
        cardMaxWidth={!isFullscreenApp ? (platform.kind === "bill" ? 820 : 760) : undefined}
        disclosureLabel={
          platform.isFinancialSandbox
            ? "FICTIONAL FINANCIAL SANDBOX •  DEMO ONLY"
            : undefined
        }
        activeTab={activeTab}
        onActiveTabChange={setActiveTab}
        onOpenPlatformSwitcher={() => setCommandOpen(true)}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onReset={handleReset}
        onOpenExport={() => setExportOpen(true)}
        onDeviceChange={setDeviceId}
        onThemeChange={setTheme}
        onPresentationModeChange={setPresentationMode}
        renderTabPanel={renderTabPanel}
        readyAttr={hydrated}
      >
        <h1 className="sr-only">{platform.name} Workspace</h1>
        {isFullscreenApp ? (
          renderCanvasContent()
        ) : (
          <div className={platform.kind === "bill" ? "p-2 sm:p-4" : "p-2.5 sm:p-3"}>
            <div id="studio-card-capture" className="w-full">
              {renderCanvasContent()}
            </div>
          </div>
        )}
      </SharedEditorShell>

      <PlatformCommandDialog
        open={commandOpen}
        currentPlatformId={platform.id}
        recentIds={recentIds}
        hasUnsavedChanges={past.length > 0}
        onClose={() => setCommandOpen(false)}
        onSelectPlatform={handleSelectPlatform}
      />

      <SimpleExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        exportElementId={exportTargetId}
        device={device}
        defaultFileName={`reviewcraft-${platform.slug}-${device.id}`}
        platformName={platform.name}
        isFinancialSandbox={platform.isFinancialSandbox}
        onExport={handleExport}
        onCopyPng={handleCopyPng}
      />

      {toastMsg && (
        <div className="fixed bottom-20 lg:bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#111827] text-white text-xs font-semibold shadow-lg">
          {toastMsg}
        </div>
      )}
    </>
  );
};
