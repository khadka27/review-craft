import React from "react";
import AdUnit from "@/components/AdUnit";
import { ReviewGeneratorPage } from "@/components/ReviewGeneratorPage";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeViewTracker } from "@/components/home/HomeViewTracker";
import { HomePlatformDiscovery } from "@/components/home/HomePlatformDiscovery";
import {
  HomeBentoGrid,
  HomeProductIntro,
  HomeWorkflow,
} from "@/components/home/HomeBentoAndIntro";
import {
  HomeAudienceAndUseCases,
  HomeCategoryShowcases,
} from "@/components/home/HomeShowcasesAndAudience";
import {
  HomeDesignGuides,
  HomeFinalCTA,
  HomeResponsibleDesignSection,
} from "@/components/home/HomeTrustGuidesCta";
import { HomeFaqAccordion } from "@/components/home/HomeFaqAccordion";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <HomeViewTracker />

      {/* 1. Typography-First Product Hero */}
      <HomeHero />

      {/* 2. Integrated Interactive Generator Workspace */}
      <div id="generator-workspace" className="scroll-mt-16">
        <ReviewGeneratorPage
          hideHero
          hideAds
          containerMaxWidthClass="max-w-[1440px]"
          pageViewName="home_generator_workspace"
        />
      </div>

      {/* 3 & 4. Featured Platforms + Searchable Platform Discovery */}
      <HomePlatformDiscovery />

      {/* Non-intrusive Adsterra Banner Slot between discovery and feature bento */}
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-4">
          <AdUnit variant="banner-468x60" minViewportWidth={520} />
          <AdUnit variant="banner-320x50" maxViewportWidth={519} />
          <AdUnit variant="banner-300x250" />
        </div>
      </div>

      {/* 5. Product Capabilities Bento Grid */}
      <HomeBentoGrid />

      {/* 6. What is ReviewCraft? */}
      <HomeProductIntro />

      {/* 7. Illustrated Creation Workflow */}
      <HomeWorkflow />

      {/* 8. Tabbed Interface Category Showcases */}
      <HomeCategoryShowcases />

      {/* 9 & 10. Target Audience & Practical Use Cases */}
      <HomeAudienceAndUseCases />

      {/* 11. Responsible Design & Privacy */}
      <HomeResponsibleDesignSection />

      {/* 12. Latest Design Guides */}
      <HomeDesignGuides />

      {/* 13. Accessible FAQ Accordion */}
      <HomeFaqAccordion />

      {/* Non-intrusive Native Ad Slot before Final CTA */}
      <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-10">
        <AdUnit variant="native" />
      </div>

      {/* 14. Restrained Final Conversion Section */}
      <HomeFinalCTA />
    </div>
  );
}
