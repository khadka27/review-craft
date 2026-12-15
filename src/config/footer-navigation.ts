import { PLATFORM_REGISTRY, getPlatformEntry } from "@/config/platforms";
import type { PlatformCategory } from "@/types/platform";

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  sponsored?: boolean;
  isDirectoryCta?: boolean;
  priority?: number;
}

export interface FooterNavGroup {
  id: string;
  title: string;
  categoryDirectoryUrl?: string;
  links: FooterLinkItem[];
}

export interface FooterDirectoryCategory {
  category: PlatformCategory;
  label: string;
  directoryHref: string;
  platforms: FooterLinkItem[];
}

const REVIEW_FEATURED_IDS = [
  "google",
  "amazon",
  "trustpilot",
  "yelp",
  "shopify",
  "productreview",
] as const;

const CHAT_FEATURED_IDS = [
  "chat-whatsapp",
  "chat-messenger",
  "chat-instagram",
  "chat-telegram",
  "chat-discord",
  "chat-imessage",
  "chat-twitter",
] as const;

function buildCuratedReviewLinks(): FooterLinkItem[] {
  const items: FooterLinkItem[] = [];
  for (const id of REVIEW_FEATURED_IDS) {
    const entry = getPlatformEntry(id);
    items.push({
      id,
      label: entry?.name || id,
      href: entry?.route || `/platform/${id}`,
    });
  }
  items.push({
    id: "view-all-reviews",
    label: "View all review platforms",
    href: "/#platforms",
    isDirectoryCta: true,
  });
  return items;
}

function buildCuratedChatLinks(): FooterLinkItem[] {
  const items: FooterLinkItem[] = [];
  for (const id of CHAT_FEATURED_IDS) {
    const entry = getPlatformEntry(id);
    const shortName =
      id === "chat-twitter"
        ? "X Direct Messages"
        : (entry?.name || id).replace(/\s+(Chat|DM)$/i, "");
    items.push({
      id,
      label: id === "chat-instagram" ? "Instagram DM" : shortName,
      href: entry?.route || `/chat/${id.replace(/^chat-/, "")}`,
    });
  }
  items.push({
    id: "view-all-chats",
    label: "View all chat platforms",
    href: "/chat",
    isDirectoryCta: true,
  });
  return items;
}

export const FOOTER_NAV_GROUPS: FooterNavGroup[] = [
  {
    id: "review-tools",
    title: "Review tools",
    categoryDirectoryUrl: "/#platforms",
    links: buildCuratedReviewLinks(),
  },
  {
    id: "chat-messaging",
    title: "Chat and messaging",
    categoryDirectoryUrl: "/chat",
    links: buildCuratedChatLinks(),
  },
  {
    id: "more-tools",
    title: "More tools",
    links: [
      { id: "social-mockups", label: "Social media mockups", href: "/platform/instagram" },
      { id: "ecommerce-tools", label: "E-commerce tools", href: "/platform/amazon" },
      { id: "payment-sandbox", label: "Payment sandbox", href: "/payment" },
      { id: "sample-invoices", label: "Sample invoice tools", href: "/bill-generator" },
      { id: "ai-tools", label: "AI tools", href: "/ai-generator" },
      {
        id: "star-rating-wcag",
        label: "Star rating accessibility tool",
        href: "/star-rating-component-generator",
      },
      { id: "studio", label: "Multi-device studio", href: "/studio" },
      { id: "all-platforms", label: "All platforms", href: "/#platforms", isDirectoryCta: true },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    links: [
      { id: "blog", label: "Blog and articles", href: "/blog" },
      { id: "guides", label: "UI guides", href: "/guides" },
      { id: "tutorials", label: "Design tutorials", href: "/guides/review-mockups" },
      { id: "ui-testing", label: "Review UI testing", href: "/review-ui-testing" },
      { id: "design-system", label: "Review design system", href: "/review-design-system" },
      { id: "google-mockup", label: "Platform resources", href: "/google-review-mockup" },
      { id: "help", label: "Help and support", href: "/contact" },
    ],
  },
  {
    id: "company",
    title: "Company",
    links: [
      { id: "about", label: "About ReviewCraft", href: "/about" },
      { id: "contact", label: "Contact", href: "/contact" },
      { id: "editorial-policy", label: "Editorial policy", href: "/editorial-policy" },
      { id: "acceptable-use", label: "Acceptable use", href: "/acceptable-use" },
      { id: "privacy", label: "Privacy policy", href: "/privacy-policy" },
      { id: "terms", label: "Terms of use", href: "/terms" },
    ],
  },
];

const DIRECTORY_CATEGORIES: {
  category: PlatformCategory;
  label: string;
  directoryHref: string;
}[] = [
  { category: "business-reviews", label: "Business reviews", directoryHref: "/platforms/reviews" },
  { category: "ecommerce", label: "E-commerce", directoryHref: "/platforms/ecommerce" },
  { category: "messaging", label: "Chat and messaging", directoryHref: "/platforms/messaging" },
  { category: "social-media", label: "Social media", directoryHref: "/platforms/social-media" },
  { category: "employment", label: "Employment", directoryHref: "/platforms/employment" },
  { category: "local-services", label: "Local services", directoryHref: "/platforms/local-services" },
  { category: "software", label: "Software", directoryHref: "/platforms/software" },
  { category: "travel", label: "Travel", directoryHref: "/platforms/travel" },
  { category: "entertainment", label: "Entertainment", directoryHref: "/platforms/entertainment" },
  { category: "financial-sandbox", label: "Payment education", directoryHref: "/platforms/payments" },
  { category: "invoices", label: "Sample invoices", directoryHref: "/platforms/invoices" },
];

export function buildFooterPlatformDirectory(): FooterDirectoryCategory[] {
  return DIRECTORY_CATEGORIES.map((cfg) => ({
    category: cfg.category,
    label: cfg.label,
    directoryHref: cfg.directoryHref,
    platforms: PLATFORM_REGISTRY.filter((p) => p.category === cfg.category).map((p) => ({
      id: p.id,
      label: p.name,
      href: p.route,
    })),
  })).filter((group) => group.platforms.length > 0);
}

export const FOOTER_REGIONS = [
  { id: "us", label: "United States", locale: "en-US", href: "/us" },
  { id: "gb", label: "United Kingdom", locale: "en-GB", href: "/gb" },
  { id: "ca", label: "Canada", locale: "en-CA", href: "/ca" },
  { id: "au", label: "Australia", locale: "en-AU", href: "/au" },
] as const;

export const FOOTER_LEGAL_LINKS: FooterLinkItem[] = [
  { id: "legal-privacy", label: "Privacy", href: "/privacy-policy" },
  { id: "legal-terms", label: "Terms", href: "/terms" },
  { id: "legal-disclaimer", label: "Disclaimer", href: "/disclaimer" },
];
