export type ContactCategoryId =
  | "technical-support"
  | "bug-report"
  | "feature-request"
  | "request-platform"
  | "design-feedback"
  | "partnership"
  | "privacy-legal"
  | "general";

export interface ContactCategoryMeta {
  id: ContactCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  minMessageLength: number;
  messageLabel: string;
  messagePlaceholder: string;
}

export const CONTACT_CATEGORIES: ContactCategoryMeta[] = [
  {
    id: "technical-support",
    label: "Technical Support",
    shortLabel: "Technical Support",
    description:
      "Get help with interface editors, preview rendering, image exports, browser compatibility and technical issues.",
    minMessageLength: 20,
    messageLabel: "Issue description",
    messagePlaceholder:
      "Describe what you were trying to do, any error message shown, and your export or preview settings...",
  },
  {
    id: "bug-report",
    label: "Bug Report",
    shortLabel: "Bug Report",
    description:
      "Report broken features, incorrect layouts, missing icons, unexpected errors or responsive design problems.",
    minMessageLength: 15,
    messageLabel: "Additional context (optional notes)",
    messagePlaceholder:
      "Share any console details, viewport widths, or extra notes that help clarify this bug...",
  },
  {
    id: "feature-request",
    label: "Feature Request",
    shortLabel: "Feature Request",
    description:
      "Suggest new editing controls, customization options, export formats or improvements to existing tools.",
    minMessageLength: 15,
    messageLabel: "Feature details",
    messagePlaceholder:
      "Tell us how the feature should behave inside the editor or preview canvas...",
  },
  {
    id: "request-platform",
    label: "Request a Platform",
    shortLabel: "Request a Platform",
    description:
      "Recommend a new review, messaging, social media, e-commerce or other interface design platform.",
    minMessageLength: 15,
    messageLabel: "Additional platform notes",
    messagePlaceholder:
      "Mention key interface elements (ratings, threads, replies, dark mode) that matter most for prototypes...",
  },
  {
    id: "design-feedback",
    label: "Design & Content Feedback",
    shortLabel: "Design Feedback",
    description:
      "Share feedback about interface accuracy, typography, platform layouts, design guides and educational resources.",
    minMessageLength: 20,
    messageLabel: "Description of the improvement",
    messagePlaceholder:
      "Explain which spacing, color token, typography scale, or guide section can be improved...",
  },
  {
    id: "partnership",
    label: "Partnership & Business",
    shortLabel: "Partnerships",
    description:
      "Contact ReviewCraft about legitimate collaborations, educational opportunities, business inquiries or partnerships.",
    minMessageLength: 20,
    messageLabel: "Inquiry details",
    messagePlaceholder:
      "Outline your collaboration proposal, timeline, or educational initiative...",
  },
  {
    id: "privacy-legal",
    label: "Privacy & Legal",
    shortLabel: "Privacy & Legal",
    description:
      "Submit questions about privacy, acceptable use, trademarks, copyright or other policy-related concerns.",
    minMessageLength: 20,
    messageLabel: "Description",
    messagePlaceholder:
      "Describe your privacy, trademark, acceptable-use, or policy inquiry clearly without sharing sensitive credentials...",
  },
  {
    id: "general",
    label: "General Inquiry",
    shortLabel: "General Inquiry",
    description: "Contact the team about anything that does not fit the other categories.",
    minMessageLength: 15,
    messageLabel: "Message",
    messagePlaceholder: "Tell us more about your question, issue or suggestion...",
  },
];

export const CONTACT_CATEGORY_MAP: Record<ContactCategoryId, ContactCategoryMeta> =
  Object.fromEntries(CONTACT_CATEGORIES.map((c) => [c.id, c])) as Record<
    ContactCategoryId,
    ContactCategoryMeta
  >;

export const MAX_SUBJECT_LENGTH = 150;
export const MAX_MESSAGE_LENGTH = 5000;
export const MAX_SCREENSHOT_BYTES = 3 * 1024 * 1024; // 3 MB
export const ALLOWED_SCREENSHOT_MIMES = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const;

export const ALLOWED_SCREENSHOT_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;

export interface RawContactPayload {
  name: string;
  email: string;
  category: ContactCategoryId;
  subject: string;
  message: string;
  submissionId?: string;
  websiteConfirm?: string; // honeypot

  // Dynamic optional/category-specific fields
  platformId?: string;
  platformName?: string;
  pageUrl?: string;
  deviceType?: string;
  browser?: string;
  stepsToReproduce?: string;
  expectedBehavior?: string;
  actualBehavior?: string;
  requestedFeature?: string;
  featureBenefit?: string;
  requestedPlatformName?: string;
  requestedPlatformCategory?: string;
  officialPlatformUrl?: string;
  requestedInterfaceType?: string;
  intendedUse?: string;
  interfaceElement?: string;
  organizationName?: string;
  website?: string;
  collaborationType?: string;
  legalInquiryType?: string;
}

