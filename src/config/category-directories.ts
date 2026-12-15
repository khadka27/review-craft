import type { PlatformCategory } from "@/types/platform";

export interface CategoryDirectoryMeta {
  slug: string;
  category: PlatformCategory;
  name: string;
  seoTitle: string;
  metaDescription: string;
  heroIntro: string;
  editorialOverview: string;
  relatedArticle: { title: string; href: string };
}

export const CATEGORY_DIRECTORIES: CategoryDirectoryMeta[] = [
  {
    slug: "social-media",
    category: "social-media",
    name: "Social Media UI Mockups",
    seoTitle: "Social Media Post & Feed Mockup Generators | ReviewCraft",
    metaDescription:
      "Design Pinterest Pins, Threads posts, Bluesky cards, Twitch chat overlays, Instagram, X, and TikTok mockups with accurate brand tokens.",
    heroIntro:
      "Explore interactive social post, pin, thread-rail, and stream chat prototypes built for product designers, social strategists, and accessibility QA.",
    editorialOverview:
      "Social feed interfaces differ dramatically across networks—from Pinterest's 2:3 discovery cards and Threads' vertical thread connectors to Twitch dark-mode chat overlays and Bluesky federated handles. Preview copy wrapping and media ratios before publishing.",
    relatedArticle: {
      title: "Social UI Dimensions Guide: Pinterest Pins, Threads & Bluesky",
      href: "/blog/pinterest-threads-bluesky-social-card-aspect-ratios",
    },
  },
  {
    slug: "messaging",
    category: "messaging",
    name: "Messaging & Chat Mockup Tools",
    seoTitle: "Chat & Workplace Messaging UI Mockup Tools | ReviewCraft",
    metaDescription:
      "Prototype WhatsApp, Signal, Slack, Microsoft Teams, Snapchat, Telegram, Discord, and iMessage UI conversations cleanly in your browser.",
    heroIntro:
      "Design consumer messaging bubbles, enterprise left-rail workplace threads, and vertical color-rail chat screens across iOS, Android, and desktop frames.",
    editorialOverview:
      "Compare speech-bubble messengers (WhatsApp, Signal, iMessage) alongside flat team channels (Slack, Discord), Fluent card threads (Microsoft Teams), and Snapchat's unboxed color rails.",
    relatedArticle: {
      title: "Messaging UI Patterns Compared: Bubbles, Workspace Threads & Rails",
      href: "/blog/messaging-ui-anatomy-signal-slack-teams-snapchat",
    },
  },
  {
    slug: "reviews",
    category: "business-reviews",
    name: "Business Review UI Mockups",
    seoTitle: "Business Review Card UI Mockup Generators | ReviewCraft",
    metaDescription:
      "Create Google Reviews, Trustpilot, Yelp, Reviews.io, BBB, and Australian business review UI prototypes for decks, wireframes, and WCAG auditing.",
    heroIntro:
      "Prototype business feedback cards, emerald star tiles, verified buyer badges, and owner response layouts for landing pages and client presentations.",
    editorialOverview:
      "Trusted local and SaaS review cards combine star contrast, contributor metadata, and concise merchant reply indentation so teams can validate social-proof placement responsibly before integrating live feeds.",
    relatedArticle: {
      title: "The Complete Guide to Designing Review UI Mockups",
      href: "/guides/review-mockups",
    },
  },
  {
    slug: "ecommerce",
    category: "ecommerce",
    name: "E-Commerce Product Review UI",
    seoTitle: "E-Commerce Review Card & PDP Mockup Tools | ReviewCraft",
    metaDescription:
      "Design Amazon, Shopify, Temu, SHEIN, Target, Costco, Vinted, Walmart, and eBay review cards with sizing fit gauges and verification badges.",
    heroIntro:
      "Explore marketplace review prototypes tailored with apparel fit telemetry, SKU attributes, Buyer Protection badges, and retail recommendation indicators.",
    editorialOverview:
      "Modern product detail pages pair rating stars with vertical-specific attributes—such as SHEIN's Overall Fit strip, Vinted condition pills, and Target Verified Purchaser badges.",
    relatedArticle: {
      title: "E-Commerce Feedback Patterns: Fit Gauges & Verification Badges",
      href: "/blog/ecommerce-size-fit-rating-bars-temu-shein-target",
    },
  },
  {
    slug: "employment",
    category: "employment",
    name: "Employment & Workplace UI Mockups",
    seoTitle: "Glassdoor & Indeed Workplace Review UI Mockup Tools | ReviewCraft",
    metaDescription:
      "Prototype employer feedback cards, structured Pros/Cons modules, and compensation chips styled after Glassdoor and Indeed.",
    heroIntro:
      "Test balanced workplace review layouts featuring structured Pros & Cons sections, salary range chips, and location tags for HR & recruiting UX.",
    editorialOverview:
      "Candidate-facing workplace tools balance compensation transparency with scannable Pros and Cons hierarchy so applicants evaluate roles quickly without visual clutter.",
    relatedArticle: {
      title: "Designing Workplace & Salary UI Cards: Glassdoor vs Indeed",
      href: "/blog/workplace-review-ui-glassdoor-indeed-design",
    },
  },
  {
    slug: "software",
    category: "software",
    name: "Software, SaaS & Launch Mockups",
    seoTitle: "Product Hunt, G2, Capterra & Clutch UI Mockup Tools | ReviewCraft",
    metaDescription:
      "Prototype B2B SaaS review cards, product launch tiles, upvote boxes, and agency evaluation layouts with ReviewCraft.",
    heroIntro:
      "Build G2, Capterra, Clutch, Product Hunt, and Fiverr interface cards for SaaS comparison pages, launch pre-checks, and B2B pitch decks.",
    editorialOverview:
      "Software and agency platforms emphasize structured buyer context—showing upvote counts, company size pills, project budgets, and categorized sub-ratings.",
    relatedArticle: {
      title: "Launch Votes & Project Cost Metadata: Product Hunt & Houzz",
      href: "/blog/launch-and-service-review-cards-product-hunt-houzz",
    },
  },
  {
    slug: "local-services",
    category: "local-services",
    name: "Local Services & Home Pro UI",
    seoTitle: "Houzz & Home Improvement Service Review Mockup Tools | ReviewCraft",
    metaDescription:
      "Prototype residential contractor and remodeling pro review cards with project date, budget brackets, and photo galleries.",
    heroIntro:
      "Preview home-service portfolio feedback layouts displaying project cost brackets, location metadata, and client testimonial copy.",
    editorialOverview:
      "Home remodeling platforms bridge portfolio photography and verified project scope so homeowners understand realistic budget and timeline expectations.",
    relatedArticle: {
      title: "Launch Votes & Project Cost Metadata: Product Hunt & Houzz",
      href: "/blog/launch-and-service-review-cards-product-hunt-houzz",
    },
  },
  {
    slug: "travel",
    category: "travel",
    name: "Travel & Hospitality Review UI",
    seoTitle: "Airbnb, Booking.com & TripAdvisor Review UI Mockups | ReviewCraft",
    metaDescription:
      "Design hospitality and guest stay review cards styled after Airbnb, Booking.com, TripAdvisor, Dianping, and Trip.com.",
    heroIntro:
      "Prototype guest stay feedback modules with 0–10 score badges, emerald bubble ratings, and localized traveller context.",
    editorialOverview:
      "Travel UI layouts balance numerical hospitality clarity with clean photo thumbnails and concise guest trip-type labels.",
    relatedArticle: {
      title: "The Complete Guide to Designing Review UI Mockups",
      href: "/guides/review-mockups",
    },
  },
  {
    slug: "entertainment",
    category: "entertainment",
    name: "Apps, Gaming & Entertainment UI",
    seoTitle: "App Store, Play Store, Steam & IMDb Review Mockups | ReviewCraft",
    metaDescription:
      "Design mobile app rating cards, Steam game evaluations, and IMDb review mockups for studio presentations and QA.",
    heroIntro:
      "Create iOS App Store, Google Play, Steam PC specs/playtime cards, and IMDb entertainment reviews cleanly in seconds.",
    editorialOverview:
      "Application storefronts and gaming platforms tailor feedback anatomy around playtime hours, OS versions, developer replies, and editorial scores.",
    relatedArticle: {
      title: "Mobile UI Dimensions for iOS and Android",
      href: "/guides/mobile-ui-dimensions-for-ios-and-android",
    },
  },
  {
    slug: "payments",
    category: "financial-sandbox",
    name: "Payment Educational Sandboxes",
    seoTitle: "Educational Payment UI Sandboxes (35+ Global Rails) | ReviewCraft",
    metaDescription:
      "Explore fintech UI sandbox prototypes for Stripe, PayPal, PayID, PhonePe, Google Pay, Apple Pay, Alipay, and 30+ regional apps.",
    heroIntro:
      "Inspect fintech receipt hierarchy and scam-awareness education sandboxes clearly stamped with simulated demonstration watermarks.",
    editorialOverview:
      "Every financial sandbox embeds unmistakable simulated-mockup banners for UI education and payment interface usability testing—never as transaction proof.",
    relatedArticle: {
      title: "Australia Review & Payment UI Safety Guide",
      href: "/au",
    },
  },
  {
    slug: "invoices",
    category: "invoices",
    name: "Sample Invoice & Document Mockups",
    seoTitle: "Sample Invoice & Receipt Layout Prototypes | ReviewCraft",
    metaDescription:
      "Generate clearly labeled sample e-commerce and custom PDF/PNG invoice layouts for UX testing and classroom accounting demos.",
    heroIntro:
      "Build itemized sample invoice layouts with tax/subtotal formatting and clean desktop export support.",
    editorialOverview:
      "Invoice layout tools assist developers testing billing PDF alignment, tax breakdowns, and multi-line SKU tables using fictional merchant records.",
    relatedArticle: {
      title: "Browser Invoice Layout & Export Tool",
      href: "/bill-generator",
    },
  },
];

const SLUG_MAP = Object.fromEntries(CATEGORY_DIRECTORIES.map((c) => [c.slug, c]));

export function getCategoryDirectoryBySlug(slug: string): CategoryDirectoryMeta | undefined {
  if (SLUG_MAP[slug]) return SLUG_MAP[slug];
  if (slug === "business-reviews") return SLUG_MAP["reviews"];
  if (slug === "financial-sandbox") return SLUG_MAP["payments"];
  return undefined;
}
