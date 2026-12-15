"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, ChevronRight } from "lucide-react";
import { ChatData, ChatMessage, ChatPlatform } from "@/types/chat";
import { getDeviceConfig } from "@/config/devices";
import { getPlatformTokens } from "@/design-tokens/platforms";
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
import type { ExportOptionsConfig, PresentationMode } from "@/types/editor";
import type { SeoPlatformContent } from "@/content/types";
import { PlatformSeoSection, buildPlatformJsonLd } from "@/components/seo/PlatformSeoSection";
import { useToast } from "@/components/ui/Toast";
import AdUnit from "@/components/AdUnit";
import { trackChatGenerate, trackExportDownload, trackOutboundTemplateClick } from "@/utils/analytics";
import { WhatsAppChat } from "./platforms/WhatsAppChat";
import { MessengerChat } from "./platforms/MessengerChat";
import { InstagramChat } from "./platforms/InstagramChat";
import { TelegramChat } from "./platforms/TelegramChat";
import { TwitterChat } from "./platforms/TwitterChat";
import { DiscordChat } from "./platforms/DiscordChat";
import { IMessageChat } from "./platforms/IMessageChat";

interface ChatGeneratorPageProps {
  initialPlatform?: ChatPlatform;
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

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    text: "Hey! Did you get a chance to check out the updated mobile layout?",
    timestamp: "10:42 AM",
    sender: "them",
    status: "read",
  },
  {
    id: "2",
    text: "Yes, looks super crisp! The bubble spacing and dark theme contrast read clearly.",
    timestamp: "10:43 AM",
    sender: "me",
    status: "read",
  },
];

