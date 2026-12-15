import type { PlatformCategory } from "@/types/platform";

export const EMERALD_THEME = {
  light: {
    surface: "#FFFFFF",
    workspace: "#F4F5F7",
    secondary: "#F8FAFC",
    text: "#111827",
    muted: "#64748B",
    border: "#E2E8F0",
    primary: "#059669",
    primaryHover: "#047857",
    primarySubtle: "#ECFDF5",
  },
  dark: {
    surface: "#111113",
    workspace: "#18181B",
    secondary: "#202024",
    text: "#FAFAFA",
    muted: "#A1A1AA",
    border: "#303036",
    primary: "#34D399",
    primaryHover: "#10B981",
    primarySubtle: "rgba(52, 211, 153, 0.14)",
  },
} as const;

export type EditorTabId = "content" | "design" | "device" | "media" | "settings";

export const EDITOR_TABS: Array<{ id: EditorTabId; label: string; description: string }> = [
  { id: "content", label: "Content", description: "Edit sample names, copy, ratings, or messages." },
  { id: "design", label: "Design", description: "Switch light/dark theme, typography & visual style." },
  { id: "device", label: "Device", description: "Choose phone, tablet, or desktop viewport & bezel." },
  { id: "media", label: "Media", description: "Upload or link sample avatars and attachments." },
  { id: "settings", label: "Settings", description: "Locale formatting, status bar, and optional flags." },
];

export const COMMAND_CATEGORY_TABS: Array<{ id: PlatformCategory | "all"; label: string }> = [
  { id: "all", label: "All" },
  { id: "business-reviews", label: "Reviews" },
  { id: "social-media", label: "Social media" },
  { id: "messaging", label: "Messaging" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "software", label: "Software" },
  { id: "employment", label: "Employment" },
  { id: "local-services", label: "Services" },
  { id: "travel", label: "Travel" },
  { id: "entertainment", label: "Entertainment" },
  { id: "financial-sandbox", label: "Payment sandbox" },
  { id: "invoices", label: "Invoices" },
];

export const POPULAR_PLATFORM_IDS = [
  "google",
  "trustpilot",
  "amazon",
  "chat-whatsapp",
  "chat-imessage",
  "chat-discord",
  "twitter",
  "instagram",
  "shopify",
  "airbnb",
  "payment-stripe",
  "payment-payid",
];
