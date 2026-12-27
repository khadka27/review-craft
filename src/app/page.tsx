import type { Metadata } from "next";
import Script from "next/script";
import HomePage from "./home/page";
import { PLATFORM_REGISTRY } from "@/config/platforms";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";
import { buildHreflangLanguages } from "@/lib/seo/i18n-routes";

export const revalidate = 3600;

const HOME_TITLE = "Review Mockup Generator for UI Design | ReviewCraft";
const HOME_DESCRIPTION =
  "Build fictional review cards and testimonial layouts for prototypes, client presentations and UI tests. Choose a template and preview your design in ReviewCraft.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: buildCanonicalUrl("/"),
    languages: buildHreflangLanguages("home"),
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: buildCanonicalUrl("/"),
    type: "website",
    images: [
      {
        url: "/logo/logo.png",
        width: 100,
        height: 100,
        alt: "ReviewCraft – Visual Interface Prototyping Workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

const FEATURED_SCHEMA_IDS = [
  "google",
  "amazon",
  "trustpilot",
  "chat-whatsapp",
  "instagram",
  "chat-discord",
  "shopify",
  "airbnb",
];

const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${buildCanonicalUrl("/")}#organization`,
      name: "ReviewCraft",
      url: buildCanonicalUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: buildCanonicalUrl("/logo/logo.png"),
      },
      description:
        "Independent browser-based visual prototyping and interface design mockup suite.",
    },
    {
      "@type": "WebSite",
      "@id": `${buildCanonicalUrl("/")}#website`,
      url: buildCanonicalUrl("/"),
      name: "ReviewCraft",
      inLanguage: "en",
      publisher: {
        "@id": `${buildCanonicalUrl("/")}#organization`,
      },
    },
    {
      "@type": "WebApplication",
      "@id": `${buildCanonicalUrl("/")}#webapp`,
      name: HOME_TITLE,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: buildCanonicalUrl("/"),
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: `Browser-based visual prototyping workspace supporting ${PLATFORM_REGISTRY.length} review, chat, social media, e-commerce, and interface design templates.`,
    },
    {
      "@type": "ItemList",
      name: "Featured ReviewCraft Interface Templates",
      itemListElement: FEATURED_SCHEMA_IDS.map((id, idx) => {
        const entry = PLATFORM_REGISTRY.find((p) => p.id === id);
        return {
          "@type": "ListItem",
          position: idx + 1,
          name: entry?.name ?? id,
          url: buildCanonicalUrl(entry?.route ?? `/platform/${id}`),
        };
      }),
    },
  ],
};

export default function Page() {
  return (
    <>
      <Script
        id="homepage-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homepageSchema) }}
      />
      <HomePage />
    </>
  );
}
