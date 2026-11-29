"use client";

import { useEffect } from "react";
import Link from "next/link";
import { getPlatformIcon } from "@/components/SocialMediaIcons";
import { trackPageView, trackOutboundTemplateClick } from "@/utils/analytics";
import { ReviewGeneratorPage } from "@/components/ReviewGeneratorPage";
import { FileText } from "lucide-react";

type SupportedPlatformCard = {
  name: string;
  slug: string;
  subtitle: string;
};

const getPlatformHref = (slug: string) => {
  const paymentSlugs = [
    "paytm",
    "stripe",
    "googlepay",
    "applepay",
    "venmo",
    "upi",
    "phonepe",
    "fonepay",
    "cashapp",
  ];
  if (paymentSlugs.includes(slug)) {
    return `/payment/${slug}`;
  }
  if (slug.endsWith("-bill")) {
    return `/bill-generator/${slug.replace("-bill", "")}`;
  }
  return `/platform/${slug}`;
};

const HomePage = () => {
  useEffect(() => {
    trackPageView("home_landing_page");
  }, []);

  const supportedPlatforms: SupportedPlatformCard[] = [
    {
      name: "Amazon",
      subtitle: "Amazon-Style Review Interface Mockup",
      slug: "amazon",
    },
    {
      name: "Airbnb",
      subtitle: "Airbnb-Style Rental Feedback Layout",
      slug: "airbnb",
    },
    {
      name: "Booking",
      subtitle: "Booking-Style Rating Component",
      slug: "booking",
    },
    {
      name: "Custom Testimonials",
      subtitle: "Custom Testimonial Card Wireframe",
      slug: "testimonial",
    },
    {
      name: "Discord",
      subtitle: "Discord Community Chat Prototype",
      slug: "discord",
    },
    {
      name: "Ecommerce",
      subtitle: "Generic E-Commerce Review Layout",
      slug: "ecommerce",
    },
    {
      name: "Facebook",
      subtitle: "Social Review Interface Prototype",
      slug: "facebook",
    },
    {
      name: "Fiverr",
      subtitle: "Service Marketplace Feedback UI",
      slug: "fiverr",
    },
    {
      name: "Generic 1-Star",
      subtitle: "Critical Feedback Component Mockup",
      slug: "generic-1-star",
    },
    {
      name: "Generic 5-Star",
      subtitle: "Positive Testimonial Component Mockup",
      slug: "generic-5-star",
    },
    {
      name: "Google",
      subtitle: "Google-Style Review UI Mockup",
      slug: "google",
    },
    {
      name: "IMDb",
      subtitle: "Movie & Show Rating Layout",
      slug: "imdb",
    },
    {
      name: "Instagram",
      subtitle: "Instagram Post Comment Mockup",
      slug: "instagram",
    },
    {
      name: "LinkedIn",
      subtitle: "Professional Recommendation UI Prototype",
      slug: "linkedin",
    },
    {
      name: "Clutch",
      subtitle: "B2B Agency Review UI Layout",
      slug: "clutch",
    },
    {
      name: "BBB",
      subtitle: "Accredited Business Feedback Prototype",
      slug: "bbb",
    },
    {
      name: "Consumer Reports",
      subtitle: "Product Scorecard Interface Mockup",
      slug: "consumerreports",
    },
    {
      name: "G2",
      subtitle: "SaaS Software Review Card Prototype",
      slug: "g2",
    },
    {
      name: "Capterra",
      subtitle: "Software Listing Feedback UI",
      slug: "capterra",
    },
    {
      name: "Angi",
      subtitle: "Home Services Review UI Mockup",
      slug: "angi",
    },
    {
      name: "Play Store",
      subtitle: "Mobile App Rating Component UI",
      slug: "playstore",
    },
    {
      name: "App Store",
      subtitle: "iOS App Review Card Wireframe",
      slug: "appstore",
    },
    {
      name: "Reddit",
      subtitle: "Community Discussion Post Prototype",
      slug: "reddit",
    },
    {
      name: "Shopify",
      subtitle: "Shopify Store Review UI Layout",
      slug: "shopify",
    },
    {
      name: "Steam",
      subtitle: "Game Review Interface Prototype",
      slug: "steam",
    },
    {
      name: "TikTok",
      subtitle: "TikTok Social Comment UI Prototype",
      slug: "tiktok",
    },
    {
      name: "TripAdvisor",
      subtitle: "Travel Hospitality Review Mockup",
      slug: "tripadvisor",
    },
    {
      name: "Trustpilot",
      subtitle: "Trustpilot-Style Review Mockup",
      slug: "trustpilot",
    },
    {
      name: "Twitter",
      subtitle: "Social Feedback Tweet Prototype",
      slug: "twitter",
    },
    {
      name: "Yelp",
      subtitle: "Local Business Review Card Prototype",
      slug: "yelp",
    },
    {
      name: "YouTube",
      subtitle: "Video Comment UI Prototype",
      slug: "youtube",
    },
    {
      name: "Paytm",
      subtitle: "Payment Confirmation UI Prototype",
      slug: "paytm",
    },
    {
      name: "Stripe",
      subtitle: "Stripe Billing UI Mockup",
      slug: "stripe",
    },
    {
      name: "Google Pay",
      subtitle: "Digital Wallet Screen Prototype",
      slug: "googlepay",
    },
    {
      name: "Apple Pay",
      subtitle: "Apple Wallet Screen Wireframe",
      slug: "applepay",
    },
    {
      name: "Venmo",
      subtitle: "Peer-to-Peer Payment Feed UI",
      slug: "venmo",
    },
    {
      name: "UPI",
      subtitle: "Mobile Payment UI Mockup",
      slug: "upi",
    },
    {
      name: "PhonePe",
      subtitle: "Transaction Status Screen Prototype",
      slug: "phonepe",
    },
    {
      name: "Fonepay",
      subtitle: "Merchant Payment Screen UI",
      slug: "fonepay",
    },
    {
      name: "Cash App",
      subtitle: "Financial App UI Component",
      slug: "cashapp",
    },
    {
      name: "Amazon Invoice",
      subtitle: "E-Commerce Invoice PDF Layout",
      slug: "amazon-bill",
    },
    {
      name: "Walmart Invoice",
      subtitle: "Retail Receipt UI Wireframe",
      slug: "walmart-bill",
    },
    {
      name: "Supplement Receipt",
      subtitle: "Store Invoice Component Wireframe",
      slug: "supplement-bill",
    },
  ];
  const usefulness = [
    "Design realistic review UI screenshots quickly for prototypes and presentations.",
    "Maintain consistent visual hierarchy across landing page and app wireframes.",
    "Auto-generate realistic secondary elements to test layout wrapping and spacing.",
    "Export high-resolution design assets ready for pitch decks and usability tests.",
  ];

  const features = [
    {
      title: "Platform-Inspired UI Layouts",
      description:
        "Select from review card components designed to reflect common marketplace, app store, and social media UI patterns.",
    },
    {
      title: "Instant Mockup Generation",
      description:
        "Build polished visual prototypes in seconds without designing UI components from scratch in design software.",
    },
    {
      title: "Full Layout Customization",
      description:
        "Customize text, avatar images, star ratings, and timestamps to evaluate different interface display states.",
    },
    {
      title: "Built for Designers & Presenters",
      description:
        "Incorporate visual assets seamlessly into wireframes, client presentations, software QA decks, and design portfolios.",
    },
  ];

  const audience = [
    "UI/UX Designers & Wireframers",
    "Product Managers & QA Testers",
    "Educators & Design Students",
    "Digital Agencies & Growth Teams",
  ];

  const useCases = [
    {
      title: "Landing Page Wireframing",
      description:
        "Test review section layouts and customer feedback visual hierarchy during initial page design.",
    },
    {
      title: "Product Demos & Presentations",
      description:
        "Illustrate user feedback interfaces in client pitch decks before real user content is aggregated.",
    },
    {
      title: "Usability Testing & QA",
      description:
        "Evaluate how long-form and short-form user feedback text wraps across desktop and mobile screens.",
    },
    {
      title: "Design System & UI Components",
      description:
        "Benchmark rating components, badge alignments, and comment card styles against industry standards.",
    },
  ];

  const faqs = [
    {
      question: "What is a fake review generator?",
      answer:
        "On this site, it is a design tool that creates fictional, platform-style review screenshots for mockups, prototypes, demos and education. The reviews are simulated and must never be posted as genuine customer feedback.",
    },
    {
      question: "Is ReviewCraft free?",
      answer:
        "Yes. The generator is free, needs no sign-up, and runs entirely in your browser.",
    },
    {
      question: "Is it legal to use a review generator?",
      answer:
        "Using one to design and test interfaces is a normal design practice. Posting generated reviews to live listings is prohibited by platform policies and by the FTC's fake-review rule in the United States.",
    },
    {
      question: "Which platforms are supported?",
      answer:
        "38 templates including Google, Amazon, Trustpilot, Yelp, Facebook, Airbnb, TripAdvisor, G2, Capterra, the App Store and Google Play, plus chat, payment and bill mockups.",
    },
    {
      question: "Can I customize the name, rating and date?",
      answer:
        "Yes — name, username, avatar, stars, date, title, review text, images and engagement counts are all editable, with light and dark screen modes.",
    },
    {
      question: "What formats can I export?",
      answer:
        "PNG, JPEG and WEBP, with a simulation disclaimer embedded on preview, ready for Figma, slides and documents.",
    },
    {
      question: "Is my data stored?",
      answer:
        "No. Generation happens in your browser; the text and images you enter are not stored on our servers.",
    },
    {
      question: "Is ReviewCraft affiliated with Google or Amazon?",
      answer:
        "No. It is an independent tool; all platform names belong to their owners and are used descriptively.",
    },
  ];

  const popularUsPlatforms = [
    { name: "Google", slug: "google", label: "Google Review Mockup" },
    { name: "Amazon", slug: "amazon", label: "Amazon Product Review" },
    { name: "Trustpilot", slug: "trustpilot", label: "TrustBox Card Mockup" },
    { name: "Yelp", slug: "yelp", label: "Yelp Local Review" },
    { name: "Testimonials", slug: "testimonial", label: "Custom Testimonial Wall" },
    { name: "Facebook", slug: "facebook", label: "Facebook Recommendation" },
    { name: "Airbnb", slug: "airbnb", label: "Airbnb Guest Review" },
    { name: "TripAdvisor", slug: "tripadvisor", label: "Travel Review Card" },
    { name: "App Store", slug: "appstore", label: "iOS App Review" },
    { name: "Play Store", slug: "playstore", label: "Android Review Card" },
    { name: "G2", slug: "g2", label: "B2B SaaS Review" },
    { name: "Etsy", slug: "etsy", label: "Etsy Shop Review" },
    { name: "Walmart", slug: "walmart", label: "Walmart Product Review" },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* Responsible Use Notice Banner */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 text-center text-xs sm:text-sm text-amber-900 font-medium">
        <p className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
          <span>
            <strong>Responsible-Use Notice:</strong> All generated content is simulated and intended exclusively for visual design, UI/UX prototyping, software testing, and educational purposes.
          </span>
        </p>
      </div>

      <ReviewGeneratorPage
        heroTitle="Create Review & Social Proof UI Mockups in Seconds"
        heroDescription="Design realistic review cards for landing pages, product demos, pitch decks and usability tests — without designing UI components from scratch, and without ever passing a mockup off as a real customer review."
      />

      {/* Section 6: What Is ReviewCraft? */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Free • No Sign-Up • Runs in Your Browser
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              What Is ReviewCraft?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              ReviewCraft is a free, browser-based review generator for designers, marketers, developers and educators. Pick from 38 platform-inspired templates — Google, Amazon, Trustpilot, Yelp, Airbnb, the App Store and more — customize the name, avatar, star rating, date and review text, and export a polished PNG, JPEG or WEBP screenshot in seconds. Everything runs in your browser. Nothing you type is stored on our servers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 mb-2">
                Why designers use a review mockup generator
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                &ldquo;Lorem ipsum&rdquo; cannot show a client how a testimonial section will actually look. Real-shaped review cards reveal wrapping, spacing, hierarchy and mobile behavior before a single real review exists. Use ReviewCraft to wireframe landing pages, rehearse product demos, test long and short feedback text in QA, and build pitch decks that look finished.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 mb-2">
                Built for responsible use
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Generated reviews are fictional design assets. They are for mockups, prototypes, presentations, testing and education — never for posting to a live business listing or presenting as genuine customer feedback. Every export carries a simulation disclaimer on preview, and ReviewCraft is not affiliated with Google, Amazon, Meta, Trustpilot, Yelp, Apple or any platform shown in its templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Why ReviewCraft Is Essential for UI Prototyping
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              When wireframing landing pages, product pages, or pitch presentations, placeholder text like "Lorem Ipsum" fails to demonstrate how user feedback cards interact with your overall visual hierarchy. ReviewCraft allows you to quickly generate realistic UI components that streamline design review workflows.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {usefulness.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm"
              >
                <p className="text-sm font-medium text-gray-900 leading-6">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="platforms" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Popular in the USA quick-access row */}
          <div className="mb-14 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Popular in the USA
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-950">
                  Most-Requested US Review Mockup Templates
                </h2>
              </div>
              <Link
                href="/platform/testimonial"
                onClick={() => trackOutboundTemplateClick("homepage_popular_us", "testimonial")}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Explore Testimonial Wall →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {popularUsPlatforms.map((item) => (
                <Link
                  key={item.slug}
                  href={`/platform/${item.slug}`}
                  onClick={() => trackOutboundTemplateClick("homepage_popular_us", item.slug)}
                  className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors"
                >
                  <span className="shrink-0 text-gray-900">
                    {getPlatformIcon(item.slug, 20)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-gray-950 truncate">{item.name}</div>
                    <div className="text-[11px] text-gray-500 truncate">{item.label}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Platform Interface Templates Supported on ReviewCraft
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Explore platform-inspired review UI layouts designed to emulate industry-standard visual design patterns for prototyping and presentation use.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {supportedPlatforms.map((platform) => (
              <Link
                key={platform.slug}
                href={getPlatformHref(platform.slug)}
                className="rounded-2xl border border-gray-200 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0 text-gray-900">
                    {getPlatformIcon(platform.slug.replace("-bill", ""), 26) || (
                      <FileText size={26} className="text-emerald-600" />
                    )}
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-lg font-semibold text-gray-950 leading-tight">
                      {platform.name}
                    </div>
                    <div className="mt-1 text-sm text-gray-600 leading-snug">
                      {platform.subtitle}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-8 text-center text-xs sm:text-sm text-gray-500 max-w-3xl mx-auto">
            Disclaimer: ReviewCraft is an independent design and prototyping tool and is not affiliated with or endorsed by any platform shown in its templates.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              How to Create a Review UI Mockup
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              ReviewCraft makes visual prototyping quick and intuitive. Create review card assets in four simple steps:
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Select a UI Template",
                description:
                  "Choose the review layout component style that matches your design system or presentation requirements.",
              },
              {
                title: "Configure Layout Parameters",
                description:
                  "Set rating scores, reviewer avatar types, dates, and component options to reflect your target interface.",
              },
              {
                title: "Customize Feedback Content",
                description:
                  "Input custom feedback text or use example text options to evaluate typography wrapping and spacing.",
              },
              {
                title: "Export Visual Prototype",
                description:
                  "Export your mockup image directly into PNG or JPEG format with embedded simulation disclaimers.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-600 leading-7">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Key Features for UI/UX Prototyping
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Designed specifically to meet the speed and flexibility needs of modern design workflows.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-gray-950">
                  {feature.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Who Uses ReviewCraft?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              ReviewCraft supports digital creators who require rapid visual mockup generation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {audience.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm"
              >
                <p className="text-sm font-medium text-gray-900 leading-6">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Prototyping Use Cases Across Product & Design
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Visual review components play a pivotal role in modern web interfaces and product presentations.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-indigo-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-800 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-4">
              <FileText size={14} /> UI/UX & Design Resource Center
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Learn About Review UI Mockups & Social Proof Design
            </h2>
            <p className="mt-4 text-lg text-indigo-200">
              Read our educational guides on UI component layout, accessibility standards, and responsible prototyping.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-indigo-900/60 border border-indigo-800/80 rounded-2xl p-6 hover:border-indigo-700 transition-colors">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">FTC Compliance • Newest</span>
              <h3 className="mt-3 text-xl font-bold text-white">
                <Link
                  href="/blog/are-fake-reviews-illegal-us-ftc-rule"
                  onClick={() => trackOutboundTemplateClick("homepage_resources", "blog_ftc_rule")}
                  className="hover:underline"
                >
                  Are Fake Reviews Illegal in the US? The FTC Rule, Explained
                </Link>
              </h3>
              <p className="mt-2 text-sm text-indigo-200 leading-relaxed">
                Understand what the US FTC fake-review rule prohibits, what remains compliant for design mockups and prototypes, and how to present social proof legally.
              </p>
            </div>

            <div className="bg-indigo-900/60 border border-indigo-800/80 rounded-2xl p-6 hover:border-indigo-700 transition-colors">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">UI/UX Design</span>
              <h3 className="mt-3 text-xl font-bold text-white">
                <Link
                  href="/guides/review-mockups"
                  onClick={() => trackOutboundTemplateClick("homepage_resources", "guide_review_mockups")}
                  className="hover:underline"
                >
                  The Complete Guide to Designing Review UI Mockups
                </Link>
              </h3>
              <p className="mt-2 text-sm text-indigo-200 leading-relaxed">
                Discover principles for integrating customer feedback visual cards into high-converting website landing page wireframes.
              </p>
            </div>

            <div className="bg-indigo-900/60 border border-indigo-800/80 rounded-2xl p-6 hover:border-indigo-700 transition-colors">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Ethics &amp; Policy</span>
              <h3 className="mt-3 text-xl font-bold text-white">
                <Link
                  href="/guides/ethical-social-proof"
                  onClick={() => trackOutboundTemplateClick("homepage_resources", "guide_ethical_social_proof")}
                  className="hover:underline"
                >
                  Ethical Standards in Social Proof Design
                </Link>
              </h3>
              <p className="mt-2 text-sm text-indigo-200 leading-relaxed">
                Understand legal standards, consumer protection, and responsible usage parameters for simulated design mockups.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-colors shadow-sm"
            >
              Explore All 10 Design Guides
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm border border-indigo-700 transition-colors"
            >
              Read Design &amp; Compliance Blog
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Answers on browser-based mockup generation, supported templates, export formats, and US compliance.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-base sm:text-lg font-semibold text-gray-950 mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
