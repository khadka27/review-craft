"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChatData, ChatPlatform } from "@/types/chat";
import { ChatForm } from "./ChatForm";
import { ChatPreview } from "./ChatPreview";
import { Shield, Download, Copy, Loader2, ChevronRight } from "lucide-react";
import { downloadComponentAsImage, copyComponentToClipboard } from "@/utils/export";
import { CustomDropdown, DropdownOption } from "@/components/ui/CustomDropdown";
import { useToast } from "@/components/ui/Toast";
import AdUnit from "@/components/AdUnit";
import type { SeoPlatformContent } from "@/content/types";
import { PlatformSeoSection, buildPlatformJsonLd } from "@/components/seo/PlatformSeoSection";
import {
  trackChatGenerate,
  trackExportDownload,
  trackOutboundTemplateClick,
} from "@/utils/analytics";

const exportFormatOptions: DropdownOption[] = [
  { value: "png", label: "PNG Image", badge: "HD" },
  { value: "webp", label: "WEBP Image", badge: "Web" },
  { value: "jpg", label: "JPG Image", badge: "Fast" },
  { value: "pdf", label: "PDF Document", badge: "Doc" },
];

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

export function ChatGeneratorPage({
  initialPlatform = "whatsapp",
  lockPlatform = false,
  heroTitle = "Chat Generator",
  heroDescription = "Create realistic chat mockups for WhatsApp, iMessage, Messenger, Instagram, Telegram, and Discord.",
  theme,
  seoContent,
  extraContent,
}: ChatGeneratorPageProps) {
  const [chatData, setChatData] = useState<ChatData>({
    id: "1",
    platform: initialPlatform,
    contactName: "Alex Morgan",
    contactAvatar: "/images/default-avatar.svg",
    contactStatus: "online",
    messages: [
      {
        id: "1",
        text: "Hey! Did you get a chance to check out the new design?",
        timestamp: "10:42 AM",
        sender: "them",
        status: "read",
      },
      {
        id: "2",
        text: "Yes, it looks amazing! Really love the clean aesthetic.",
        timestamp: "10:43 AM",
        sender: "me",
        status: "read",
      },
      {
        id: "3",
        text: "Great! Let's schedule a call tomorrow to discuss the final touches.",
        timestamp: "10:45 AM",
        sender: "them",
        status: "delivered",
      },
    ],
    deviceMode: "mobile",
    theme: "light",
  });

  useEffect(() => {
    setChatData((prev) => ({
      ...prev,
      platform: initialPlatform,
    }));
  }, [initialPlatform]);

  const activeTheme = theme || {
    pageGradient: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    heroGradient: "bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600",
    heroDescriptionColor: "text-white opacity-90",
  };

  const { success, error: toastError } = useToast();
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg' | 'jpg' | 'webp' | 'pdf'>('png');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [includeExif, setIncludeExif] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    await downloadComponentAsImage(
      "chat-screen-capture",
      `chat-${chatData.platform}-${Date.now()}`,
      { format: exportFormat, includeExif, isMobile: true }
    );
    trackExportDownload(`chat_${chatData.platform}`, exportFormat);
    const finalFormat = exportFormat.toUpperCase();
    success(`${finalFormat} downloaded successfully!${includeExif ? " (with EXIF metadata)" : ""}`);
    setTimeout(() => setIsDownloading(false), 1500);
  };

  const handleCopy = async () => {
    if (isCopying) return;
    setIsCopying(true);
    try {
      await copyComponentToClipboard("chat-screen-capture", { includeExif, isMobile: true });
      success(`Chat screenshot copied to clipboard!${includeExif ? " (with EXIF metadata)" : ""}`);
    } catch (err) {
      console.error("Failed to copy chat screenshot:", err);
      toastError("Failed to copy image to clipboard.");
    } finally {
      setIsCopying(false);
    }
  };

  const updateChatData = (updates: Partial<ChatData>) => {
    setChatData((prev) => ({ ...prev, ...updates }));
    if (updates.messages) {
      trackChatGenerate(chatData.platform);
    }
  };

  const chatDisplayName =
    chatData.platform === "imessage"
      ? "iMessage"
      : chatData.platform === "whatsapp"
        ? "WhatsApp"
        : chatData.platform === "twitter"
          ? "Twitter / X DM"
          : chatData.platform.charAt(0).toUpperCase() + chatData.platform.slice(1);

  const chatSchemas = lockPlatform
    ? seoContent
      ? buildPlatformJsonLd(seoContent)
      : [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: `${heroTitle} - ReviewCraft`,
          applicationCategory: "DesignApplication",
          operatingSystem: "Web",
          url: `https://www.fakereviewgenerator.com/chat/${initialPlatform}`,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: heroDescription,
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.fakereviewgenerator.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Chat Generators",
              item: "https://www.fakereviewgenerator.com/chat",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: chatDisplayName,
              item: `https://www.fakereviewgenerator.com/chat/${initialPlatform}`,
            },
          ],
        },
      ]
    : [];

  return (
    <div className={`min-h-screen ${activeTheme.pageGradient}`}>
      {chatSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {lockPlatform && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-1.5 text-xs sm:text-sm text-gray-600"
          >
            <Link href="/" className="hover:text-indigo-600 font-medium">
              Home
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link href="/chat" className="hover:text-indigo-600 font-medium">
              Chat Generators
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="font-semibold text-gray-900">{chatDisplayName}</span>
          </nav>
        )}

        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2 text-center text-xs text-amber-900">
          <strong>Mockups Only:</strong> Simulated chat UI screens run in your browser for design, demos, and creative storytelling - never fabricate evidence.
        </div>

        <div className="text-center mb-6">
          <div className={`relative overflow-hidden ${activeTheme.heroGradient} rounded-2xl p-6 sm:p-8 text-white shadow-xl`}>
            <div className="absolute inset-0 bg-slate-950/35 pointer-events-none" aria-hidden="true" />
            <div className="relative z-10">
              <h1 className="text-3xl sm:text-4xl font-bold mb-3 drop-shadow-sm">{heroTitle}</h1>
              <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto drop-shadow-sm">
                {heroDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
          {/* Left: Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Customize Chat</h2>
            <ChatForm
              chatData={chatData}
              onUpdate={updateChatData}
              showPlatformSelector={!lockPlatform}
            />
          </div>

          {/* Right: Preview */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 xl:sticky xl:top-20">
            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Preview</h2>
                <span className="text-xs font-medium text-gray-600">Live mobile capture</span>
              </div>

              {/* Export Options & Button - responsive across 390px, 768px, 1920px */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2.5">
                <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                  <CustomDropdown
                    value={exportFormat}
                    onChange={(val) => setExportFormat(val as any)}
                    options={exportFormatOptions}
                    ariaLabel="Export Format"
                  />

                  <label className="flex-1 sm:flex-initial flex items-center justify-center sm:justify-start gap-2 cursor-pointer bg-white border border-gray-300 hover:border-green-500/50 text-gray-800 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold select-none transition-all duration-200">
                    <input
                      type="checkbox"
                      checked={includeExif}
                      onChange={(e) => setIncludeExif(e.target.checked)}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 cursor-pointer"
                    />
                    <span className="font-semibold whitespace-nowrap text-gray-800">Add EXIF</span>
                  </label>
                </div>

                <div className="col-span-2 sm:col-span-1 flex items-center gap-2 sm:ml-auto">
                  <button
                    onClick={handleCopy}
                    disabled={isCopying}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 disabled:opacity-60 transition-colors shadow-sm text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    {isCopying ? <Loader2 size={15} className="animate-spin" /> : <Copy size={15} />}
                    {isCopying ? "Copying..." : "Copy"}
                  </button>

                  <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-60 transition-colors shadow-sm text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Download size={15} />
                    {isDownloading ? "Downloading..." : `Download ${exportFormat.toUpperCase()}`}
                  </button>
                </div>
              </div>
            </div>
            <ChatPreview chatData={chatData} />

            {/* Download Info */}
            <div className="mt-8 text-center text-xs text-gray-400 italic">
              <p>Note: Downloads may not include some background patterns due to browser restrictions.</p>
            </div>
          </div>
        </div>

        {/* Adsterra 4:1 Native Banner + Mid Banner */}
        <AdUnit variant="native" className="mt-10" />
        <AdUnit variant="banner-300x250" className="mt-6" />
        <AdUnit variant="banner-468x60" minViewportWidth={520} className="mt-4" />

        {/* Disclaimer */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex gap-3">
            <Shield className="text-yellow-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-yellow-900">Ethical Use Disclaimer</h3>
              <p className="text-yellow-800 text-sm mt-1">
                This tool is strictly for educational, creative, and professional design purposes.
                Do not use this to fabricate evidence, spread misinformation, or impersonate others.
                Always disclose that generated images are for illustrative purposes only.
              </p>
            </div>
          </div>
        </div>

        {lockPlatform && (
          <div className="mt-8 bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-base">Explore More Chat &amp; Review Mockups</h3>
              <p className="text-xs text-slate-300 mt-1">
                Compare messaging UI patterns or build matching review card mockups.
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
                href="/platform/testimonial"
                onClick={() => trackOutboundTemplateClick(`chat_${initialPlatform}`, "testimonial")}
                className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold transition-colors"
              >
                Testimonial Generator
              </Link>
              <Link
                href="/guides/review-mockups"
                onClick={() => trackOutboundTemplateClick(`chat_${initialPlatform}`, "review-mockups")}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
              >
                UI Mockup Guide
              </Link>
            </div>
          </div>
        )}

        {seoContent && <PlatformSeoSection content={seoContent} surface="light" />}

        {extraContent && (
          <div className="mt-16 border-t border-gray-200/80 pt-12">
            {extraContent}
          </div>
        )}
      </main>
    </div>
  );
}
