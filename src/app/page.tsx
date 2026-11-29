import type { Metadata } from "next";
import Script from "next/script";
import HomePage from "./home/page";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: "Free Review Generator & Review Mockup Tool | ReviewCraft",
  },
  description:
    "Create realistic review screenshots for Google, Amazon, Trustpilot and 35+ platforms. Free, no sign-up, in your browser - for design, demos and presentations.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Free Review Generator & Review Mockup Tool | ReviewCraft",
    description:
      "Create realistic review screenshots for Google, Amazon, Trustpilot and 35+ platforms. Free, no sign-up, in your browser - for design, demos and presentations.",
    url: "https://www.fakereviewgenerator.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Review Generator & Review Mockup Tool | ReviewCraft",
    description:
      "Create realistic review screenshots for Google, Amazon, Trustpilot and 35+ platforms. Free, no sign-up, in your browser - for design, demos and presentations.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a fake review generator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "On this site, it is a design tool that creates fictional, platform-style review screenshots for mockups, prototypes, demos and education. The reviews are simulated and must never be posted as genuine customer feedback.",
      },
    },
    {
      "@type": "Question",
      name: "Is ReviewCraft free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The generator is free, needs no sign-up, and runs entirely in your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Is it legal to use a review generator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Using one to design and test interfaces is a normal design practice. Posting generated reviews to live listings is prohibited by platform policies and by the FTC's fake-review rule in the United States.",
      },
    },
    {
      "@type": "Question",
      name: "Which platforms are supported?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "38 templates including Google, Amazon, Trustpilot, Yelp, Facebook, Airbnb, TripAdvisor, G2, Capterra, the App Store and Google Play, plus chat, payment and bill mockups.",
      },
    },
    {
      "@type": "Question",
      name: "Can I customize the name, rating and date?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes - name, username, avatar, stars, date, title, review text, images and engagement counts are all editable, with light and dark screen modes.",
      },
    },
    {
      "@type": "Question",
      name: "What formats can I export?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "PNG, JPEG and WEBP, with a simulation disclaimer embedded on preview, ready for Figma, slides and documents.",
      },
    },
    {
      "@type": "Question",
      name: "Is my data stored?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Generation happens in your browser; the text and images you enter are not stored on our servers.",
      },
    },
    {
      "@type": "Question",
      name: "Is ReviewCraft affiliated with Google or Amazon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. It is an independent tool; all platform names belong to their owners and are used descriptively.",
      },
    },
  ],
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ReviewCraft - Review Mockup Generator",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  url: "https://www.fakereviewgenerator.com/",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Create realistic review screenshots for Google, Amazon, Trustpilot and 35+ platforms. Free, no sign-up, runs in your browser - for UI design, demos and presentations.",
};

export default function Page() {
  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="software-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <HomePage />
    </>
  );
}
