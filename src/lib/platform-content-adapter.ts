import type { PlatformSeoContent } from "@/lib/platform-seo-data";
import type { SeoPlatformContent } from "@/content/types";
import { getPlatformEntry, PLATFORM_REGISTRY } from "@/config/platforms";
import { BLOG_POSTS } from "@/lib/blog-data";
import { GUIDES } from "@/lib/guides-data";

export type PlatformVisualVariant =
  | "ecommerce"
  | "review"
  | "messaging"
  | "social"
  | "software"
  | "travel"
  | "entertainment"
  | "payment"
  | "invoice"
  | "generic";

export interface NormalizedAnatomyPart {
  id: number;
  element: string;
  realRole: string;
  focusTab?: "content" | "design" | "device" | "media" | "settings";
  linkLabel?: string;
}

export interface NormalizedFeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  span: "wide" | "normal";
}

export interface NormalizedExampleItem {
  title: string;
  context: string;
  label: string;
  rating?: number;
  author?: string;
  quoteOrLines: string[];
  note: string;
  categoryBucket: "all" | "standard" | "qa";
  applyPayload?: {
    name?: string;
    title?: string;
    content?: string;
    rating?: number;
  };
}

export interface NormalizedRelatedArticle {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  coverImage?: string;
}

export interface NormalizedPlatformContent {
  platformId: string;
  slug: string;
  displayName: string;
  categoryLabel: string;
  variant: PlatformVisualVariant;
  accentHex: string;
  introEyebrow: string;
  introHeading: string;
  introParagraphs: string[];
  anatomyHeading: string;
  anatomyIntro: string;
  anatomyParts: NormalizedAnatomyPart[];
  howToSteps: { number: string; name: string; text: string }[];
  features: NormalizedFeatureItem[];
  useCases: { title: string; description: string }[];
  examples: NormalizedExampleItem[];
  capabilities: {
    supportsLight: boolean;
    supportsDark: boolean;
    supportsMedia: boolean;
    supportsRatings: boolean;
    supportsMobile: boolean;
    supportsTablet: boolean;
    supportsDesktop: boolean;
    formats: string[];
    resolutions: string;
  };
  educationalSection?: {
    heading: string;
    paragraphs: string[];
    guidanceTitle: string;
    guidancePoints: string[];
    table?: {
      caption: string;
      headers: string[];
      rows: string[][];
    };
  };
  relatedTools: { name: string; href: string; summary: string; badge?: string }[];
  relatedArticles: NormalizedRelatedArticle[];
  faqs: { q: string; a: string }[];
}

const ACCENT_MAP: Record<string, string> = {
  amazon: "#FF9900",
  shopify: "#95BF47",
  walmart: "#0071CE",
  ebay: "#E53238",
  etsy: "#F1641E",
  google: "#4285F4",
  "google-au": "#4285F4",
  trustpilot: "#00B67A",
  yelp: "#D32323",
  messenger: "#0084FF",
  "chat-messenger": "#0084FF",
  whatsapp: "#25D366",
  "chat-whatsapp": "#25D366",
  discord: "#5865F2",
  "chat-discord": "#5865F2",
  instagram: "#E1306C",
  "chat-instagram": "#E1306C",
  telegram: "#229ED9",
  "chat-telegram": "#229ED9",
  twitter: "#0F1419",
  "chat-twitter": "#0F1419",
  imessage: "#34C759",
  "chat-imessage": "#34C759",
  facebook: "#1877F2",
  youtube: "#FF0000",
  reddit: "#FF4500",
  linkedin: "#0A66C2",
  tiktok: "#FE2C55",
  airbnb: "#FF5A5F",
  tripadvisor: "#34E0A1",
  booking: "#003580",
  g2: "#FF492C",
  capterra: "#0069FF",
  phonepe: "#5F259F",
  phonepay: "#5F259F",
  payid: "#0D9488",
  cashapp: "#00D632",
};

