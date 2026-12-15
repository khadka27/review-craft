import React from "react";
import type { Metadata } from "next";
import AdUnit from "@/components/AdUnit";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactSupportProvider } from "@/components/contact/ContactSupportContext";
import { ContactWorkspace } from "@/components/contact/ContactWorkspace";
import {
  ContactClosingSection,
  ContactResourceGrid,
} from "@/components/contact/ContactResourcesAndClosing";
import { PlatformSupportLinks } from "@/components/contact/PlatformSupportLinks";
import { ContactFAQ } from "@/components/contact/ContactFAQ";
import { CONTACT_FAQ_DATA } from "@/components/contact/contact-faq-data";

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
        "@id": "https://www.fakereviewgenerator.com/contact#webpage",
        url: "https://www.fakereviewgenerator.com/contact",
        name: "Contact ReviewCraft – Support, Feedback & Feature Requests",
        description:
          "Contact and support center for ReviewCraft visual prototyping tools, bug reporting, platform suggestions, and policy inquiries.",
        isPartOf: {
          "@id": "https://www.fakereviewgenerator.com/#website",
        },
        about: {
          "@type": "Organization",
          name: "ReviewCraft",
          url: "https://www.fakereviewgenerator.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.fakereviewgenerator.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact",
            item: "https://www.fakereviewgenerator.com/contact",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: CONTACT_FAQ_DATA.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div id="contact" className="min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ContactHero />

      <ContactSupportProvider>
        <ContactWorkspace />
        <ContactResourceGrid />
        <PlatformSupportLinks />
      </ContactSupportProvider>

      <ContactFAQ />

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-6">
          <AdUnit variant="banner" />
          <AdUnit variant="native" />
        </div>
      </div>

      <ContactClosingSection />
    </div>
  );
}
