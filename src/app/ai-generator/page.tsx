import type { Metadata } from "next";
import Script from "next/script";
import AIReviewGeneratorPage from "@/components/ai-generator/AIReviewGeneratorPage";

export const metadata: Metadata = {
  title: {
    absolute: "AI Review Generator - AI-Assisted Review Mockups | ReviewCraft",
  },
  description:
    "Use AI assistance to draft review mockup text faster, then shape it into platform-style screenshots for design and testing. Free tool.",
  alternates: {
    canonical: "/ai-generator",
  },
  openGraph: {
    title: "AI Review Generator - AI-Assisted Review Mockups | ReviewCraft",
    description:
      "Use AI assistance to draft review mockup text faster, then shape it into platform-style screenshots for design and testing. Free tool.",
    url: "/ai-generator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Review Generator - AI-Assisted Review Mockups | ReviewCraft",
    description:
      "Use AI assistance to draft review mockup text faster, then shape it into platform-style screenshots for design and testing. Free tool.",
  },
};

const aiAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AI Review Generator - ReviewCraft",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  url: "https://www.fakereviewgenerator.com/ai-generator",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Use AI assistance to draft review mockup text faster, then shape it into platform-style screenshots for design and testing.",
};

export default function AIGeneratorPage() {
  return (
    <>
      <Script
        id="ai-generator-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiAppSchema) }}
      />
      <AIReviewGeneratorPage />
    </>
  );
}