function inferVariant(slug: string, kindHint?: string): PlatformVisualVariant {
  if (kindHint === "messaging") return "messaging";
  if (kindHint === "financial-education") return "payment";
  if (kindHint === "invoice") return "invoice";
  if (["amazon", "shopify", "walmart", "ebay", "etsy", "bestbuy", "aliexpress", "alibaba", "flipkart", "daraz", "taobao", "jd", "ecommerce", "productreview"].includes(slug)) {
    return "ecommerce";
  }
  if (["facebook", "instagram", "twitter", "tiktok", "youtube", "reddit", "discord", "linkedin", "xiaohongshu"].includes(slug)) {
    return "social";
  }
  if (["g2", "capterra", "clutch", "fiverr"].includes(slug)) {
    return "software";
  }
  if (["airbnb", "booking", "tripadvisor", "tripcom", "dianping"].includes(slug)) {
    return "travel";
  }
  if (["steam", "imdb", "appstore", "playstore"].includes(slug)) {
    return "entertainment";
  }
  if (["testimonial", "generic5star", "generic1star"].includes(slug)) {
    return "generic";
  }
  return "review";
}

function inferFocusFromControl(
  text: string
): { focusTab: "content" | "design" | "device" | "media" | "settings"; linkLabel: string } {
  const lower = text.toLowerCase();
  if (lower.includes("photo") || lower.includes("avatar") || lower.includes("image") || lower.includes("media")) {
    return { focusTab: "media", linkLabel: "View media settings" };
  }
  if (lower.includes("mobile") || lower.includes("desktop") || lower.includes("device") || lower.includes("viewport")) {
    return { focusTab: "device", linkLabel: "Preview device sizes" };
  }
  if (lower.includes("dark") || lower.includes("light") || lower.includes("theme")) {
    return { focusTab: "design", linkLabel: "Adjust appearance options" };
  }
  if (lower.includes("badge") || lower.includes("verified")) {
    return { focusTab: "settings", linkLabel: "Configure badge options" };
  }
  if (lower.includes("star") || lower.includes("rating")) {
    return { focusTab: "content", linkLabel: "Explore rating controls" };
  }
  return { focusTab: "content", linkLabel: "Edit sample content" };
}

function resolveCapabilities(platformId: string) {
  const entry = getPlatformEntry(platformId) ?? getPlatformEntry(platformId.replace(/^(chat|payment|bill)-/, ""));
  const supportsDark = entry ? entry.supportedThemes.includes("dark") : true;
  const supportsLight = entry ? entry.supportedThemes.includes("light") : true;
  const supportsMedia = entry ? Boolean(entry.hasMedia) : true;
  const supportsRatings = entry ? Boolean(entry.hasRatings) : true;
  const isMobilePrimary = entry?.kind === "chat" || entry?.kind === "payment";

  return {
    supportsLight,
    supportsDark,
    supportsMedia,
    supportsRatings,
    supportsMobile: true,
    supportsTablet: !isMobilePrimary || entry?.kind === "chat",
    supportsDesktop: entry?.kind !== "payment",
    formats: ["PNG", "JPEG", "WebP", "PDF"],
    resolutions: "1x · 2x · 3x · 4x DPR",
  };
}

function findMatchingArticles(slug: string, displayName: string, categoryLabel: string): NormalizedRelatedArticle[] {
  const keywords = new Set(
    [slug.toLowerCase(), displayName.toLowerCase(), categoryLabel.toLowerCase()]
      .flatMap((s) => s.split(/[\s/-]+/))
      .filter((w) => w.length > 2)
  );

  const combined: (NormalizedRelatedArticle & { score: number })[] = [];

  for (const post of BLOG_POSTS) {
    const haystack = `${post.title} ${post.description} ${post.category} ${post.tags.join(" ")}`.toLowerCase();
    let score = 0;
    for (const kw of keywords) {
      if (haystack.includes(kw)) score += 3;
    }
    if (post.relatedTools.some((t) => t.href.includes(slug))) score += 5;
    combined.push({
      slug: post.slug,
      href: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      category: post.category,
      readTime: post.readTime,
      coverImage: post.coverImage,
      score,
    });
  }

  for (const guide of GUIDES) {
    const haystack = `${guide.title} ${guide.description} ${guide.category}`.toLowerCase();
    let score = 0;
    for (const kw of keywords) {
      if (haystack.includes(kw)) score += 3;
    }
    if (guide.relatedTools?.some((t) => t.href.includes(slug) || t.slug === slug)) score += 6;
    combined.push({
      slug: guide.slug,
      href: `/guides/${guide.slug}`,
      title: guide.title,
      description: guide.description,
      category: guide.category,
      readTime: guide.readTime,
      score,
    });
  }

  return combined
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ score: _score, ...rest }) => rest);
}

