"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { trackPageView, trackOutboundTemplateClick } from "@/utils/analytics";
import { ReviewGeneratorPage } from "@/components/ReviewGeneratorPage";
import AdUnit from "@/components/AdUnit";
import {
  FileText,
  Zap,
  Layers,
  Sliders,
  Download,
  Layout,
  Briefcase,
  Palette,
  TestTube2,
  GraduationCap,
  Users,
  Rocket,
  Component,
  ArrowUp,
  Search,
  X,
} from "lucide-react";

type PlatformCategory = "reviews" | "payments" | "invoices" | "chats";
type PlatformRegion = "au" | "cn" | "global";

type SupportedPlatformCard = {
  name: string;
  slug: string;
  subtitle: string;
  category: PlatformCategory;
  region?: PlatformRegion;
};

const getPlatformHref = (platform: SupportedPlatformCard) => {
  if (platform.category === "chats") {
    return `/chat/${platform.slug}`;
  }
  if (platform.category === "payments") {
    return `/payment/${platform.slug}`;
  }
  if (platform.category === "invoices") {
    return `/bill-generator/${platform.slug.replace("-bill", "")}`;
  }
  return `/platform/${platform.slug}`;
};

const renderPlatformCardIcon = (platform: SupportedPlatformCard) => {
  const slug = platform.slug.replace(/-bill$/, "");
  return (
    <PlatformLogo
      platform={slug === "custom" ? "supplement" : slug}
      size={40}
      theme="light"
      withContainer
      decorative
    />
  );
};

