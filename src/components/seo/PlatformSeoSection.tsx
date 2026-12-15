import React from "react";
import type { SeoPlatformContent } from "@/content/types";
import { adaptSeoPlatformContent } from "@/lib/platform-content-adapter";
import { PlatformContent } from "@/components/platform-content/PlatformContent";

const BASE_URL = "https://www.fakereviewgenerator.com";

export function buildPlatformJsonLd(content: SeoPlatformContent) {
  const canonicalUrl = `${BASE_URL}${content.canonicalPath}`;
  const isFinancial = content.kind === "financial-education";

  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `${content.name} - ReviewCraft`,
      applicationCategory: isFinancial ? "Application" : "DesignApplication",
      operatingSystem: "Web",
      url: canonicalUrl,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: content.metaDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: content.categoryLabel,
          item: `${BASE_URL}${content.categoryRoute}`,
        },
        { "@type": "ListItem", position: 3, name: content.name, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to Use ${content.name}`,
      description: content.heroDescription,
      step: content.howToSteps.map((s, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: s.name,
        text: s.text,
      })),
    },
    ...(content.faqs.length > 0
      ? [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faqs.map((item) => ({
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
  ];
}

export const PlatformSeoSection: React.FC<{
  content: SeoPlatformContent;
  surface?: "light" | "dark";
  onFocusControl?: (tab: "content" | "design" | "device" | "media" | "settings") => void;
}> = ({ content, onFocusControl }) => {
  const adapted = adaptSeoPlatformContent(content);
  return <PlatformContent content={adapted} onFocusControl={onFocusControl} />;
};
