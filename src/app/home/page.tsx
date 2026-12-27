import React from "react";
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
          draftStorageKey="rc_draft_home"
          containerMaxWidthClass="max-w-[1440px]"
          pageViewName="home_generator_workspace"
        />
      </div>

      {/* 3 & 4. Featured Platforms + Searchable Platform Discovery */}
      <HomePlatformDiscovery />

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

      {/* 14. Restrained Final Conversion Section */}
      <HomeFinalCTA />
    </div>
  );
}