const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState<"all" | PlatformCategory>("all");
  const [regionFilter, setRegionFilter] = useState<"all" | "au" | "cn">("all");
  const [templateQuery, setTemplateQuery] = useState("");

  useEffect(() => {
    trackPageView("home_landing_page");
  }, []);

  const supportedPlatforms: SupportedPlatformCard[] = [
    {
      name: "Amazon",
      subtitle: "Amazon-Style Review Interface Mockup",
      slug: "amazon",
      category: "reviews",
    },
    {
      name: "Airbnb",
      subtitle: "Airbnb-Style Rental Feedback Layout",
      slug: "airbnb",
      category: "reviews",
    },
    {
      name: "Booking",
      subtitle: "Booking-Style Rating Component",
      slug: "booking",
      category: "reviews",
    },
    {
      name: "Custom Testimonials",
      subtitle: "Custom Testimonial Card Wireframe",
      slug: "testimonial",
      category: "reviews",
    },
    {
      name: "Discord",
      subtitle: "Discord Community Chat Prototype",
      slug: "discord",
      category: "reviews",
    },
    {
      name: "Ecommerce",
      subtitle: "Generic E-Commerce Review Layout",
      slug: "ecommerce",
      category: "reviews",
    },
    {
      name: "Facebook",
      subtitle: "Social Review Interface Prototype",
      slug: "facebook",
      category: "reviews",
    },
    {
      name: "Fiverr",
      subtitle: "Service Marketplace Feedback UI",
      slug: "fiverr",
      category: "reviews",
    },
    {
      name: "Generic 1-Star",
      subtitle: "Critical Feedback Component Mockup",
      slug: "generic-1-star",
      category: "reviews",
    },
    {
      name: "Generic 5-Star",
      subtitle: "Positive Testimonial Component Mockup",
      slug: "generic-5-star",
      category: "reviews",
    },
    {
      name: "Google",
      subtitle: "Google-Style Review UI Mockup",
      slug: "google",
      category: "reviews",
    },
    {
      name: "IMDb",
      subtitle: "Movie & Show Rating Layout",
      slug: "imdb",
      category: "reviews",
    },
    {
      name: "Instagram",
      subtitle: "Instagram Post Comment Mockup",
      slug: "instagram",
      category: "reviews",
    },
    {
      name: "LinkedIn",
      subtitle: "Professional Recommendation UI Prototype",
      slug: "linkedin",
      category: "reviews",
    },
    {
      name: "Clutch",
      subtitle: "B2B Agency Review UI Layout",
      slug: "clutch",
      category: "reviews",
    },
    {
      name: "BBB",
      subtitle: "Accredited Business Feedback Prototype",
      slug: "bbb",
      category: "reviews",
    },
    {
      name: "Consumer Reports",
      subtitle: "Product Scorecard Interface Mockup",
      slug: "consumerreports",
      category: "reviews",
    },
    {
      name: "G2",
      subtitle: "SaaS Software Review Card Prototype",
      slug: "g2",
      category: "reviews",
    },
    {
      name: "Capterra",
      subtitle: "Software Listing Feedback UI",
      slug: "capterra",
      category: "reviews",
    },
    {
      name: "Angi",
      subtitle: "Home Services Review UI Mockup",
      slug: "angi",
      category: "reviews",
    },
    {
      name: "Play Store",
      subtitle: "Mobile App Rating Component UI",
      slug: "playstore",
      category: "reviews",
    },
    {
      name: "App Store",
      subtitle: "iOS App Review Card Wireframe",
      slug: "appstore",
      category: "reviews",
    },
    {
      name: "Reddit",
      subtitle: "Community Discussion Post Prototype",
      slug: "reddit",
      category: "reviews",
    },
    {
      name: "Shopify",
      subtitle: "Shopify Store Review UI Layout",
      slug: "shopify",
      category: "reviews",
    },
    {
      name: "Steam",
      subtitle: "Game Review Interface Prototype",
      slug: "steam",
      category: "reviews",
    },
    {
      name: "TikTok",
      subtitle: "TikTok Social Comment UI Prototype",
      slug: "tiktok",
      category: "reviews",
    },
    {
      name: "TripAdvisor",
      subtitle: "Travel Hospitality Review Mockup",
      slug: "tripadvisor",
      category: "reviews",
    },
    {
      name: "Trustpilot",
      subtitle: "Trustpilot-Style Review Mockup",
      slug: "trustpilot",
      category: "reviews",
    },
    {
      name: "Twitter",
      subtitle: "Social Feedback Tweet Prototype",
      slug: "twitter",
      category: "reviews",
    },
    {
      name: "Yelp",
      subtitle: "Local Business Review Card Prototype",
      slug: "yelp",
      category: "reviews",
    },
    {
      name: "YouTube",
      subtitle: "Video Comment UI Prototype",
      slug: "youtube",
      category: "reviews",
    },
    {
      name: "Paytm",
      subtitle: "Payment Confirmation UI Prototype",
      slug: "paytm",
      category: "payments",
    },
    {
      name: "Stripe",
      subtitle: "Stripe Billing UI Mockup",
      slug: "stripe",
      category: "payments",
    },
    {
      name: "Google Pay",
      subtitle: "Digital Wallet Screen Prototype",
      slug: "googlepay",
      category: "payments",
    },
    {
      name: "Apple Pay",
      subtitle: "Apple Wallet Screen Wireframe",
      slug: "applepay",
      category: "payments",
    },
    {
      name: "Venmo",
      subtitle: "Peer-to-Peer Payment Feed UI",
      slug: "venmo",
      category: "payments",
    },
    {
      name: "UPI",
      subtitle: "Mobile Payment UI Mockup",
      slug: "upi",
      category: "payments",
    },
    {
      name: "PhonePe",
      subtitle: "Transaction Status Screen Prototype",
      slug: "phonepe",
      category: "payments",
    },
    {
      name: "Fonepay",
      subtitle: "Merchant Payment Screen UI",
      slug: "fonepay",
      category: "payments",
    },
    {
      name: "Cash App",
      subtitle: "Financial App UI Component",
      slug: "cashapp",
      category: "payments",
    },
    {
      name: "Amazon Invoice",
      subtitle: "E-Commerce Invoice PDF Layout",
      slug: "amazon-bill",
      category: "invoices",
    },
    {
      name: "Walmart Invoice",
      subtitle: "Retail Receipt UI Wireframe",
      slug: "walmart-bill",
      category: "invoices",
    },
    {
      name: "Supplement Receipt",
      subtitle: "Store Invoice Component Wireframe",
      slug: "supplement-bill",
      category: "invoices",
    },
    {
      name: "WhatsApp",
      subtitle: "WhatsApp Chat Thread UI Mockup",
      slug: "whatsapp",
      category: "chats",
    },
    {
      name: "Messenger",
      subtitle: "Facebook Messenger Conversation UI",
      slug: "messenger",
      category: "chats",
    },
    {
      name: "Instagram DM",
      subtitle: "Instagram Direct Message Screen UI",
      slug: "instagram",
      category: "chats",
    },
    {
      name: "Telegram",
      subtitle: "Telegram Chat & Channel Mockup",
      slug: "telegram",
      category: "chats",
    },
    {
      name: "X / Twitter DM",
      subtitle: "Social Direct Message Screen UI",
      slug: "twitter",
      category: "chats",
    },
    {
      name: "Discord Chat",
      subtitle: "Discord Channel Message Mockup",
      slug: "discord",
      category: "chats",
    },
    {
      name: "iMessage",
      subtitle: "iOS SMS & iMessage Thread Mockup",
      slug: "imessage",
      category: "chats",
    },
    // ── Australia (AU) Payment & Review Templates ──────────────────────
    {
      name: "PayID",
      subtitle: "AU Instant Transfer (NPP) · Simulated",
      slug: "payid",
      category: "payments",
      region: "au",
    },
    {
      name: "Afterpay",
      subtitle: "AU 4-Instalment BNPL Checkout UI",
      slug: "afterpay",
      category: "payments",
      region: "au",
    },
    {
      name: "Zip Pay",
      subtitle: "AU BNPL Payment Screen Mockup",
      slug: "zip",
      category: "payments",
      region: "au",
    },
    {
      name: "Osko by BPAY",
      subtitle: "AU Faster Bank Transfer · Simulated",
      slug: "osko",
      category: "payments",
      region: "au",
    },
    {
      name: "BPAY",
      subtitle: "AU Bill Payment Receipt · Simulated",
      slug: "bpay",
      category: "payments",
      region: "au",
    },
    {
      name: "Beem",
      subtitle: "Australian P2P Wallet Screen UI",
      slug: "beem",
      category: "payments",
      region: "au",
    },
    {
      name: "Google AU Reviews",
      subtitle: "Localised Australian Google Maps Card",
      slug: "google-au",
      category: "reviews",
      region: "au",
    },
    {
      name: "ProductReview AU",
      subtitle: "ProductReview.com.au Buyer Card",
      slug: "productreview",
      category: "reviews",
      region: "au",
    },
    {
      name: "hipages",
      subtitle: "Australian Tradie Job Review Card",
      slug: "hipages",
      category: "reviews",
      region: "au",
    },
    {
      name: "Airtasker",
      subtitle: "AU Task Completion Review Card",
      slug: "airtasker",
      category: "reviews",
      region: "au",
    },
    {
      name: "Oneflare",
      subtitle: "Verified Hire Quote Review Card",
      slug: "oneflare",
      category: "reviews",
      region: "au",
    },
    {
      name: "Word of Mouth AU",
      subtitle: "Australian Local Business Review Card",
      slug: "wordofmouth",
      category: "reviews",
      region: "au",
    },
    // ── China / Traveller & Cross-Border Templates ─────────────────────
    {
      name: "Alipay (支付宝)",
      subtitle: "Alipay Payment Success Screen UI",
      slug: "alipay",
      category: "payments",
      region: "cn",
    },
    {
      name: "WeChat Pay (微信支付)",
      subtitle: "WeChat Green Wallet Confirmation UI",
      slug: "wechatpay",
      category: "payments",
      region: "cn",
    },
    {
      name: "UnionPay (银联)",
      subtitle: "Cloud QuickPass Card Approval UI",
      slug: "unionpay",
      category: "payments",
      region: "cn",
    },
    {
      name: "Dianping (大众点评)",
      subtitle: "Taste, Ambience & Service Card",
      slug: "dianping",
      category: "reviews",
      region: "cn",
    },
    {
      name: "Trip.com",
      subtitle: "Verified Stay Travel Review Card",
      slug: "tripcom",
      category: "reviews",
      region: "cn",
    },
    {
      name: "Xiaohongshu (RED)",
      subtitle: "Social Discovery Review Note UI",
      slug: "xiaohongshu",
      category: "reviews",
      region: "cn",
    },
    {
      name: "Taobao (淘宝)",
      subtitle: "SKU Buyer Feedback Review Card",
      slug: "taobao",
      category: "reviews",
      region: "cn",
    },
    {
      name: "JD.com (京东)",
      subtitle: "PLUS Verified Electronics Review",
      slug: "jd",
      category: "reviews",
      region: "cn",
    },
    // Phase 1 & 2 Expansion Platforms
    { name: "Pinterest", subtitle: "Vertical 2:3 Pin & Board Preview", slug: "pinterest", category: "reviews" },
    { name: "Threads", subtitle: "Meta Thread-Rail Post Prototype", slug: "threads", category: "reviews" },
    { name: "Twitch", subtitle: "Stream Header & Chat Overlay UI", slug: "twitch", category: "reviews" },
    { name: "Bluesky", subtitle: "Federated AT-Handle Feed Card", slug: "bluesky", category: "reviews" },
    { name: "Glassdoor", subtitle: "Employer Pros/Cons Review Card", slug: "glassdoor", category: "reviews" },
    { name: "Indeed", subtitle: "Workplace & Salary Range UI Card", slug: "indeed", category: "reviews" },
    { name: "Temu", subtitle: "Deal & SKU Marketplace Review UI", slug: "temu", category: "reviews" },
    { name: "SHEIN", subtitle: "Apparel Fit Gauge Review Layout", slug: "shein", category: "reviews" },
    { name: "Target", subtitle: "Verified Purchaser Guest Review UI", slug: "target", category: "reviews" },
    { name: "Costco", subtitle: "Warehouse Member Product Review UI", slug: "costco", category: "reviews" },
    { name: "Vinted", subtitle: "Buyer Protection Recommerce Card", slug: "vinted", category: "reviews" },
    { name: "Product Hunt", subtitle: "Launch Upvote & Maker Thread UI", slug: "product-hunt", category: "reviews" },
    { name: "Houzz", subtitle: "Home Pro & Cost Bracket Review", slug: "houzz", category: "reviews" },
    { name: "Reviews.io", subtitle: "Verified Buyer Trust Widget UI", slug: "reviews-io", category: "reviews" },
    { name: "Signal", subtitle: "Private Encrypted Messaging UI", slug: "signal", category: "chats" },
    { name: "Slack", subtitle: "Workplace Left-Rail Channel UI", slug: "slack", category: "chats" },
    { name: "Microsoft Teams", subtitle: "Fluent UI Workspace Chat Card", slug: "microsoft-teams", category: "chats" },
    { name: "Snapchat Chat", subtitle: "Vertical Color-Rail Chat Mockup", slug: "snapchat", category: "chats" },
  ];
  const usefulness = [
    {
      text: "Design realistic review UI screenshots quickly for prototypes and presentations.",
      icon: Zap,
    },
    {
      text: "Maintain consistent visual hierarchy across landing page and app wireframes.",
      icon: Layers,
    },
    {
      text: "Auto-generate realistic secondary elements to test layout wrapping and spacing.",
      icon: Sliders,
    },
    {
      text: "Export high-resolution design assets ready for pitch decks and usability tests.",
      icon: Download,
    },
  ];

  const features = [
    {
      title: "Platform-Inspired UI Layouts",
      description:
        "Select from review card components designed to reflect common marketplace, app store, and social media UI patterns.",
      icon: Layout,
    },
    {
      title: "Instant Mockup Generation",
      description:
        "Build polished visual prototypes in seconds without designing UI components from scratch in design software.",
      icon: Zap,
    },
    {
      title: "Full Layout Customization",
      description:
        "Customize text, avatar images, star ratings, and timestamps to evaluate different interface display states.",
      icon: Sliders,
    },
    {
      title: "Built for Designers & Presenters",
      description:
        "Incorporate visual assets seamlessly into wireframes, client presentations, software QA decks, and design portfolios.",
      icon: Briefcase,
    },
  ];

  const audience = [
    { label: "UI/UX Designers & Wireframers", icon: Palette },
    { label: "Product Managers & QA Testers", icon: TestTube2 },
    { label: "Educators & Design Students", icon: GraduationCap },
    { label: "Digital Agencies & Growth Teams", icon: Users },
  ];

  const useCases = [
    {
      title: "Landing Page Wireframing",
      description:
        "Test review section layouts and customer feedback visual hierarchy during initial page design.",
      icon: Layout,
    },
    {
      title: "Product Demos & Presentations",
      description:
        "Illustrate user feedback interfaces in client pitch decks before real user content is aggregated.",
      icon: Rocket,
    },
    {
      title: "Usability Testing & QA",
      description:
        "Evaluate how long-form and short-form user feedback text wraps across desktop and mobile screens.",
      icon: TestTube2,
    },
    {
      title: "Design System & UI Components",
      description:
        "Benchmark rating components, badge alignments, and comment card styles against industry standards.",
      icon: Component,
    },
  ];

  const categoryTabs: { key: "all" | PlatformCategory; label: string; count: number }[] = [
    { key: "all", label: "All Templates", count: supportedPlatforms.length },
    {
      key: "reviews",
      label: "Reviews",
      count: supportedPlatforms.filter((p) => p.category === "reviews").length,
    },
    {
      key: "payments",
      label: "Payments",
      count: supportedPlatforms.filter((p) => p.category === "payments").length,
    },
    {
      key: "invoices",
      label: "Invoices",
      count: supportedPlatforms.filter((p) => p.category === "invoices").length,
    },
    {
      key: "chats",
      label: "Chats",
      count: supportedPlatforms.filter((p) => p.category === "chats").length,
    },
  ];

  const visiblePlatforms = supportedPlatforms.filter((p) => {
    const matchesCat = activeCategory === "all" || p.category === activeCategory;
    const matchesRegion = regionFilter === "all" || p.region === regionFilter;
    const q = templateQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q);
    return matchesCat && matchesRegion && matchesQuery;
  });

  const faqs = [
    {
      question: "What is a review UI mockup generator?",
      answer:
        "ReviewCraft is a design and QA tool that creates fictional, platform-style review screenshots for mockups, prototypes, usability tests, demos, and education. Generated reviews are simulated and must never be posted as genuine customer feedback.",
    },
    {
      question: "Is ReviewCraft free?",
      answer:
        "Yes. The generator is free, needs no sign-up, and runs entirely in your browser.",
    },
    {
      question: "Is it legal to use a review mockup generator?",
      answer:
        "Using simulated cards to design and test UI interfaces is standard design practice. Publishing fabricated reviews to live business listings is prohibited by platform policies and by consumer protection rules in the US (FTC), UK (CMA/DMCC Act), Canada, and Australia (ACCC).",
    },
    {
      question: "Which platforms are supported?",
      answer:
        "50+ templates including Google, Google AU, Amazon, Trustpilot, Yelp, ProductReview AU, hipages, Dianping, Trip.com, Facebook, Airbnb, G2, Capterra, App Store, and Google Play, plus chat, payment and bill mockups.",
    },
    {
      question: "Can I customize the name, rating and date?",
      answer:
        "Yes - name, username, avatar, stars, date, title, review text, images and engagement counts are all editable, with light and dark screen modes.",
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
            <strong>Responsible-Use Notice:</strong> All generated content is simulated and intended exclusively for visual design, UI/UX prototyping, software testing, and  purposes.
          </span>
        </p>
      </div>

      <ReviewGeneratorPage
        heroTitle="Create Review & Social Proof UI Mockups in Seconds"
        heroDescription="Design realistic review cards for landing pages, product demos, pitch decks and usability tests - without designing UI components from scratch, and without ever passing a mockup off as a real customer review."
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
              ReviewCraft is a free, browser-based review generator for designers, marketers, developers and educators. Pick from 38 platform-inspired templates - Google, Amazon, Trustpilot, Yelp, Airbnb, the App Store and more - customize the name, avatar, star rating, date and review text, and export a polished PNG, JPEG or WEBP screenshot in seconds. Everything runs in your browser. Nothing you type is stored on our servers.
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
                Generated reviews are fictional design assets. They are for mockups, prototypes, presentations, testing and education - never for posting to a live business listing or presenting as genuine customer feedback. Every export carries a simulation disclaimer on preview, and ReviewCraft is not affiliated with Google, Amazon, Meta, Trustpilot, Yelp, Apple or any platform shown in its templates.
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
            {usefulness.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:border-indigo-200 transition-colors"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={20} />
                  </div>
                  <p className="text-sm font-medium text-gray-900 leading-6">
                    {item.text}
                  </p>
                </div>
              );
            })}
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
                  <span className="shrink-0">
                    <PlatformLogo
                      platform={item.slug}
                      size={28}
                      theme="light"
                      withContainer
                      decorative
                    />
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

          {/* Search Bar + Region Quick Filter + Category Tabs */}
          <div className="mt-8 space-y-4">
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={templateQuery}
                  onChange={(e) => setTemplateQuery(e.target.value)}
                  placeholder="Search PayID, Afterpay, Google AU, Alipay, Dianping, Amazon..."
                  aria-label="Search platform templates"
                  className="w-full pl-11 pr-10 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                {templateQuery && (
                  <button
                    type="button"
                    onClick={() => setTemplateQuery("")}
                    aria-label="Clear template search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {categoryTabs.map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${isActive
                      ? "bg-[#6366F1] text-white border-[#6366F1] shadow-sm"
                      : "bg-white text-gray-700 border-gray-200 hover:border-indigo-300 hover:text-indigo-700"
                      }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] ${isActive ? "bg-white/20 text-white" : "bg-slate-100 text-gray-600"
                        }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}

              <span className="hidden sm:inline-block h-5 w-px bg-gray-300 mx-1" aria-hidden="true" />

              {[
                { key: "all", label: "All Regions" },
                { key: "au", label: "🇦🇺 Australia" },
                { key: "cn", label: "🇨🇳 China & Travel" },
              ].map((reg) => {
                const active = regionFilter === reg.key;
                return (
                  <button
                    key={reg.key}
                    type="button"
                    onClick={() => setRegionFilter(reg.key as "all" | "au" | "cn")}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${active
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-gray-700 border-gray-200 hover:border-slate-400"
                      }`}
                  >
                    {reg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {visiblePlatforms.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 text-center max-w-lg mx-auto shadow-sm">
              <p className="text-base font-bold text-gray-900">No matching templates found</p>
              <p className="mt-1 text-xs sm:text-sm text-gray-500">
                Try another keyword like &ldquo;PayID&rdquo;, &ldquo;Afterpay&rdquo;, &ldquo;Google AU&rdquo;, or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTemplateQuery("");
                  setActiveCategory("all");
                  setRegionFilter("all");
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {visiblePlatforms.map((platform) => (
                <Link
                  key={`${platform.category}-${platform.slug}`}
                  href={getPlatformHref(platform)}
                  onClick={() =>
                    trackOutboundTemplateClick("homepage_platform_grid", `${platform.category}_${platform.slug}`)
                  }
                  className="rounded-2xl border border-gray-200 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0 text-gray-900">
                      {renderPlatformCardIcon(platform)}
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="text-base sm:text-lg font-semibold text-gray-950 leading-tight">
                        {platform.name}
                      </div>
                      <div className="mt-1 text-xs sm:text-sm text-gray-600 leading-snug">
                        {platform.subtitle}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <p className="mt-8 text-center text-xs sm:text-sm text-gray-500 max-w-3xl mx-auto">
            Disclaimer: ReviewCraft is an independent design and prototyping tool and is not affiliated with or endorsed by any platform shown in its templates.
          </p>

          <AdUnit variant="banner-468x60" minViewportWidth={520} className="mt-8" />
          <AdUnit variant="banner-320x50" maxViewportWidth={519} className="mt-8" />
          <AdUnit variant="banner-300x250" className="mt-6" />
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
                className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                {index < 3 && (
                  <div
                    className="hidden lg:block absolute top-11 left-[calc(2.75rem+1.5rem)] right-[-1.5rem] h-0.5 bg-indigo-200 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#6366F1] text-sm font-bold text-white shadow-sm">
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
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-indigo-200 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-950">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-gray-600 leading-7">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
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

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {audience.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2.5 rounded-full border border-indigo-200 bg-indigo-50/70 px-5 py-3 shadow-sm"
                >
                  <Icon size={18} className="text-indigo-600 shrink-0" />
                  <span className="text-sm sm:text-base font-semibold text-indigo-950">
                    {item.label}
                  </span>
                </div>
              );
            })}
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

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-indigo-200 transition-colors"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-gray-600 leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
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
              Read our  guides on UI component layout, accessibility standards, and responsible prototyping.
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
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Pillar Guide • Architecture &amp; QA</span>
              <h3 className="mt-3 text-xl font-bold text-white">
                <Link
                  href="/guides/review-ui-design-testing-guide"
                  onClick={() => trackOutboundTemplateClick("homepage_resources", "guide_pillar")}
                  className="hover:underline"
                >
                  Review UI Design &amp; Testing Guide: Complete Pillar
                </Link>
              </h3>
              <p className="mt-2 text-sm text-indigo-200 leading-relaxed">
                Explore accessible star ratings, React &amp; Tailwind card structure, 390px mobile QA edge cases, and ethical mockup labeling.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Link href="/review-card-generator" className="px-3.5 py-1.5 rounded-full bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700 text-xs font-semibold text-indigo-100 transition-colors">
              Review Card Generator
            </Link>
            <Link href="/google-review-mockup" className="px-3.5 py-1.5 rounded-full bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700 text-xs font-semibold text-indigo-100 transition-colors">
              Google Review Mockup
            </Link>
            <Link href="/star-rating-component-generator" className="px-3.5 py-1.5 rounded-full bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700 text-xs font-semibold text-indigo-100 transition-colors">
              Star Rating WCAG Tool
            </Link>
            <Link href="/review-ui-testing" className="px-3.5 py-1.5 rounded-full bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700 text-xs font-semibold text-indigo-100 transition-colors">
              Review UI Testing
            </Link>
            <Link href="/us" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-indigo-600/60 text-xs font-semibold text-white transition-colors">
              🇺🇸 US Hub
            </Link>
            <Link href="/gb" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-indigo-600/60 text-xs font-semibold text-white transition-colors">
              🇬🇧 UK Hub
            </Link>
            <Link href="/ca" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-indigo-600/60 text-xs font-semibold text-white transition-colors">
              🇨🇦 CA Hub
            </Link>
            <Link href="/au" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-indigo-600/60 text-xs font-semibold text-white transition-colors">
              🇦🇺 AU Hub
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-colors shadow-sm"
            >
              Explore All 17 Design Guides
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

      {/* Final CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] px-6 py-10 sm:px-10 sm:py-12 text-center text-white shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to Design Your Review or Social Proof Mockup?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-indigo-100 max-w-2xl mx-auto leading-relaxed">
              Customize avatars, star ratings, and desktop or mobile layouts in seconds - free, private, and built right in your browser.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#generator-top"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#4F46E5] shadow-sm hover:bg-indigo-50 transition-colors"
              >
                <ArrowUp size={16} />
                Back to Review Generator
              </a>
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-300/60 bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Browse UI Guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