function resolveRelatedToolsFromRegistry(
  currentId: string,
  explicitLinks: { name: string; href: string; summary?: string; badge?: string }[]
) {
  const seen = new Set<string>([currentId]);
  const out: { name: string; href: string; summary: string; badge?: string }[] = [];

  for (const item of explicitLinks) {
    if (out.length >= 6) break;
    out.push({
      name: item.name,
      href: item.href,
      summary: item.summary || `Open the interactive ${item.name} mockup template.`,
      badge: item.badge,
    });
  }

  const currentEntry = getPlatformEntry(currentId);
  const sameCategory = PLATFORM_REGISTRY.filter(
    (p) => p.id !== currentId && (!currentEntry || p.category === currentEntry.category)
  );

  for (const candidate of sameCategory) {
    if (out.length >= 4) break;
    if (seen.has(candidate.id) || out.some((o) => o.href === candidate.route)) continue;
    seen.add(candidate.id);
    out.push({
      name: candidate.name,
      href: candidate.route,
      summary: candidate.summary,
    });
  }

  return out;
}

export function adaptReviewSeoContent(seo: PlatformSeoContent): NormalizedPlatformContent {
  const variant = inferVariant(seo.slug);
  const capabilities = resolveCapabilities(seo.slug);
  const categoryLabel =
    variant === "ecommerce"
      ? "E-Commerce Interfaces"
      : variant === "social"
        ? "Social Feed Interfaces"
        : variant === "software"
          ? "Software & B2B Reviews"
          : variant === "travel"
            ? "Travel & Hospitality"
            : variant === "entertainment"
              ? "Apps & Entertainment"
              : "Review Interfaces";

  const siblingTools = seo.siblings.map((sib) => {
    const cleanSlug =
      sib === "generic5star" ? "generic-5-star" : sib === "generic1star" ? "generic-1-star" : sib;
    const entry = getPlatformEntry(sib);
    return {
      name: entry?.name || `${sib.toUpperCase()} Review Mockup`,
      href: `/platform/${cleanSlug}`,
      summary:
        entry?.summary ||
        `Explore customizable ${sib} review layouts for UI mockups and responsive testing.`,
    };
  });

  const features: NormalizedFeatureItem[] = [
    {
      id: "anatomy-precision",
      title: `${seo.displayName}-Aligned Layout Structure`,
      description: seo.anatomyIntro,
      badge: categoryLabel,
      span: "wide",
    },
    ...(capabilities.supportsRatings
      ? [
          {
            id: "rating-states",
            title: "1-to-5 Star State Previews",
            description:
              "Inspect how five-star praise, mixed mid-tier ratings, and critical 1-star layouts affect headline weight and card height.",
            badge: "Sentiment QA",
            span: "normal" as const,
          },
        ]
      : []),
    {
      id: "responsive-export",
      title: "High-DPI Clean Screenshot Export",
      description:
        "Download crisp 1x–4x PNG, JPEG, WebP, or PDF mockups sized to your card without outer phone bezels or extra padding.",
      badge: "1x–4x Export",
      span: "normal",
    },
    {
      id: "local-privacy",
      title: "Browser-Local Processing & Device Presets",
      description:
        "Switch between Phone, Tablet, and Desktop widths while keeping fictional names, copy, and sample media strictly inside your browser.",
      badge: "Privacy First",
      span: "wide",
    },
  ];

  return {
    platformId: seo.slug,
    slug: seo.slug,
    displayName: seo.displayName,
    categoryLabel,
    variant,
    accentHex: ACCENT_MAP[seo.slug] || "#7C3AED",
    introEyebrow: categoryLabel,
    introHeading: `Understanding ${seo.displayName} Interface Layouts`,
    introParagraphs: [
      seo.definition,
      "Working directly with realistic sample cards lets designers, engineers, and educators test line wrapping, avatar framing, rating balance, and light or dark surface contrast before live customer feedback exists.",
    ],
    anatomyHeading: `Visual Anatomy of ${/^[aeiou]/i.test(seo.displayName) ? "an" : "a"} ${seo.displayName} Mockup`,
    anatomyIntro: seo.anatomyIntro,
    anatomyParts: seo.anatomyParts.slice(0, 4).map((part, idx) => {
      const hint = inferFocusFromControl(part.control);
      return {
        id: idx + 1,
        element: part.element,
        realRole: part.realRole,
        focusTab: hint.focusTab,
        linkLabel: hint.linkLabel,
      };
    }),
    howToSteps: seo.howToSteps.map((step, idx) => ({
      number: `0${idx + 1}`,
      name: step.name,
      text: step.text,
    })),
    features,
    useCases: seo.detailedUseCases,
    examples: seo.examples.map((ex) => ({
      title: ex.title,
      context: ex.context,
      label: `${seo.displayName} Sample`,
      rating: ex.rating,
      author: ex.reviewer,
      quoteOrLines: [ex.quote],
      note: ex.alt,
      categoryBucket: ex.rating <= 3 ? "qa" : "standard",
      applyPayload: {
        name: ex.reviewer,
        title: ex.title,
        content: ex.quote,
        rating: ex.rating,
      },
    })),
    capabilities,
    relatedTools: resolveRelatedToolsFromRegistry(seo.slug, [
      ...siblingTools,
      {
        name: "Multi-Device UI Studio",
        href: "/studio",
        summary: "Test review, chat, and payment layouts across 13 mobile, tablet, and desktop presets.",
      },
      {
        name: "Testimonial Wall Generator",
        href: "/platform/testimonial",
        summary: "Prototype clean landing-page customer quote cards and hero trust blocks.",
      },
    ]),
    relatedArticles: findMatchingArticles(seo.slug, seo.displayName, categoryLabel),
    faqs: seo.faqs,
  };
}