export function ChatGeneratorPage({
  initialPlatform = "whatsapp",
  lockPlatform = false,
  heroTitle = "Chat Generator",
  heroDescription = "Create fictional chat mockups for WhatsApp, iMessage, Messenger, Instagram, Telegram, X, and Discord.",
  seoContent,
  extraContent,
}: ChatGeneratorPageProps) {
  const router = useRouter();
  const { success, error: toastError } = useToast();

  const [chatData, setChatData] = useState<ChatData>({
    id: "1",
    platform: initialPlatform,
    contactName: "Alex Morgan",
    contactAvatar: "/images/default-avatar.svg",
    contactStatus: "online",
    messages: DEFAULT_MESSAGES,
    deviceMode: "mobile",
    theme: initialPlatform === "discord" ? "dark" : "light",
  });

  const [deviceId, setDeviceId] = useState<string>(
    initialPlatform === "imessage" ? "iphone-14-pro" : "iphone-13"
  );
  const [presentationMode, setPresentationMode] = useState<PresentationMode>("device-framed");
  const [showStatusBar, setShowStatusBar] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<EditorTabId>("content");
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [past, setPast] = useState<ChatData[]>([]);
  const [future, setFuture] = useState<ChatData[]>([]);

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

  useEffect(() => {
    setChatData((prev) => ({
      ...prev,
      platform: initialPlatform,
      theme: initialPlatform === "discord" ? "dark" : prev.theme,
    }));
  }, [initialPlatform]);

  const updateChatData = useCallback(
    (updates: Partial<ChatData>) => {
      trackChatGenerate(updates.platform || chatData.platform);
      setPast((p) => [...p.slice(-15), chatData]);
      setFuture([]);
      setChatData((prev) => ({ ...prev, ...updates }));
    },
    [chatData]
  );

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [chatData, ...f]);
    setPast((p) => p.slice(0, -1));
    setChatData(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, chatData]);
    setFuture((f) => f.slice(1));
    setChatData(next);
  };

  const handleReset = () => {
    updateChatData({
      contactName: "Alex Morgan",
      contactAvatar: "/images/default-avatar.svg",
      contactStatus: "online",
      messages: DEFAULT_MESSAGES,
    });
  };

  const device = getDeviceConfig(deviceId);
  const tokens = getPlatformTokens(`chat-${chatData.platform}`);

  const chatDisplayName =
    chatData.platform === "imessage"
      ? "iMessage"
      : chatData.platform === "whatsapp"
        ? "WhatsApp"
        : chatData.platform === "twitter"
          ? "X DM"
          : chatData.platform.charAt(0).toUpperCase() + chatData.platform.slice(1);

  const handleExport = async (config: ExportOptionsConfig & { fileName: string }) => {
    try {
      await exportCanvasToFile({
        elementId: "chat-screen-capture",
        fileName: config.fileName,
        format: config.format,
        pixelRatio: config.pixelRatio,
        quality: config.quality,
        transparentBackground: config.transparentBackground,
        customWidth: config.customWidth,
        customHeight: config.customHeight,
        disclosureMode: config.disclosureMode,
        includeExif: config.includeExif,
        isMobile: device.category === "mobile",
      });
      trackExportDownload(`chat_${chatData.platform}`, config.format);
      success(`${config.format.toUpperCase()} downloaded cleanly!`);
    } catch {
      toastError("Failed to export chat mockup.");
    }
  };

  const handleCopy = async () => {
    const ok = await copyCanvasToClipboard("chat-screen-capture", {
      isMobile: device.category === "mobile",
      pixelRatio: 2,
    });
    if (ok) success("Copied chat PNG to clipboard!");
    else toastError("Clipboard permission unavailable in this browser.");
  };

  const renderPlatformChat = () => {
    switch (chatData.platform) {
      case "whatsapp":
        return <WhatsAppChat data={chatData} />;
      case "messenger":
        return <MessengerChat data={chatData} />;
      case "instagram":
        return <InstagramChat data={chatData} />;
      case "telegram":
        return <TelegramChat data={chatData} />;
      case "twitter":
        return <TwitterChat data={chatData} />;
      case "discord":
        return <DiscordChat data={chatData} />;
      case "imessage":
        return <IMessageChat data={chatData} />;
    }
  };

  const renderTabPanel = (tab: EditorTabId) => {
    if (tab === "design") {
      return (
        <DesignTabPanel
          theme={chatData.theme}
          showStatusBar={showStatusBar}
          onThemeChange={(t) => updateChatData({ theme: t })}
          onStatusBarChange={setShowStatusBar}
        />
      );
    }
    if (tab === "device") {
      return (
        <DeviceTabPanel
          deviceId={deviceId}
          presentationMode={presentationMode}
          onDeviceChange={(id) => {
            setDeviceId(id);
            const nextDev = getDeviceConfig(id);
            updateChatData({ deviceMode: nextDev.category === "desktop" ? "desktop" : "mobile" });
          }}
          onPresentationModeChange={setPresentationMode}
        />
      );
    }
    if (tab === "media") {
      return (
        <MediaTabPanel
          avatarUrl={chatData.contactAvatar}
          onAvatarChange={(url) => updateChatData({ contactAvatar: url })}
          onGenerateRandomAvatar={() =>
            updateChatData({
              contactAvatar: `https://api.dicebear.com/9.x/initials/svg?seed=${Math.floor(Math.random() * 999)}`,
            })
          }
        />
      );
    }
    if (tab === "settings") {
      return <SettingsTabPanel onReset={handleReset} />;
    }

    return (
      <div className="space-y-4">
        <div>
          <FieldLabel htmlFor="chat-contact-name">Contact Name</FieldLabel>
          <input
            id="chat-contact-name"
            type="text"
            value={chatData.contactName}
            onChange={(e) => updateChatData({ contactName: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>
        <div>
          <FieldLabel htmlFor="chat-contact-status">Presence Status</FieldLabel>
          <input
            id="chat-contact-status"
            type="text"
            value={chatData.contactStatus}
            onChange={(e) => updateChatData({ contactStatus: e.target.value })}
            placeholder="online / last seen today"
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>
        <div className="border-t border-[#E2E8F0] pt-4">
          <MessageListEditor
            messages={chatData.messages}
            onChange={(nextMsgs) => updateChatData({ messages: nextMsgs })}
          />
        </div>
      </div>
    );
  };

  const chatSchemas = lockPlatform
    ? seoContent
      ? buildPlatformJsonLd(seoContent)
      : []
    : [];

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      {chatSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Slim SEO Header Strip */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          {lockPlatform && (
            <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1.5 text-xs text-[#64748B]">
              <Link href="/" className="hover:text-[#059669] font-medium">
                Home
              </Link>
              <ChevronRight size={13} />
              <Link href="/chat" className="hover:text-[#059669] font-medium">
                Chat Generators
              </Link>
              <ChevronRight size={13} />
              <span className="font-semibold text-[#111827]">{chatDisplayName}</span>
            </nav>
          )}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
                {heroTitle}
              </h1>
              <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 max-w-3xl">
                {heroDescription}
              </p>
            </div>
            <span className="inline-flex items-center self-start px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-[11px] font-medium text-amber-900 shrink-0">
              Mockups Only
            </span>
          </div>
        </div>
      </div>

      {/* Unified Preview-First Emerald Workspace */}
      <SharedEditorShell
        platformId={`chat-${chatData.platform}`}
        platformName={`${chatDisplayName} Chat`}
        templateLabel="Messaging Mockup"
        tokens={tokens}
        deviceId={deviceId}
        theme={chatData.theme}
        presentationMode={presentationMode}
        showStatusBar={showStatusBar}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        exportElementId="chat-screen-capture"
        activeTab={activeTab}
        onActiveTabChange={setActiveTab}
        onOpenPlatformSwitcher={() => setCommandOpen(true)}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onReset={handleReset}
        onOpenExport={() => setExportOpen(true)}
        onDeviceChange={(id) => {
          setDeviceId(id);
          const nextDev = getDeviceConfig(id);
          updateChatData({ deviceMode: nextDev.category === "desktop" ? "desktop" : "mobile" });
        }}
        onThemeChange={(t) => updateChatData({ theme: t })}
        onPresentationModeChange={setPresentationMode}
        renderTabPanel={renderTabPanel}
        readyAttr={hydrated}
      >
        {renderPlatformChat()}
      </SharedEditorShell>

      <PlatformCommandDialog
        open={commandOpen}
        currentPlatformId={`chat-${chatData.platform}`}
        hasUnsavedChanges={past.length > 0}
        onClose={() => setCommandOpen(false)}
        onSelectPlatform={(entry) => {
          if (!lockPlatform && entry.kind === "chat") {
            updateChatData({ platform: entry.id.replace(/^chat-/, "") as ChatPlatform });
          } else {
            router.push(entry.route);
          }
        }}
      />

      <SimpleExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        exportElementId="chat-screen-capture"
        device={device}
        defaultFileName={`reviewcraft-${chatData.platform}-chat`}
        platformName={`${chatDisplayName} Chat`}
        onExport={handleExport}
        onCopyPng={handleCopy}
      />

      {/* Below-the-Fold Adsterra Placements & Server-Rendered SEO Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AdUnit variant="native" className="mb-6" />
        <AdUnit variant="banner-300x250" className="mb-8" />

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 flex gap-3">
          <Shield className="text-amber-600 shrink-0 w-5 h-5 mt-0.5" />
          <div>
            <h3 className="font-bold text-amber-950 text-sm">Ethical Use Disclaimer</h3>
            <p className="text-amber-900 text-xs sm:text-sm mt-1">
              This tool runs strictly inside your browser for UI prototyping, creative storytelling, and software QA. Never fabricate legal evidence or impersonate individuals.
            </p>
          </div>
        </div>

        {lockPlatform && (
          <div className="mb-8 bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-base">Explore More Chat &amp; Review Mockups</h3>
              <p className="text-xs text-slate-300 mt-1">
                Compare messaging UI proportions or open the multi-device Studio workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={initialPlatform === "whatsapp" ? "/chat/imessage" : "/chat/whatsapp"}
                onClick={() => trackOutboundTemplateClick(`chat_${initialPlatform}`, "chat_sibling")}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
              >
                {initialPlatform === "whatsapp" ? "iMessage Mockup" : "WhatsApp Mockup"}
              </Link>
              <Link
                href="/studio"
                className="px-3.5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-xs font-semibold transition-colors"
              >
                Multi-Device Studio
              </Link>
            </div>
          </div>
        )}

        {seoContent && <PlatformSeoSection content={seoContent} surface="light" />}

        {extraContent && (
          <div className="mt-12 border-t border-[#E2E8F0] pt-10">{extraContent}</div>
        )}
      </div>
    </div>
  );
}
