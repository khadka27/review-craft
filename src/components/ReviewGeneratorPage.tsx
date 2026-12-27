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
  trackEditorStart,
  trackSampleLoaded,
  trackExportDownload,
} from "@/utils/analytics";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";
import { adaptReviewSeoContent } from "@/lib/platform-content-adapter";
import { PlatformContent } from "@/components/platform-content/PlatformContent";
import type { PlatformSeoContent } from "@/lib/platform-seo-data";
import { useToast } from "@/components/ui/Toast";

export interface EditorUiLabels {
  fillSample?: string;
  randomize?: string;
  authorName?: string;
  usernameRole?: string;
  rating?: string;
  headlineTitle?: string;
  bodyLabel?: string;
  likes?: string;
  replies?: string;
  shares?: string;
  loadExample?: string;
  largeTextQa?: string;
  sharePreset?: string;
  templateBadge?: string;
}

interface ReviewGeneratorPageProps {
  initialPlatform?: Platform;
  lockPlatform?: boolean;
  hideHero?: boolean;
  containerMaxWidthClass?: string;
  pageViewName?: string;
  heroTitle?: string;
  heroDescription?: string;
  initialReviewData?: Partial<ReviewData>;
  draftStorageKey?: string;
  localeCode?: string;
  uiLabels?: EditorUiLabels;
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
  hideHero = false,
  containerMaxWidthClass = "max-w-7xl",
  pageViewName = "home_review_generator",
  heroTitle = "Create Review & Social Proof UI Mockups in Seconds",
  heroDescription = "Design realistic interface prototypes for presentations, product demos, landing pages, usability testing, and creative projects - without representing simulated content as genuine customer feedback.",
  initialReviewData,
  draftStorageKey,
  localeCode = "en",
  uiLabels,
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

  const baseInitialState: ReviewData = {
    id: initialReviewData?.id || "initial-review-1",
    name: initialReviewData?.name || "Alex Vance",
    username: initialReviewData?.username || "alexvance",
    avatar: initialReviewData?.avatar ?? "/images/default-avatar.svg",
    gender: initialReviewData?.gender || "random",
    platform: initialPlatform,
    title:
      initialReviewData?.title !== undefined
        ? initialReviewData.title
        : "Outstanding design and build quality",
    content:
      initialReviewData?.content ||
      "The review mockup generator works seamlessly for prototyping product landing pages and client feedback presentations.",
    rating: initialReviewData?.rating ?? 5,
    date: initialReviewData?.date || new Date("2026-11-26T14:30:00Z"),
    likes: initialReviewData?.likes ?? 42,
    replies: initialReviewData?.replies ?? 7,
    shares: initialReviewData?.shares ?? 3,
    verified: initialReviewData?.verified ?? true,
    deviceViewMode: initialReviewData?.deviceViewMode || "desktop",
    facebookContentType: "post",
    facebookViewMode: "desktop",
    appstoreTemplate: "editorial",
  };

  const [reviewData, setReviewData] = useState<ReviewData>(baseInitialState);

  const previousPlatformRef = useRef<Platform>(initialPlatform);
  const hasUserEditedRef = useRef(false);
  const lastCustomizeTrackRef = useRef<Record<string, number>>({});

