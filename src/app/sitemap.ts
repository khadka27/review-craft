import type { MetadataRoute } from "next";
import { platformMeta } from "./platform/platformPageFactory";
import { getPlatformSeoContent } from "@/lib/platform-seo-data";
import type { Platform } from "@/types/review";
import { BLOG_POSTS } from "@/lib/blog-data";
import { GUIDES } from "@/lib/guides-data";
import { CATEGORY_DIRECTORIES } from "@/config/category-directories";
import { getPublishedLocalizedUrls } from "@/lib/seo/i18n-routes";
import { getSiteOrigin } from "@/lib/seo/site";

const baseUrl = getSiteOrigin();

const chatPlatforms = [
  "whatsapp",
  "messenger",
  "instagram",
  "telegram",
  "twitter",
  "discord",
  "imessage",
  "signal",
  "slack",
  "microsoft-teams",
  "snapchat",
];

// Canonical payment pages only (duplicate variants 301-redirect in next.config.js)
const paymentPlatforms = [
  "paytm",
  "stripe",
  "googlepay",
  "upi",
  "phonepe",
  "bhim",
  "applepay",
  "venmo",
  "fonepay",
  "cashapp",
  "paypal",
  "zelle",
  "interac",
  "wero",
  "ideal",
  "bancontact",
  "bizum",
  "satispay",
  "blik",
  "mbway",
  "twint",
  "swish",
  "vipps",
  "mobilepay",
  "stcpay",
  "knet",
  "payshap",
  // Australia (AU) & China (CN) Travel platforms
  "payid",
  "afterpay",
  "zip",
  "osko",
  "bpay",
  "beem",
  "alipay",
  "wechatpay",
  "unionpay",
];

const billPlatforms = ["amazon", "walmart", "supplement"];

const PRIORITY_US_PLATFORMS = new Set([
  "google",
  "amazon",
  "trustpilot",
  "yelp",
  "testimonial",
  "pinterest",
  "threads",
  "glassdoor",
  "indeed",
  "target",
  "product-hunt",
  "houzz",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-12-27"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/us`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gb`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ca`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/au`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/review-card-generator`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/google-review-mockup`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonial-card-generator`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/star-rating-component-generator`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/review-ui-testing`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/review-design-system`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date("2026-08-14"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date("2026-08-14"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/acceptable-use`,
      lastModified: new Date("2026-08-14"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/studio`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-generator`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/bill-generator`,
      lastModified: new Date("2026-10-12"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/chat`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/payment`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const chatRoutes: MetadataRoute.Sitemap = chatPlatforms.map((platform) => ({
    url: `${baseUrl}/chat/${platform}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const paymentRoutes: MetadataRoute.Sitemap = paymentPlatforms.map(
    (platform) => ({
      url: `${baseUrl}/payment/${platform}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const billRoutes: MetadataRoute.Sitemap = billPlatforms.map((platform) => ({
    url: `${baseUrl}/bill-generator/${platform}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.lastUpdated || guide.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const platformRoutes: MetadataRoute.Sitemap = Object.keys(platformMeta).map(
    (platform) => {
      const seoSlug = getPlatformSeoContent(platform as Platform).slug;
      return {
        url: `${baseUrl}/platform/${seoSlug}`,
        lastModified: new Date("2026-12-15"),
        changeFrequency: "weekly",
        priority: PRIORITY_US_PLATFORMS.has(platform) ? 0.9 : 0.8,
      };
    }
  );

  const categoryRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/platforms`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...CATEGORY_DIRECTORIES.map((dir) => ({
      url: `${baseUrl}/platforms/${dir.slug}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];

  const localizedRoutes: MetadataRoute.Sitemap = getPublishedLocalizedUrls().map(
    (entry) => ({
      url: entry.url,
      lastModified: new Date("2026-12-27"),
      changeFrequency: "weekly",
      priority: entry.contentId === "home" ? 0.9 : 0.85,
    })
  );

  const combined: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...localizedRoutes,
    ...categoryRoutes,
    ...chatRoutes,
    ...paymentRoutes,
    ...billRoutes,
    ...guideRoutes,
    ...blogRoutes,
    ...platformRoutes,
  ];

  // Deduplicate URLs deterministically while preserving insertion priority.
  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const item of combined) {
    if (!deduped.has(item.url)) {
      deduped.set(item.url, item);
    }
  }
  return Array.from(deduped.values());
}