export function sanitizeSingleLine(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeMultiLine(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidHttpUrl(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateContactPayload(raw: Partial<RawContactPayload>): {
  valid: boolean;
  data: RawContactPayload;
  fieldErrors: Record<string, string>;
} {
  const fieldErrors: Record<string, string> = {};

  const categoryCandidate = sanitizeSingleLine(raw.category, 40) as ContactCategoryId;
  const category: ContactCategoryId = CONTACT_CATEGORY_MAP[categoryCandidate]
    ? categoryCandidate
    : "general";

  const categoryMeta = CONTACT_CATEGORY_MAP[category];

  const data: RawContactPayload = {
    name: sanitizeSingleLine(raw.name, 100),
    email: sanitizeSingleLine(raw.email, 254).toLowerCase(),
    category,
    subject: sanitizeSingleLine(raw.subject, MAX_SUBJECT_LENGTH),
    message: sanitizeMultiLine(raw.message, MAX_MESSAGE_LENGTH),
    submissionId: sanitizeSingleLine(raw.submissionId, 80),
    websiteConfirm: sanitizeSingleLine(raw.websiteConfirm, 120),
    platformId: sanitizeSingleLine(raw.platformId, 80),
    platformName: sanitizeSingleLine(raw.platformName, 120),
    pageUrl: sanitizeSingleLine(raw.pageUrl, 500),
    deviceType: sanitizeSingleLine(raw.deviceType, 60),
    browser: sanitizeSingleLine(raw.browser, 80),
    stepsToReproduce: sanitizeMultiLine(raw.stepsToReproduce, 2000),
    expectedBehavior: sanitizeMultiLine(raw.expectedBehavior, 1000),
    actualBehavior: sanitizeMultiLine(raw.actualBehavior, 1000),
    requestedFeature: sanitizeSingleLine(raw.requestedFeature, 180),
    featureBenefit: sanitizeMultiLine(raw.featureBenefit, 1200),
    requestedPlatformName: sanitizeSingleLine(raw.requestedPlatformName, 120),
    requestedPlatformCategory: sanitizeSingleLine(raw.requestedPlatformCategory, 80),
    officialPlatformUrl: sanitizeSingleLine(raw.officialPlatformUrl, 500),
    requestedInterfaceType: sanitizeSingleLine(raw.requestedInterfaceType, 100),
    intendedUse: sanitizeMultiLine(raw.intendedUse, 1000),
    interfaceElement: sanitizeSingleLine(raw.interfaceElement, 160),
    organizationName: sanitizeSingleLine(raw.organizationName, 140),
    website: sanitizeSingleLine(raw.website, 500),
    collaborationType: sanitizeSingleLine(raw.collaborationType, 100),
    legalInquiryType: sanitizeSingleLine(raw.legalInquiryType, 100),
  };

  if (!data.name || data.name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!data.email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!isValidEmail(data.email)) {
    fieldErrors.email = "Please enter a valid email address (e.g. you@example.com).";
  }

  if (!CONTACT_CATEGORY_MAP[categoryCandidate]) {
    fieldErrors.category = "Please select a contact topic.";
  }

  if (!data.subject || data.subject.length < 5) {
    fieldErrors.subject = "Please enter a brief subject (at least 5 characters).";
  }

  if (!data.message || data.message.length < categoryMeta.minMessageLength) {
    fieldErrors.message = `Please provide at least ${categoryMeta.minMessageLength} characters so we have enough context to help.`;
  }

  if (data.pageUrl && !isValidHttpUrl(data.pageUrl)) {
    fieldErrors.pageUrl = "Please enter a valid URL starting with https:// or http://.";
  }

  if (data.officialPlatformUrl && !isValidHttpUrl(data.officialPlatformUrl)) {
    fieldErrors.officialPlatformUrl =
      "Please enter a valid URL starting with https:// or http://.";
  }

  if (data.website && !isValidHttpUrl(data.website)) {
    fieldErrors.website = "Please enter a valid website URL starting with https:// or http://.";
  }

  // Category-specific required validations
  if (category === "bug-report") {
    if (!data.stepsToReproduce || data.stepsToReproduce.length < 10) {
      fieldErrors.stepsToReproduce =
        "Please list the steps to reproduce this bug (at least 10 characters).";
    }
    if (!data.actualBehavior || data.actualBehavior.length < 5) {
      fieldErrors.actualBehavior = "Please describe what actually happened.";
    }
  }

  if (category === "feature-request") {
    if (!data.requestedFeature || data.requestedFeature.length < 5) {
      fieldErrors.requestedFeature = "Please name or summarize the requested feature.";
    }
  }

  if (category === "request-platform") {
    if (!data.requestedPlatformName || data.requestedPlatformName.length < 2) {
      fieldErrors.requestedPlatformName = "Please enter the platform name you are requesting.";
    }
    if (!data.intendedUse || data.intendedUse.length < 10) {
      fieldErrors.intendedUse =
        "Please describe the intended design, testing, or educational use.";
    }
  }

  if (category === "design-feedback") {
    if (!data.interfaceElement || data.interfaceElement.length < 3) {
      fieldErrors.interfaceElement =
        "Please specify the affected interface element or guide section.";
    }
  }

  if (category === "partnership") {
    if (!data.organizationName || data.organizationName.length < 2) {
      fieldErrors.organizationName = "Please enter your organization or team name.";
    }
  }

  if (category === "privacy-legal") {
    if (!data.legalInquiryType) {
      fieldErrors.legalInquiryType = "Please select a privacy or legal inquiry type.";
    }
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    data,
    fieldErrors,
  };
}
