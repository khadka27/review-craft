"use client";

import { useState, useEffect, useRef } from "react";
import { ReviewData, Platform } from "@/types/review";
import { generateRandomReviewData } from "@/utils/dataGenerator";
import { ReviewForm } from "@/components/ReviewForm";
import { ReviewPreview } from "@/components/ReviewPreview";
import { Shield, Download } from "lucide-react";
import { trackPageView, trackPlatformSwitch } from "@/utils/analytics";
import { downloadComponentAsImage } from "@/utils/export";
import AdUnit from "@/components/AdUnit";

interface ReviewGeneratorPageProps {
  initialPlatform?: Platform;
  lockPlatform?: boolean;
  pageViewName?: string;
  heroTitle?: string;
  heroDescription?: string;
  theme?: {
    pageGradient: string;
    heroGradient: string;
    heroDescriptionColor: string;
    tipsCard: string;
    tipsHeading: string;
    tipsText: string;
    tipsBullet: string;
    disclaimerCard: string;
    disclaimerHeading: string;
    disclaimerText: string;
    disclaimerIcon: string;
  };
  platformCategory?: "social" | "ecommerce" | "professional" | "entertainment" | "business";
  features?: string[];
  useCases?: string[];
  faqs?: { q: string; a: string }[];
  extraContent?: React.ReactNode;
}

