import React from "react";
import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactSupportProvider } from "@/components/contact/ContactSupportContext";
import { ContactWorkspace } from "@/components/contact/ContactWorkspace";
import {
  ContactClosingSection,
  ContactResourceGrid,
} from "@/components/contact/ContactResourcesAndClosing";
import { PlatformSupportLinks } from "@/components/contact/PlatformSupportLinks";
import { ContactFAQ } from "@/components/contact/ContactFAQ";
import { buildCanonicalUrl, getSiteOrigin, safeJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Contact ReviewCraft – Support, Feedback & Feature Requests",
  description:
    "Contact ReviewCraft for technical support, bug reports, platform requests, design feedback, partnerships and questions about our visual prototyping tools.",
  alternates: {
    canonical: "/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Contact ReviewCraft – Support, Feedback & Feature Requests",
    description:
      "Get technical support, report bugs, suggest new platforms, share UI design feedback, or inquire about partnerships and policy matters.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${buildCanonicalUrl("/contact")}#webpage`,
        url: buildCanonicalUrl("/contact"),
        name: "Contact ReviewCraft – Support, Feedback & Feature Requests",
        description:
          "Contact and support center for ReviewCraft visual prototyping tools, bug reporting, platform suggestions, and policy inquiries.",
        isPartOf: {
          "@id": `${buildCanonicalUrl("/")}#website`,
        },
        about: {
          "@type": "Organization",
          name: "ReviewCraft",
          url: getSiteOrigin(),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: buildCanonicalUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact",
            item: buildCanonicalUrl("/contact"),
          },
        ],
      },
    ],
  };

  return (
    <div id="contact" className="min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <ContactHero />

      <ContactSupportProvider>
        <ContactWorkspace />
        <ContactResourceGrid />
        <PlatformSupportLinks />
      </ContactSupportProvider>

      <ContactFAQ />

      <ContactClosingSection />
    </div>
  );
}