  // Hydrate URL query parameters first, otherwise restore saved draft without overwriting user presets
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
      return;
    }

    if (draftStorageKey) {
      try {
        const saved = window.localStorage.getItem(draftStorageKey);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<ReviewData> & { date?: string };
          setReviewData((prev) => ({
            ...prev,
            ...parsed,
            platform: lockPlatform ? initialPlatform : (parsed.platform ?? prev.platform),
            date: parsed.date ? new Date(parsed.date) : prev.date,
          }));
        }
      } catch {
        // Ignore corrupted draft data cleanly
      }
    }
  }, [lockPlatform, draftStorageKey, initialPlatform]);

  // Persist drafts only after a real user edit so default samples stay clean on initial visit
  useEffect(() => {
    if (!draftStorageKey || !hasUserEditedRef.current || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(draftStorageKey, JSON.stringify(reviewData));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [draftStorageKey, reviewData]);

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
    if (!hasUserEditedRef.current) {
      hasUserEditedRef.current = true;
      trackEditorStart(reviewData.platform, localeCode);
    }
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
      trackExportDownload(reviewData.platform, config.format, localeCode);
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
          <span className="text-xs text-[#64748B]">
            {uiLabels?.fillSample || "Fill with fictional sample"}
          </span>
          <button
            type="button"
            onClick={generateCompleteRandomReview}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] hover:underline"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{uiLabels?.randomize || "Randomize"}</span>
          </button>
        </div>

        <div>
          <FieldLabel htmlFor="rev-author-name">
            {uiLabels?.authorName || "Reviewer / Author Name"}
          </FieldLabel>
          <input
            id="rev-author-name"
            type="text"
            value={reviewData.name}
            onChange={(e) => updateReviewData({ name: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        <div>
          <FieldLabel htmlFor="rev-username">
            {uiLabels?.usernameRole || "Username / Role"}
          </FieldLabel>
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
              <span>{uiLabels?.rating || "Rating"}</span>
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
          <FieldLabel htmlFor="rev-title">
            {uiLabels?.headlineTitle || "Headline / Title"}
          </FieldLabel>
          <input
            id="rev-title"
            type="text"
            value={reviewData.title}
            onChange={(e) => updateReviewData({ title: e.target.value })}
            className="w-full h-11 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>

        <div>
          <FieldLabel htmlFor="rev-body">
            {uiLabels?.bodyLabel || "Review / Post Body"}
          </FieldLabel>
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
            <FieldLabel htmlFor="rev-likes">{uiLabels?.likes || "Likes"}</FieldLabel>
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
            <FieldLabel htmlFor="rev-replies">{uiLabels?.replies || "Replies"}</FieldLabel>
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
            <FieldLabel htmlFor="rev-shares">{uiLabels?.shares || "Shares"}</FieldLabel>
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
    hasUserEditedRef.current = true;
    setReviewData((prev) => ({
      ...prev,
      name: preset.name,
      username: preset.name.toLowerCase().replace(/[^a-z0-9]/g, ""),
      title: preset.title,
      content: preset.content,
      rating: preset.rating,
    }));
    trackSampleLoaded(reviewData.platform, String(presetKey), localeCode);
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
  const canonicalUrl = buildCanonicalUrl(canonicalPath);

  // Structured data for platform pages (SoftwareApplication, BreadcrumbList)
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
            item: buildCanonicalUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Platforms",
            item: buildCanonicalUrl("/platforms"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: seoContent.displayName,
            item: canonicalUrl,
          },
        ],
      },
    ]
    : [];

  return (
    <div className={hideHero ? "bg-white text-[#18181B]" : "min-h-screen bg-white text-[#18181B]"}>
      {platformSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
        />
      ))}

      <main
        id="generator-top"
        className={`w-full ${containerMaxWidthClass} mx-auto ${
          hideHero
            ? "px-3 sm:px-6 lg:px-10 pt-2 pb-6 sm:pt-4 sm:pb-10"
            : "px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8"
        }`}
      >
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

        {/* Legacy Hero Card (omitted when homepage provides typography-first HomeHero) */}
        {!hideHero && (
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
          </div>
        )}

        <div className="mb-4 sm:mb-5">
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
            fitContentFrame
            cardMaxWidth={760}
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
            <div className="p-3 sm:p-5 flex-1 flex items-center justify-center">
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

        {/* Legacy / Homepage Extra Content (only rendered when seoContent is absent) */}
        {!seoContent && extraContent && (
          <div className="mt-12 sm:mt-16 border-t border-gray-200/50 pt-8 sm:pt-12">
            {extraContent}
          </div>
        )}
      </main>

      {/* Redesigned Editorial Platform Content System below generator */}
      {seoContent && (
        <PlatformContent
          content={adaptReviewSeoContent(seoContent)}
          onFocusControl={(tab) => {
            setActiveTab(tab);
            document.getElementById("generator-top")?.scrollIntoView({ behavior: "smooth" });
          }}
          onApplyExample={(payload) => {
            updateReviewData({
              ...(payload.name ? { name: payload.name } : {}),
              ...(payload.title ? { title: payload.title } : {}),
              ...(payload.content ? { content: payload.content } : {}),
              ...(typeof payload.rating === "number" ? { rating: payload.rating } : {}),
            });
          }}
        />
      )}
    </div>
  );
}
