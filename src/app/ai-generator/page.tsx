import type { Metadata } from "next";
import Script from "next/script";
import AIReviewGeneratorPage from "@/components/ai-generator/AIReviewGeneratorPage";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: {
    absolute: "Sample Review Text Generator for UI Testing | ReviewCraft",
  },
  description:
    "Generate fictional sample review copy in short, medium, and long lengths for UI testing, layout QA, and Figma wireframes—strictly labeled for design use.",
  alternates: {
    canonical: buildCanonicalUrl("/ai-generator"),
  },
  openGraph: {
    title: "Sample Review Text Generator for UI Testing | ReviewCraft",
    description:
      "Generate fictional sample review copy in varied lengths for UI layout testing and preview directly inside ReviewCraft.",
    url: buildCanonicalUrl("/ai-generator"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sample Review Text Generator for UI Testing | ReviewCraft",
    description:
      "Generate fictional sample review copy in varied lengths for UI layout testing and preview directly inside ReviewCraft.",
  },
};

const aiAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Sample Review Text Generator for UI Testing - ReviewCraft",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  url: buildCanonicalUrl("/ai-generator"),
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Browser-based sample review copy generator for UI layout testing, Storybook fixtures, and Figma prototypes.",
};

export default function AIGeneratorPage() {
  return (
    <>
      <Script
        id="ai-generator-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(aiAppSchema) }}
      />
      <AIReviewGeneratorPage />
    </>
  );
}