export function ReviewGeneratorPage({
  initialPlatform = "reddit",
  lockPlatform = false,
  pageViewName = "home_review_generator",
  heroTitle = "Create Review & Social Proof UI Mockups in Seconds",
  heroDescription = "Design realistic interface prototypes for presentations, product demos, landing pages, usability testing, and educational projects — without representing simulated content as genuine customer feedback.",
  theme,
  platformCategory,
  features,
  useCases,
  faqs,
  extraContent,
}: ReviewGeneratorPageProps) {
  const [reviewData, setReviewData] = useState<ReviewData>({
    id: "initial-review-1",
    name: "Alex Vance",
    username: "alexvance",
    avatar: "/images/default-avatar.jpg",
    gender: "random",
    platform: initialPlatform,
    title: "Outstanding design and build quality",
    content: "The review mockup generator works seamlessly for prototyping product landing pages and client feedback presentations.",
    rating: 5,
    date: new Date(),
    likes: 42,
    replies: 7,
    shares: 3,
    verified: true,
    deviceViewMode: "desktop",
    facebookContentType: "post",
    facebookViewMode: "desktop",
    appstoreTemplate: "editorial",
  });

  const previousPlatformRef = useRef<Platform>(initialPlatform);

  const generateCompleteRandomReview = async () => {
    const randomData = await generateRandomReviewData(reviewData.platform);
    setReviewData((prev) => ({ ...prev, ...randomData }));
  };

  const updateReviewData = (updates: Partial<ReviewData>) => {
    setReviewData((prev) => ({ ...prev, ...updates }));
  };

  useEffect(() => {
    trackPageView(pageViewName);
  }, [pageViewName]);

  useEffect(() => {
    if (previousPlatformRef.current !== reviewData.platform) {
      trackPlatformSwitch(previousPlatformRef.current, reviewData.platform);
      previousPlatformRef.current = reviewData.platform;
      generateCompleteRandomReview();
    }
  }, [reviewData.platform]);

  const activeTheme = theme || {
    pageGradient: "bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50",
    heroGradient: "bg-gradient-to-r from-purple-600 to-blue-600",
    heroDescriptionColor: "text-purple-100",
    tipsCard: "bg-blue-50 border border-blue-200",
    tipsHeading: "text-blue-900",
    tipsText: "text-blue-800",
    tipsBullet: "text-blue-600",
    disclaimerCard: "bg-yellow-50 border border-yellow-200",
    disclaimerHeading: "text-yellow-900",
    disclaimerText: "text-yellow-800",
    disclaimerIcon: "text-yellow-600",
  };

  return (
    <div className={`min-h-screen ${activeTheme.pageGradient}`}>
      <main className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="text-center mb-6 sm:mb-8 lg:mb-12">
          <div
            className={`${activeTheme.heroGradient} rounded-lg sm:rounded-xl p-4 sm:p-6 lg:p-8 text-white mb-6 sm:mb-8`}
          >
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 lg:mb-4 leading-tight">
              {heroTitle}
            </h1>
            <p
              className={`text-sm sm:text-base lg:text-lg ${activeTheme.heroDescriptionColor} max-w-3xl mx-auto leading-relaxed px-2 sm:px-0`}
            >
              {heroDescription}
            </p>
          </div>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          <div className="w-full">
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 lg:p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-4 sm:mb-6 gap-4">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Review
                </h2>
                <button
                  type="button"
                  aria-label="Download mockup as image"
                  onClick={() => {
                    const isMobile = (reviewData.deviceViewMode || "desktop") === "mobile";
                    downloadComponentAsImage(
                      "review-preview",
                      `review-${reviewData.platform}-${Date.now()}`,
                      { skipMobileResize: true, isMobile }
                    );
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-medium"
                >
                  <Download size={16} />
                  Download Image
                </button>
              </div>
              <div className="overflow-x-auto flex justify-center min-h-[360px] sm:min-h-[400px]">
                <ReviewPreview
                  reviewData={reviewData}
                  onRefresh={generateCompleteRandomReview}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="xl:col-span-2">
              <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 lg:p-6">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 text-center xl:text-left">
                  Generate Review
                </h2>
                <div className="w-full">
                  <ReviewForm
                    reviewData={reviewData}
                    onUpdate={updateReviewData}
                    onGenerateRandom={generateCompleteRandomReview}
                    showPlatformSelector={!lockPlatform}
                    platformCategory={platformCategory}
                  />
                </div>
              </div>
            </div>

            <div className="xl:col-span-1">
              <div
                className={`${activeTheme.tipsCard} rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6`}
              >
                <h3
                  className={`font-semibold ${activeTheme.tipsHeading} mb-3 sm:mb-4 flex items-center text-sm sm:text-base`}
                >
                  <span className="text-xl sm:text-2xl mr-2">💡</span> Tips for
                  Realistic Reviews
                </h3>
                <ul
                  className={`text-xs sm:text-sm ${activeTheme.tipsText} space-y-2 sm:space-y-3`}
                >
                  <li className="flex items-start">
                    <span
                      className={`${activeTheme.tipsBullet} mr-2 mt-1 text-xs`}
                    >
                      •
                    </span>
                    <span className="leading-relaxed">
                      Keep content natural and avoid overly promotional language
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span
                      className={`${activeTheme.tipsBullet} mr-2 mt-1 text-xs`}
                    >
                      •
                    </span>
                    <span className="leading-relaxed">
                      Use platform-appropriate language and tone
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span
                      className={`${activeTheme.tipsBullet} mr-2 mt-1 text-xs`}
                    >
                      •
                    </span>
                    <span className="leading-relaxed">
                      Adjust engagement metrics to realistic levels
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span
                      className={`${activeTheme.tipsBullet} mr-2 mt-1 text-xs`}
                    >
                      •
                    </span>
                    <span className="leading-relaxed">
                      Consider the posting date when setting context
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Adsterra 4:1 Native Banner */}
        <AdUnit variant="native" className="mt-8" />

        <div
          className={`mt-8 sm:mt-10 lg:mt-12 ${activeTheme.disclaimerCard} rounded-lg sm:rounded-lg p-3 sm:p-4 lg:p-6`}
        >
          <div className="flex items-start gap-2 sm:gap-3">
            <Shield
              className={`${activeTheme.disclaimerIcon} mt-1 flex-shrink-0`}
              size={16}
            />
            <div className="min-w-0">
              <h3
                className={`font-semibold ${activeTheme.disclaimerHeading} mb-1 sm:mb-2 text-sm sm:text-base`}
              >
                Important Disclaimer
              </h3>
              <p
                className={`${activeTheme.disclaimerText} text-xs sm:text-sm leading-relaxed`}
              >
                ReviewCraft is intended for mockups, prototypes, internal demos,
                design previews, sales materials, testing environments, and
                draft marketing assets. It must not be used to mislead
                customers, fabricate trust signals, impersonate real buyers, or
                present generated reviews as genuine public feedback. Any
                deceptive, infringing, or non-compliant use is strictly
                prohibited and may result in legal exposure, platform action,
                reputational damage, or other consequences. By using
                ReviewCraft, you remain responsible for ensuring that every
                screenshot, testimonial-style asset, or review layout is used
                only in lawful, clearly non-deceptive, and appropriate business
                or creative contexts.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic SEO Content Sections */}
        {(features || useCases || faqs) && (
          <div className="mt-12 sm:mt-16 lg:mt-24 space-y-12 sm:space-y-16">
            {/* Features & Use Cases Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {features && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className="p-2 bg-indigo-50 rounded-lg text-indigo-600">✨</span>
                    Key Features
                  </h2>
                  <ul className="space-y-4">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {useCases && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600">🚀</span>
                    Best Use Cases
                  </h2>
                  <ul className="space-y-4">
                    {useCases.map((useCase, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span className="leading-relaxed">{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Platform FAQs */}
            {faqs && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                  Frequently Asked Questions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  {faqs.map((faq, i) => (
                    <div key={i} className="space-y-3">
                      <h3 className="font-bold text-gray-900 text-lg leading-snug">
                        {faq.q}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {extraContent && (
          <div className="mt-12 sm:mt-16 lg:mt-24 border-t border-gray-200/50 pt-8 sm:pt-12">
            {extraContent}
          </div>
        )}
      </main>
    </div>
  );
}
