"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReviewData, Platform } from "@/types/review";
import { generateRandomReviewData } from "@/utils/dataGenerator";
import { ReviewPreview } from "@/components/ReviewPreview";
import { getDeviceConfig } from "@/config/devices";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { getPlatformEntry } from "@/config/platforms";
import { exportCanvasToFile, copyCanvasToClipboard } from "@/lib/screenshot-export/exportCanvas";
import { SharedEditorShell } from "@/components/studio-shell/SharedEditorShell";
import { PlatformCommandDialog } from "@/components/studio-shell/PlatformCommandDialog";
import { SimpleExportModal } from "@/components/studio-shell/SimpleExportModal";
import {
  DesignTabPanel,
  DeviceTabPanel,
  FieldLabel,
  MediaTabPanel,
  SettingsTabPanel,
} from "@/components/studio-shell/PlatformPropertyTabs";
import type { EditorTabId } from "@/components/studio-shell/tokens";
import type { ExportOptionsConfig, PresentationMode } from "@/types/editor";
import {
  Shield,
  Sparkles,
  Share2,
  Type,
  ChevronRight,
  BookOpen,
  Layers,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import {
  trackPageView,
  trackPlatformSwitch,
  trackGenerateReview,
  trackCustomizeReview,
  trackOutboundTemplateClick,
} from "@/utils/analytics";
import type { PlatformSeoContent } from "@/lib/platform-seo-data";
import { useToast } from "@/components/ui/Toast";
import AdUnit from "@/components/AdUnit";

interface ReviewGeneratorPageProps {
  initialPlatform?: Platform;
  lockPlatform?: boolean;
  pageViewName?: string;
  heroTitle?: string;
  heroDescription?: string;
  theme?: {
    pageGradient: string;
    heroGradient: string;
    heroDescriptionColor: string;
    tipsCard: string;
    tipsHeading: string;
    tipsText: string;
    tipsBullet: string;
    disclaimerCard: string;
    disclaimerHeading: string;
    disclaimerText: string;
    disclaimerIcon: string;
  };
  platformCategory?: "social" | "ecommerce" | "professional" | "entertainment" | "business";
  features?: string[];
  useCases?: string[];
  faqs?: { q: string; a: string }[];
  extraContent?: React.ReactNode;
  seoContent?: PlatformSeoContent;
}

const INDUSTRY_PRESETS: Record<
  string,
  { label: string; name: string; title: string; content: string; rating: number }
> = {
  restaurant: {
    label: "Restaurant",
    name: "Maya Lin",
    title: "Warm atmosphere and quick table service",
    content:
      "We stopped by on a Friday evening for wood-fired flatbreads and seasonal pasta. Service stayed attentive even during the dinner rush, and portions were generous for the price.",
    rating: 5,
  },
  saas: {
    label: "SaaS Product",
    name: "David Mercer",
    title: "Cut our weekly reporting time in half",
    content:
      "Our product ops team moved three manual spreadsheets into this workspace last quarter. Onboarding took less than 20 minutes and the Slack digest keeps stakeholders aligned.",
    rating: 5,
  },
  clinic: {
    label: "Dental / Clinic",
    name: "Rachel Bennett",
    title: "Clear pricing and zero waiting room delay",
    content:
      "Booked a morning checkup online and was seen right on time. The hygienist explained every step clearly and the upfront cost estimate matched the final invoice.",
    rating: 5,
  },
  longqa: {
    label: "Long Text QA",
    name: "Alexandria Montgomery-Hayes",
    title: "Testing multi-line headline wrapping across narrow mobile cards and tablet breakpoints",
    content:
      "This extended QA sample tests how long customer feedback behaves inside responsive review cards when a reviewer writes several detailed sentences about onboarding, shipping speed, packaging durability, customer support follow-up, and dark-mode contrast without breaking layout containers or overflowing horizontal boundaries.",
    rating: 4,
  },
};

export function ReviewGeneratorPage({
  initialPlatform = "reddit",
  lockPlatform = false,
  pageViewName = "home_review_generator",
  heroTitle = "Create Review & Social Proof UI Mockups in Seconds",
  heroDescription = "Design realistic interface prototypes for presentations, product demos, landing pages, usability testing, and  projects - without representing simulated content as genuine customer feedback.",
  theme,
  platformCategory,
  features,
  useCases,
  faqs,
  extraContent,
  seoContent,
}: ReviewGeneratorPageProps) {
  const router = useRouter();
  const { success, error: toastError } = useToast();
  const [largeTextMode, setLargeTextMode] = useState(false);
  const [deviceId, setDeviceId] = useState<string>("tablet");
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [presentationMode, setPresentationMode] = useState<PresentationMode>("device-framed");
  const [activeTab, setActiveTab] = useState<EditorTabId>("content");
  const [commandOpen, setCommandOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [past, setPast] = useState<ReviewData[]>([]);
  const [future, setFuture] = useState<ReviewData[]>([]);

  const [reviewData, setReviewData] = useState<ReviewData>({
    id: "initial-review-1",
    name: "Alex Vance",
    username: "alexvance",
    avatar: "/images/default-avatar.svg",
    gender: "random",
    platform: initialPlatform,
    title: "Outstanding design and build quality",
    content:
      "The review mockup generator works seamlessly for prototyping product landing pages and client feedback presentations.",
    rating: 5,
    date: new Date("2026-11-26T14:30:00Z"),
    likes: 42,
    replies: 7,
    shares: 3,
    verified: true,
    deviceViewMode: "desktop",
    facebookContentType: "post",
    facebookViewMode: "desktop",
    appstoreTemplate: "editorial",
  });

  const previousPlatformRef = useRef<Platform>(initialPlatform);
  const lastCustomizeTrackRef = useRef<Record<string, number>>({});

  // Hydrate shareable state from URL query params if present
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const updates: Partial<ReviewData> = {};

    const p = params.get("p") as Platform | null;
    if (!lockPlatform && p) updates.platform = p;
    const n = params.get("n");
    if (n) updates.name = n;
    const t = params.get("t");
    if (t !== null) updates.title = t;
    const c = params.get("c");
    if (c) updates.content = c;
    const r = Number(params.get("r"));
    if (r >= 1 && r <= 5) updates.rating = r;
    const m = params.get("m");
    if (m === "mobile" || m === "desktop") updates.deviceViewMode = m;

    if (Object.keys(updates).length > 0) {
      setReviewData((prev) => ({ ...prev, ...updates }));
    }
  }, [lockPlatform]);

  const generateCompleteRandomReview = async () => {
    const randomData = await generateRandomReviewData(reviewData.platform);
    const nextRating = randomData.rating ?? reviewData.rating;
    setReviewData((prev) => ({ ...prev, ...randomData }));
    trackGenerateReview(
      reviewData.platform,
      nextRating,
      reviewData.deviceViewMode || "desktop"
    );
  };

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

  const updateReviewData = (updates: Partial<ReviewData>) => {
    setPast((p) => [...p.slice(-15), reviewData]);
    setFuture([]);
    setReviewData((prev) => ({ ...prev, ...updates }));

    // Track customized fields (debounced per field to avoid flooding GA4 on keystrokes)
    const now = Date.now();
    Object.keys(updates).forEach((field) => {
      if (field === "platform") return;
      const lastSent = lastCustomizeTrackRef.current[field] || 0;
      if (now - lastSent > 2500) {
        lastCustomizeTrackRef.current[field] = now;
        trackCustomizeReview(reviewData.platform, field);
      }
    });
  };

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [reviewData, ...f]);
    setPast((p) => p.slice(0, -1));
    setReviewData(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, reviewData]);
    setFuture((f) => f.slice(1));
    setReviewData(next);
  };

  const handleExportFile = async (config: ExportOptionsConfig & { fileName: string }) => {
    try {
      await exportCanvasToFile({
        elementId: "review-preview",
        fileName: config.fileName,
        format: config.format,
        pixelRatio: config.pixelRatio,
        quality: config.quality,
        transparentBackground: config.transparentBackground,
        customWidth: config.customWidth,
        customHeight: config.customHeight,
        disclosureMode: config.disclosureMode,
        includeExif: config.includeExif,
        isMobile: (reviewData.deviceViewMode || "desktop") === "mobile",
      });
      success(`Downloaded ${config.format.toUpperCase()} mockup cleanly!`);
    } catch {
      toastError("Failed to export review screenshot.");
    }
  };

  const handleCopyPng = async () => {
    const ok = await copyCanvasToClipboard("review-preview", {
      isMobile: (reviewData.deviceViewMode || "desktop") === "mobile",
      pixelRatio: 2,
    });
    if (ok) success("Copied mockup PNG to clipboard!");
    else toastError("Clipboard access denied.");
  };

  const currentDevice = getDeviceConfig(deviceId);
  const currentTokens = getPlatformTokens(reviewData.platform);
  const currentEntry = getPlatformEntry(reviewData.platform);

  const renderTabPanel = (tab: EditorTabId) => {
    if (tab === "design") {
      return (
        <DesignTabPanel
          theme={previewTheme}
          showStatusBar={false}
          onThemeChange={setPreviewTheme}
          extraDesignControls={
            <label className="flex items-center justify-between text-sm text-[#111827] cursor-pointer">
              <span>Large Text QA (+15%)</span>
              <input
                type="checkbox"
                checked={largeTextMode}
                onChange={(e) => setLargeTextMode(e.target.checked)}
                className="w-4 h-4 rounded border-[#E2E8F0] text-[#059669]"
              />
            </label>
          }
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
            const dev = getDeviceConfig(id);
            updateReviewData({ deviceViewMode: dev.category === "desktop" ? "desktop" : "mobile" });
          }}
          onPresentationModeChange={setPresentationMode}
        />
      );
    }
    if (tab === "media") {
      return (
        <MediaTabPanel
          avatarUrl={reviewData.avatar}
          attachmentUrl={reviewData.images?.[0] || ""}
          onAvatarChange={(url) => updateReviewData({ avatar: url })}
          onAttachmentChange={(url) => updateReviewData({ images: url ? [url] : [] })}
          onGenerateRandomAvatar={() =>
            updateReviewData({
              avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${Math.floor(Math.random() * 999)}`,
            })
          }
        />
      );
    }
    if (tab === "settings") {
      return (
        <SettingsTabPanel
          verifiedFlag={reviewData.verified}
          onVerifiedFlagChange={(val) => updateReviewData({ verified: val })}
          onReset={generateCompleteRandomReview}
        />
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#64748B]">Fill with fictional sample</span>
          <button
            type="button"
            onClick={generateCompleteRandomReview}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] hover:underline"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Randomize</span>
          </button>
        </div>

        <div>
          <FieldLabel htmlFor="rev-author-name">Reviewer / Author Name</FieldLabel>
          <input
            id="rev-author-name"
            type="text"
            value={reviewData.name}
            onChange={(e) => updateReviewData({ name: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        <div>
          <FieldLabel htmlFor="rev-username">Username / Role</FieldLabel>
          <input
            id="rev-username"
            type="text"
            value={reviewData.username}
            onChange={(e) => updateReviewData({ username: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        {currentEntry?.hasRatings !== false && (
          <div>
            <div className="flex justify-between text-[13px] font-medium text-[#111827] mb-1.5">
              <span>Rating</span>
              <span>{reviewData.rating} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={reviewData.rating}
              onChange={(e) => updateReviewData({ rating: Number(e.target.value) })}
              className="w-full accent-[#059669]"
            />
          </div>
        )}

        <div>
          <FieldLabel htmlFor="rev-title">Headline / Title</FieldLabel>
          <input
            id="rev-title"
            type="text"
            value={reviewData.title}
            onChange={(e) => updateReviewData({ title: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        <div>
          <FieldLabel htmlFor="rev-body">Review / Post Body</FieldLabel>
          <textarea
            id="rev-body"
            rows={4}
            value={reviewData.content}
            onChange={(e) => updateReviewData({ content: e.target.value })}
            className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-[#E2E8F0] pt-3">
          <div>
            <FieldLabel htmlFor="rev-likes">Likes</FieldLabel>
            <input
              id="rev-likes"
              type="number"
              min={0}
              value={reviewData.likes}
              onChange={(e) => updateReviewData({ likes: Number(e.target.value) || 0 })}
              className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#111827]"
            />
          </div>
          <div>
            <FieldLabel htmlFor="rev-replies">Replies</FieldLabel>
            <input
              id="rev-replies"
              type="number"
              min={0}
              value={reviewData.replies}
              onChange={(e) => updateReviewData({ replies: Number(e.target.value) || 0 })}
              className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#111827]"
            />
          </div>
          <div>
            <FieldLabel htmlFor="rev-shares">Shares</FieldLabel>
            <input
              id="rev-shares"
              type="number"
              min={0}
              value={reviewData.shares}
              onChange={(e) => updateReviewData({ shares: Number(e.target.value) || 0 })}
              className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#111827]"
            />
          </div>
        </div>
      </div>
    );
  };

  const applyPreset = (presetKey: keyof typeof INDUSTRY_PRESETS) => {
    const preset = INDUSTRY_PRESETS[presetKey];
    if (!preset) return;
    setReviewData((prev) => ({
      ...prev,
      name: preset.name,
      username: preset.name.toLowerCase().replace(/[^a-z0-9]/g, ""),
      title: preset.title,
      content: preset.content,
      rating: preset.rating,
    }));
    trackGenerateReview(
      reviewData.platform,
      preset.rating,
      reviewData.deviceViewMode || "desktop"
    );
    success(`Loaded ${preset.label} mockup example`);
  };

  const handleCopyShareLink = async () => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("p", reviewData.platform);
    url.searchParams.set("n", reviewData.name);
    url.searchParams.set("r", String(reviewData.rating));
    url.searchParams.set("t", reviewData.title);
    url.searchParams.set("c", reviewData.content.slice(0, 220));
    url.searchParams.set("m", reviewData.deviceViewMode || "desktop");

    try {
      await navigator.clipboard.writeText(url.toString());
      success("Shareable preset link copied to clipboard!");
    } catch {
      success("Preset URL updated in address bar.");
      window.history.replaceState({}, "", url.toString());
    }
  };

  useEffect(() => {
    trackPageView(pageViewName);
  }, [pageViewName]);

  useEffect(() => {
    if (previousPlatformRef.current !== reviewData.platform) {
      trackPlatformSwitch(previousPlatformRef.current, reviewData.platform);
      previousPlatformRef.current = reviewData.platform;
      generateCompleteRandomReview();
    }
  }, [reviewData.platform]);

  const activeTheme = theme || {
    pageGradient: "bg-[#F8FAFC]",
    heroGradient: "bg-gradient-to-r from-[#6366F1] to-[#4F46E5]",
    heroDescriptionColor: "text-indigo-50",
    tipsCard: "bg-indigo-50/70 border border-indigo-200/80",
    tipsHeading: "text-indigo-950",
    tipsText: "text-indigo-900",
    tipsBullet: "text-indigo-600",
    disclaimerCard: "bg-yellow-50 border border-yellow-200",
    disclaimerHeading: "text-yellow-900",
    disclaimerText: "text-yellow-800",
    disclaimerIcon: "text-yellow-600",
  };

  const canonicalPath = seoContent ? `/platform/${seoContent.slug}` : "/";
  const canonicalUrl = `https://www.fakereviewgenerator.com${canonicalPath}`;
  const effectiveFaqs = seoContent?.faqs || faqs || [];

  // Structured data for platform pages (SoftwareApplication, BreadcrumbList, HowTo, FAQPage)
  const platformSchemas = seoContent
    ? [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `${seoContent.displayName} Review Mockup Generator - ReviewCraft`,
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: seoContent.seoDescription,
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
            name: "Platforms",
            item: "https://www.fakereviewgenerator.com/#platforms",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: seoContent.displayName,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `How to Create a ${seoContent.displayName} Review Mockup`,
        description: seoContent.definition,
        step: seoContent.howToSteps.map((step, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: step.name,
          text: step.text,
        })),
      },
      ...(effectiveFaqs.length > 0
        ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: effectiveFaqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          },
        ]
        : []),
    ]
    : [];

  return (
    <div className={`min-h-screen ${activeTheme.pageGradient}`}>
      {platformSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main id="generator-top" className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Visible Breadcrumbs on Platform Pages */}
        {seoContent && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-600"
          >
            <Link href="/" className="hover:text-indigo-600 font-medium">
              Home
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link href="/#platforms" className="hover:text-indigo-600 font-medium">
              Platforms
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="font-semibold text-gray-900">
              {seoContent.displayName}
            </span>
          </nav>
        )}

        {/* Short above-the-fold Responsible-Use Notice on Platform Pages */}
        {seoContent && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2 text-center text-xs text-amber-900">
            <strong>Mockups Only:</strong> Generates fictional {seoContent.displayName}-style UI screenshots in your browser for design, demos, and testing - never post to live listings.
          </div>
        )}

        <div className="text-center mb-4 sm:mb-6">
          <div
            className={`relative overflow-hidden ${activeTheme.heroGradient} rounded-lg sm:rounded-xl p-4 sm:p-6 lg:p-8 text-white mb-4 shadow-md`}
          >
            {/* Dark contrast scrim ensures readable text over bright brand gradients */}
            <div
              className={`absolute inset-0 pointer-events-none ${theme ? "bg-slate-950/40" : "bg-slate-950/15"}`}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 lg:mb-4 leading-tight drop-shadow-sm">
                {seoContent ? seoContent.h1 : heroTitle}
              </h1>
              <p
                className="text-sm sm:text-base lg:text-lg text-white/95 max-w-3xl mx-auto leading-relaxed px-2 sm:px-0 drop-shadow-sm"
              >
                {seoContent ? seoContent.definition : heroDescription}
              </p>
            </div>
          </div>

          {/* Quick Presets, Accessibility QA & Shareable Preset Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200/80 rounded-xl px-3 py-2.5 shadow-sm">
            <span className="text-xs font-semibold text-gray-600 flex items-center gap-1 mr-1">
              <Sparkles size={13} className="text-indigo-600" />
              Load Example:
            </span>
            {Object.entries(INDUSTRY_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 hover:bg-indigo-50 hover:text-indigo-700 text-gray-700 border border-gray-200 transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setLargeTextMode((prev) => !prev)}
              aria-pressed={largeTextMode}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${largeTextMode
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
            >
              <Type size={12} />
              Large Text QA
            </button>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Share2 size={12} />
              Share Preset
            </button>
          </div>
        </div>

        {/* Unified Preview-First Emerald Workspace */}
        <div className="rounded-xl overflow-hidden border border-[#E2E8F0] shadow-xs bg-white mb-8">
          <SharedEditorShell
            platformId={reviewData.platform}
            platformName={seoContent?.displayName || currentEntry?.name || reviewData.platform}
            templateLabel="UI Mockup"
            tokens={currentTokens}
            deviceId={deviceId}
            theme={previewTheme}
            presentationMode={presentationMode}
            showStatusBar={false}
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            viewportId="review-viewport-shell"
            activeTab={activeTab}
            onActiveTabChange={setActiveTab}
            onOpenPlatformSwitcher={() => setCommandOpen(true)}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onReset={generateCompleteRandomReview}
            onOpenExport={() => setExportOpen(true)}
            onDeviceChange={(id) => {
              setDeviceId(id);
              const dev = getDeviceConfig(id);
              updateReviewData({ deviceViewMode: dev.category === "desktop" ? "desktop" : "mobile" });
            }}
            onThemeChange={setPreviewTheme}
            onPresentationModeChange={setPresentationMode}
            renderTabPanel={renderTabPanel}
            readyAttr={hydrated}
          >
            <div className="p-4 sm:p-6 pt-6 flex-1 flex items-start justify-center">
              <ReviewPreview
                reviewData={reviewData}
                onRefresh={generateCompleteRandomReview}
                largeTextMode={largeTextMode}
                hideControls
              />
            </div>
          </SharedEditorShell>
        </div>

        <PlatformCommandDialog
          open={commandOpen}
          currentPlatformId={reviewData.platform}
          hasUnsavedChanges={past.length > 0}
          onClose={() => setCommandOpen(false)}
          onSelectPlatform={(entry) => {
            if (!lockPlatform && entry.kind === "review") {
              updateReviewData({ platform: entry.id as Platform });
            } else {
              router.push(entry.route);
            }
          }}
        />

        <SimpleExportModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          exportElementId="review-preview"
          device={currentDevice}
          defaultFileName={`reviewcraft-${reviewData.platform}-mockup`}
          platformName={seoContent?.displayName || currentEntry?.name || reviewData.platform}
          onExport={handleExportFile}
          onCopyPng={handleCopyPng}
        />

        {/* Below-the-Fold Adsterra Units */}
        <AdUnit variant="banner" />
        <AdUnit variant="banner-300x250" className="mt-4" />

        {/* Adsterra 4:1 Native Banner */}
        <AdUnit variant="native" className="mt-8" />

        {/* Section 11/12 Structured Unique Content for Platform Pages */}
        {seoContent && (
          <div className="mt-12 space-y-12">
            {/* Anatomy Section */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-3">
                Anatomy of a {seoContent.displayName} Review Card
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {seoContent.anatomyIntro}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {seoContent.anatomyParts.map((part) => (
                  <div
                    key={part.element}
                    className="rounded-xl border border-gray-200 bg-gray-50/70 p-4"
                  >
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">
                      {part.element}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 leading-relaxed">
                      {part.realRole}
                    </p>
                    <p className="text-xs font-medium text-indigo-700 bg-indigo-50 rounded-lg px-2.5 py-1.5">
                      Generator control: {part.control}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Design Use Cases */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-6">
                Design Use Cases for {seoContent.displayName} Mockups
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {seoContent.detailedUseCases.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-gray-100 bg-slate-50 p-5"
                  >
                    <h3 className="font-bold text-gray-900 text-base mb-2 flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4-Step How-To */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-6">
                How to Create a {seoContent.displayName} Review Mockup
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {seoContent.howToSteps.map((step, idx) => (
                  <div
                    key={step.name}
                    className="rounded-xl border border-gray-200 bg-gray-50/60 p-5"
                  >
                    <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center mb-3">
                      {idx + 1}
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
                      {step.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Examples Gallery with Descriptive Alt Text & Filenames */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-950">
                    {seoContent.displayName} Review Screenshot Mockup Examples
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Preview common {seoContent.displayName} mockup scenarios and load any pattern directly into the editor above.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {seoContent.examples.map((ex) => (
                  <figure
                    key={ex.filename}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                          {ex.context}
                        </span>
                        <span className="text-xs font-bold text-amber-500">
                          {"★".repeat(ex.rating)}
                          {"☆".repeat(5 - ex.rating)}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-2">
                        {ex.title}
                      </h3>
                      <blockquote className="text-xs sm:text-sm text-gray-700 bg-white border border-gray-200 rounded-lg p-3 mb-3 leading-relaxed">
                        &ldquo;{ex.quote}&rdquo;
                        <footer className="mt-2 text-[11px] font-semibold text-gray-500">
                          - {ex.reviewer} ({seoContent.displayName}-style mockup)
                        </footer>
                      </blockquote>
                    </div>
                    <figcaption className="space-y-2 pt-2 border-t border-gray-200/80">
                      <p className="text-[11px] text-gray-500" aria-label={ex.alt}>
                        {ex.alt}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <code className="text-[10px] text-gray-500 truncate">
                          {ex.filename}
                        </code>
                        <button
                          type="button"
                          onClick={() => {
                            updateReviewData({
                              name: ex.reviewer,
                              title: ex.title,
                              content: ex.quote,
                              rating: ex.rating,
                            });
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 shrink-0 cursor-pointer"
                        >
                          Use Example ↑
                        </button>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            {/* Unique Platform FAQs (All Visible in DOM) */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-950 mb-6 text-center">
                {seoContent.displayName} Review Mockup FAQs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {seoContent.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-gray-100 bg-gray-50/70 p-5"
                  >
                    <h3 className="font-bold text-gray-900 text-base mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Internal Linking: 2 Sibling Platforms + 1 Guide + Testimonial Hub */}
            <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-2">
                Related Mockup Templates &amp; Design Guides
              </h2>
              <p className="text-sm text-slate-300 mb-5">
                Explore sibling review layouts, our custom testimonial wall tool, and UX guidelines for responsible social proof.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {seoContent.siblings.map((sibling) => (
                  <Link
                    key={sibling}
                    href={`/platform/${sibling === "generic5star" ? "generic-5-star" : sibling === "generic1star" ? "generic-1-star" : sibling}`}
                    onClick={() =>
                      trackOutboundTemplateClick(
                        `platform_${seoContent.slug}`,
                        sibling
                      )
                    }
                    className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-3 text-sm font-semibold transition-colors"
                  >
                    <span className="capitalize">{sibling} Review Mockup</span>
                    <ChevronRight size={15} className="text-indigo-300" />
                  </Link>
                ))}
                <Link
                  href="/platform/testimonial"
                  onClick={() =>
                    trackOutboundTemplateClick(
                      `platform_${seoContent.slug}`,
                      "testimonial"
                    )
                  }
                  className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-3 text-sm font-semibold transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Layers size={15} className="text-emerald-300" />
                    Testimonial Hub
                  </span>
                  <ChevronRight size={15} className="text-indigo-300" />
                </Link>
                <Link
                  href={`/guides/${seoContent.guide.slug}`}
                  onClick={() =>
                    trackOutboundTemplateClick(
                      `platform_${seoContent.slug}`,
                      seoContent.guide.slug
                    )
                  }
                  className="flex items-center justify-between rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-3 text-sm font-semibold transition-colors"
                >
                  <span className="flex items-center gap-2 truncate">
                    <BookOpen size={15} className="shrink-0" />
                    <span className="truncate">{seoContent.guide.title}</span>
                  </span>
                  <ChevronRight size={15} className="shrink-0" />
                </Link>
              </div>
            </section>
          </div>
        )}

        <div
          className={`mt-8 sm:mt-10 lg:mt-12 ${activeTheme.disclaimerCard} rounded-lg sm:rounded-lg p-3 sm:p-4 lg:p-6`}
        >
          <div className="flex items-start gap-2 sm:gap-3">
            <Shield
              className={`${activeTheme.disclaimerIcon} mt-1 flex-shrink-0`}
              size={16}
            />
            <div className="min-w-0">
              <h3
                className={`font-semibold ${activeTheme.disclaimerHeading} mb-1 sm:mb-2 text-sm sm:text-base`}
              >
                Important Disclaimer
              </h3>
              <p
                className={`${activeTheme.disclaimerText} text-xs sm:text-sm leading-relaxed`}
              >
                ReviewCraft is an independent visual prototyping tool and is not
                affiliated with, sponsored by, or endorsed by Google, Amazon,
                Meta, Trustpilot, Yelp, Apple, or any platform shown in its
                templates. Generated screenshots are fictional design assets for
                mockups, prototypes, presentations, testing, and education -
                never post simulated reviews to live listings or represent them
                as genuine customer feedback.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic SEO Content Sections (legacy fallback if seoContent not passed) */}
        {!seoContent && (features || useCases || faqs) && (
          <div className="mt-12 sm:mt-16 lg:mt-24 space-y-12 sm:space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {features && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className="p-2 bg-indigo-50 rounded-lg text-indigo-600">✨</span>
                    Key Features
                  </h2>
                  <ul className="space-y-4">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {useCases && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600">🚀</span>
                    Best Use Cases
                  </h2>
                  <ul className="space-y-4">
                    {useCases.map((useCase, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span className="leading-relaxed">{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {faqs && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                  Frequently Asked Questions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  {faqs.map((faq, i) => (
                    <div key={i} className="space-y-3">
                      <h3 className="font-bold text-gray-900 text-lg leading-snug">
                        {faq.q}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {extraContent && (
          <div className="mt-12 sm:mt-16 lg:mt-24 border-t border-gray-200/50 pt-8 sm:pt-12">
            {extraContent}
          </div>
        )}
      </main>
    </div>
  );
}