export function adaptSeoPlatformContent(seo: SeoPlatformContent): NormalizedPlatformContent {
  const variant = inferVariant(seo.slug, seo.kind);
  const registryId =
    seo.kind === "messaging"
      ? `chat-${seo.slug}`
      : seo.kind === "financial-education"
        ? `payment-${seo.slug}`
        : seo.kind === "invoice"
          ? `bill-${seo.slug}`
          : seo.slug;

  const capabilities = resolveCapabilities(registryId);

  const defaultAnatomy: NormalizedAnatomyPart[] =
    variant === "messaging"
      ? [
          {
            id: 1,
            element: "Contact Bar & Presence Status",
            realRole: "Displays contact avatar, display name, and online indicator while respecting top safe-area margins.",
            focusTab: "content",
            linkLabel: "Edit contact profile",
          },
          {
            id: 2,
            element: "Grouped Incoming Turns",
            realRole: "Clusters consecutive incoming messages with tighter spacing so multi-part replies scan naturally.",
            focusTab: "content",
            linkLabel: "Edit conversation bubbles",
          },
          {
            id: 3,
            element: "Outgoing Reply & Delivery Receipts",
            realRole: "Balances right-aligned bubbles, contrast tokens, and inline read indicators cleanly.",
            focusTab: "design",
            linkLabel: "Toggle light/dark theme",
          },
          {
            id: 4,
            element: "Safe-Area Bottom Composer",
            realRole: "Keeps draft input bars proportional above virtual keyboards and mobile home indicators.",
            focusTab: "device",
            linkLabel: "Switch device presets",
          },
        ]
      : variant === "invoice"
        ? [
            {
              id: 1,
              element: "Sample Merchant Header & Order Number",
              realRole: "Establishes store identity, logo proportions, and fictional document tracking codes.",
              focusTab: "content",
              linkLabel: "Edit merchant info",
            },
            {
              id: 2,
              element: "Billing & Masked Payment Summary",
              realRole: "Validates two-column address alignment and masked placeholder card numbers.",
              focusTab: "content",
              linkLabel: "Edit customer fields",
            },
            {
              id: 3,
              element: "Itemized Line-Item Table",
              realRole: "Tests multi-row product descriptions, quantities, shipping lines, and wrapping behavior.",
              focusTab: "content",
              linkLabel: "Manage line items",
            },
            {
              id: 4,
              element: "Calculated Tax, Total & Sample Label",
              realRole: "Ensures tabular currency totals remain readable on print widths and digital previews.",
              focusTab: "design",
              linkLabel: "Adjust theme contrast",
            },
          ]
        : [
            {
              id: 1,
              element: "Service Header & Reference Metadata",
              realRole: "Shows the sample rail header, timestamp format, and placeholder transfer reference.",
              focusTab: "content",
              linkLabel: "Edit sample details",
            },
            {
              id: 2,
              element: "Amount & Status State Indicator",
              realRole: "Illustrates Completed, Pending, and Failed status patterns for UX education.",
              focusTab: "content",
              linkLabel: "Switch status states",
            },
            {
              id: 3,
              element: "Recipient & Masked Account Row",
              realRole: "Models clean entity alignment using strictly fictional names and masked identifiers.",
              focusTab: "design",
              linkLabel: "Toggle display theme",
            },
            {
              id: 4,
              element: "Mandatory Sandbox Disclosure Bar",
              realRole: "Keeps outputs visibly distinguishable as educational demonstrations rather than bank proof.",
              focusTab: "device",
              linkLabel: "Inspect device framing",
            },
          ];

  return {
    platformId: registryId,
    slug: seo.slug,
    displayName: seo.name,
    categoryLabel: seo.categoryLabel,
    variant,
    accentHex: ACCENT_MAP[registryId] || ACCENT_MAP[seo.slug] || "#7C3AED",
    introEyebrow: seo.primaryTopic,
    introHeading: `${seo.name} Overview & Scope`,
    introParagraphs: seo.platformIntro,
    anatomyHeading: `Key Structural Regions in ${seo.name}`,
    anatomyIntro: seo.heroDescription,
    anatomyParts: defaultAnatomy,
    howToSteps: seo.howToSteps.map((step, idx) => ({
      number: `0${idx + 1}`,
      name: step.name,
      text: step.text,
    })),
    features: seo.features.slice(0, 4).map((feat, idx) => ({
      id: `feat-${idx}`,
      title: feat.split(":")[0].slice(0, 48),
      description: feat,
      badge: idx === 0 ? seo.primaryTopic : seo.secondaryTopics[idx - 1] || "Core Capability",
      span: idx === 0 || idx === 3 ? "wide" : "normal",
    })),
    useCases: seo.useCases,
    examples: seo.examples.map((ex, idx) => ({
      title: ex.title,
      context: ex.context,
      label: ex.label,
      quoteOrLines: ex.lines,
      note: ex.note,
      categoryBucket: idx % 2 === 1 ? "qa" : "standard",
    })),
    capabilities,
    educationalSection: seo.Section,
    relatedTools: resolveRelatedToolsFromRegistry(registryId, seo.relatedPlatforms),
    relatedArticles:
      seo.relatedArticles.length > 0
        ? seo.relatedArticles.map((art) => ({
            slug: art.href.split("/").pop() || art.name,
            href: art.href,
            title: art.name,
            description:
              art.summary || `Read our step-by-step design & educational guide on ${art.name}.`,
            category: art.badge || seo.categoryLabel,
            readTime: "7 min read",
          }))
        : findMatchingArticles(seo.slug, seo.name, seo.categoryLabel),
    faqs: seo.faqs,
  };
}
