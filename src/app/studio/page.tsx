import type { Metadata } from "next";
import { EditorWorkspace } from "@/components/editor/EditorWorkspace";
import { buildCanonicalUrl, safeJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: {
    absolute: "Multi-Device UI Mockup Editor | ReviewCraft Studio",
  },
  description:
    "Compare review, chat, and social mockups across 13 logical device frames, scoped design tokens, light/dark themes, and high-DPI PNG, JPEG, WebP, or PDF export.",
  alternates: {
    canonical: buildCanonicalUrl("/studio"),
  },
  openGraph: {
    title: "Multi-Device UI Mockup Editor | ReviewCraft Studio",
    description:
      "Interactive 3-panel UI mockup workspace with 13 logical device viewports and high-DPI image exports.",
    url: buildCanonicalUrl("/studio"),
    type: "website",
  },
};

export default function StudioPage() {
  const studioSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${buildCanonicalUrl("/studio")}#webapp`,
    name: "ReviewCraft Multi-Device Studio",
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    url: buildCanonicalUrl("/studio"),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Interactive multi-device interface mockup editor for inspecting responsive viewports, themes, and sample layouts in the browser.",
  };

  return (
    <>
      <script
        id="studio-webapp-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(studioSchema) }}
      />
      <EditorWorkspace initialPlatformId="google" />
    </>
  );
}
