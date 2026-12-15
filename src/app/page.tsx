import type { Metadata } from "next";
import Script from "next/script";
import HomePage from "./home/page";
import { PLATFORM_REGISTRY } from "@/config/platforms";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: "ReviewCraft – Review, Chat & Social Media Mockup Generator",
  },
  description:
    "Create customizable review, chat and social media interface mockups with ReviewCraft. Explore platform templates, responsive previews and visual design tools.",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "https://www.fakereviewgenerator.com/us",
      "en-GB": "https://www.fakereviewgenerator.com/gb",
      "en-CA": "https://www.fakereviewgenerator.com/ca",
      "en-AU": "https://www.fakereviewgenerator.com/au",
      "x-default": "https://www.fakereviewgenerator.com/",
    },
  },
  openGraph: {
    title: "ReviewCraft – Review, Chat & Social Media Mockup Generator",
    description:
      "Create customizable review, chat and social media interface mockups with ReviewCraft. Explore platform templates, responsive previews and visual design tools.",
    url: "https://www.fakereviewgenerator.com",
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
    title: "ReviewCraft – Review, Chat & Social Media Mockup Generator",
    description:
      "Create customizable review, chat and social media interface mockups with ReviewCraft. Explore platform templates, responsive previews and visual design tools.",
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
      "@id": "https://www.fakereviewgenerator.com/#organization",
      name: "ReviewCraft",
      url: "https://www.fakereviewgenerator.com/",
      description:
        "Independent browser-based visual prototyping and interface design mockup suite.",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.fakereviewgenerator.com/#website",
      url: "https://www.fakereviewgenerator.com/",
      name: "ReviewCraft",
      publisher: {
        "@id": "https://www.fakereviewgenerator.com/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.fakereviewgenerator.com/platforms?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://www.fakereviewgenerator.com/#webapp",
      name: "ReviewCraft – Review, Chat & Social Media Mockup Generator",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: "https://www.fakereviewgenerator.com/",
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
          url: `https://www.fakereviewgenerator.com${entry?.route ?? `/platform/${id}`}`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />
      <HomePage />
    </>
  );
}
