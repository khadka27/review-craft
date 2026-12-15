import React from "react";
import type { Metadata } from "next";
import AdUnit from "@/components/AdUnit";
import {
  AboutHero,
  PlatformCapabilities,
  ProductShowcase,
} from "@/components/about/AboutHeroAndShowcase";
import { AboutStoryAndMission } from "@/components/about/AboutStoryAndMission";
import { AudienceSection, ProductBentoGrid } from "@/components/about/AboutBentoAndAudience";
import {
  PlatformLogoGrid,
  WorkflowAndPrinciples,
} from "@/components/about/AboutEcosystemAndWorkflow";
import {
  AboutCTA,
  AboutResources,
  PrivacySection,
  ResponsibleUseSection,
} from "@/components/about/AboutTrustAndFaq";
import { AboutFaqAccordion } from "@/components/about/AboutFaqAccordion";
import { ABOUT_FAQ_DATA } from "@/components/about/about-faq-data";
import { PLATFORM_REGISTRY } from "@/config/platforms";
import { CATEGORY_DIRECTORIES } from "@/config/category-directories";
import { DEVICE_REGISTRY } from "@/config/devices";
import { GUIDES } from "@/lib/guides-data";
import { BLOG_POSTS } from "@/lib/blog-data";
import type { EditorialHubItem } from "@/components/editorial/hub/ArticleSearch";

export const metadata: Metadata = {
  title: "About ReviewCraft – Visual Prototyping & Interface Design Tools",
  description:
    "Discover how ReviewCraft helps designers, developers, educators, and product teams prototype review cards, chat UIs, social layouts, and e-commerce interfaces responsibly.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About ReviewCraft – Visual Prototyping & Interface Design Tools",
    description:
      "Learn about ReviewCraft's multi-platform prototyping workspace, design principles, privacy transparency, and editorial resources.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  const totalGuidesAndArticles = GUIDES.length + BLOG_POSTS.length;

  const capabilityStats = [
    {
      value: `${PLATFORM_REGISTRY.length}`,
      label: "Supported platforms",
      detail: "Reviews, chat, social, travel, employment & e-commerce",
    },
    {
      value: `${CATEGORY_DIRECTORIES.length}`,
      label: "Platform categories",
      detail: "Curated collections with authentic brand identity icons",
    },
    {
      value: `${DEVICE_REGISTRY.length} + Desktop`,
      label: "Responsive frames",
      detail: "Instant 390px mobile and desktop layout testing",
    },
    {
      value: `${totalGuidesAndArticles}`,
      label: "Guides & articles",
      detail: "In-depth UI anatomy, contrast & design tutorials",
    },
  ];

  const featuredGuides: EditorialHubItem[] = GUIDES.slice(0, 3).map((guide) => ({
    slug: guide.slug,
    href: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    category: guide.category,
    publishedAt: guide.date,
    lastUpdated: guide.lastUpdated,
    readTime: guide.readTime,
    author: guide.author,
    relatedTools: guide.relatedTools ?? [],
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.fakereviewgenerator.com/about#webpage",
        url: "https://www.fakereviewgenerator.com/about",
        name: "About ReviewCraft – Visual Prototyping & Interface Design Tools",
        description:
          "Independent browser-based UI mockup and visual prototyping workspace built for designers, developers, educators, and QA teams.",
        isPartOf: {
          "@id": "https://www.fakereviewgenerator.com/#website",
        },
        about: {
          "@type": "Organization",
          name: "ReviewCraft",
          url: "https://www.fakereviewgenerator.com",
          description:
            "Browser-based visual prototyping and interface design mockup suite.",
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
            name: "About",
            item: "https://www.fakereviewgenerator.com/about",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: ABOUT_FAQ_DATA.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.textAnswer,
          },
        })),
      },
    ],
  };

  return (
    <div id="about" className="min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <AboutHero />
      <PlatformCapabilities stats={capabilityStats} />
      <ProductShowcase />
      <AboutStoryAndMission />
      <ProductBentoGrid />
      <AudienceSection />
      <PlatformLogoGrid />
      <WorkflowAndPrinciples />
      <ResponsibleUseSection />
      <PrivacySection />
      <AboutResources guides={featuredGuides} />
      <AboutFaqAccordion />

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-6">
          <AdUnit variant="banner" />
          <AdUnit variant="native" />
        </div>
      </div>

      <AboutCTA />
    </div>
  );
}
