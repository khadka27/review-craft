"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Sparkles, ShieldCheck, LogOut, User, Search, X } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { PlatformLogo } from "@/components/shared/PlatformLogo";

const getBrandIcon = (slug: string, size = 24, withContainer = true) => (
  <PlatformLogo
    platform={slug}
    size={size}
    theme="dark"
    withContainer={withContainer}
    decorative
  />
);

const REVIEW_CATEGORIES = [
  {
    title: "E-Commerce & Retail",
    icon: "🛍️",
    color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    platforms: [
      { name: "Amazon", href: "/platform/amazon", slug: "amazon" },
      { name: "AliExpress", href: "/platform/aliexpress", slug: "aliexpress" },
      { name: "Alibaba", href: "/platform/alibaba", slug: "alibaba" },
      { name: "Best Buy", href: "/platform/bestbuy", slug: "bestbuy" },
      { name: "eBay", href: "/platform/ebay", slug: "ebay" },
      { name: "Etsy", href: "/platform/etsy", slug: "etsy" },
      { name: "Shopify Reviews", href: "/platform/shopify", slug: "shopify" },
      { name: "Walmart", href: "/platform/walmart", slug: "walmart" },
      { name: "Flipkart", href: "/platform/flipkart", slug: "flipkart" },
      { name: "Daraz", href: "/platform/daraz", slug: "daraz" },
      { name: "Temu", href: "/platform/temu", slug: "temu" },
      { name: "SHEIN", href: "/platform/shein", slug: "shein" },
      { name: "Target", href: "/platform/target", slug: "target" },
      { name: "Costco", href: "/platform/costco", slug: "costco" },
      { name: "Vinted", href: "/platform/vinted", slug: "vinted" },
      { name: "Ecommerce Popular", href: "/platform/ecommerce", slug: "ecommerce" },
    ],
  },
  {
    title: "Social Media & Forums",
    icon: "💬",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    platforms: [
      { name: "Facebook", href: "/platform/facebook", slug: "facebook" },
      { name: "Instagram", href: "/platform/instagram", slug: "instagram" },
      { name: "Twitter / X", href: "/platform/twitter", slug: "twitter" },
      { name: "TikTok", href: "/platform/tiktok", slug: "tiktok" },
      { name: "YouTube", href: "/platform/youtube", slug: "youtube" },
      { name: "Reddit", href: "/platform/reddit", slug: "reddit" },
      { name: "Discord", href: "/platform/discord", slug: "discord" },
      { name: "LinkedIn", href: "/platform/linkedin", slug: "linkedin" },
      { name: "Pinterest", href: "/platform/pinterest", slug: "pinterest" },
      { name: "Threads", href: "/platform/threads", slug: "threads" },
      { name: "Twitch", href: "/platform/twitch", slug: "twitch" },
      { name: "Bluesky", href: "/platform/bluesky", slug: "bluesky" },
    ],
  },
  {
    title: "Local & Booking",
    icon: "📍",
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    platforms: [
      { name: "Google Reviews", href: "/platform/google", slug: "google" },
      { name: "Trustpilot", href: "/platform/trustpilot", slug: "trustpilot" },
      { name: "TripAdvisor", href: "/platform/tripadvisor", slug: "tripadvisor" },
      { name: "Yelp", href: "/platform/yelp", slug: "yelp" },
      { name: "Airbnb", href: "/platform/airbnb", slug: "airbnb" },
      { name: "Booking Ratings", href: "/platform/booking", slug: "booking" },
      { name: "Trip.com Reviews", href: "/platform/tripcom", slug: "tripcom" },
      { name: "Dianping (大众点评)", href: "/platform/dianping", slug: "dianping" },
    ],
  },
  {
    title: "Australia & Cross-Border",
    icon: "🇦🇺",
    color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    platforms: [
      { name: "Google AU Reviews", href: "/platform/google-au", slug: "google-au" },
      { name: "ProductReview AU", href: "/platform/productreview", slug: "productreview" },
      { name: "hipages Tradies", href: "/platform/hipages", slug: "hipages" },
      { name: "Airtasker", href: "/platform/airtasker", slug: "airtasker" },
      { name: "Oneflare AU", href: "/platform/oneflare", slug: "oneflare" },
      { name: "Word of Mouth AU", href: "/platform/wordofmouth", slug: "wordofmouth" },
      { name: "Xiaohongshu (RED)", href: "/platform/xiaohongshu", slug: "xiaohongshu" },
      { name: "Taobao (淘宝)", href: "/platform/taobao", slug: "taobao" },
      { name: "JD.com (京东)", href: "/platform/jd", slug: "jd" },
    ],
  },
  {
    title: "Business & B2B",
    icon: "🏢",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    platforms: [
      { name: "Clutch Reviews", href: "/platform/clutch", slug: "clutch" },
      { name: "BBB Reviews", href: "/platform/bbb", slug: "bbb" },
      { name: "Consumer Reports", href: "/platform/consumerreports", slug: "consumerreports" },
      { name: "G2 Reviews", href: "/platform/g2", slug: "g2" },
      { name: "Capterra Reviews", href: "/platform/capterra", slug: "capterra" },
      { name: "Angi Reviews", href: "/platform/angi", slug: "angi" },
      { name: "Product Hunt", href: "/platform/product-hunt", slug: "product-hunt" },
      { name: "Reviews.io", href: "/platform/reviews-io", slug: "reviews-io" },
      { name: "Glassdoor", href: "/platform/glassdoor", slug: "glassdoor" },
      { name: "Indeed", href: "/platform/indeed", slug: "indeed" },
      { name: "Houzz", href: "/platform/houzz", slug: "houzz" },
    ],
  },
  {
    title: "Apps & Custom Layouts",
    icon: "⚙️",
    color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    platforms: [
      { name: "App Store", href: "/platform/appstore", slug: "appstore" },
      { name: "Play Store Layouts", href: "/platform/playstore", slug: "playstore" },
      { name: "Steam Reviews", href: "/platform/steam", slug: "steam" },
      { name: "Fiverr Services", href: "/platform/fiverr", slug: "fiverr" },
      { name: "Custom Testimonial", href: "/platform/testimonial", slug: "testimonial" },
      { name: "IMDb Reviews", href: "/platform/imdb", slug: "imdb" },
      { name: "Generic 1-Star", href: "/platform/generic-1-star", slug: "generic-1-star" },
      { name: "Generic 5-Star", href: "/platform/generic-5-star", slug: "generic-5-star" },
    ],
  },
];

const CHAT_PLATFORMS = [
  { name: "WhatsApp", href: "/chat/whatsapp", slug: "whatsapp", description: "Messaging interface" },
  { name: "Messenger", href: "/chat/messenger", slug: "messenger", description: "Conversation UI" },
  { name: "Instagram DMs", href: "/chat/instagram", slug: "instagram", description: "Direct messages" },
  { name: "Telegram", href: "/chat/telegram", slug: "telegram", description: "Channel & group chat" },
  { name: "X / Twitter DMs", href: "/chat/twitter", slug: "twitter", description: "Direct message view" },
  { name: "Discord Chat", href: "/chat/discord", slug: "discord", description: "Server channel chat" },
  { name: "iMessage", href: "/chat/imessage", slug: "imessage", description: "Apple Messages UI" },
  { name: "Signal", href: "/chat/signal", slug: "signal", description: "Private messaging UI" },
  { name: "Slack", href: "/chat/slack", slug: "slack", description: "Team channel threads" },
  { name: "Microsoft Teams", href: "/chat/microsoft-teams", slug: "microsoft-teams", description: "Fluent workspace chat" },
  { name: "Snapchat Chat", href: "/chat/snapchat", slug: "snapchat", description: "Color-rail chat screen" },
];

const NAV_ALIASES: Record<string, string[]> = {
  twitter: ["x", "tweet"],
  instagram: ["insta", "ig"],
  "microsoft-teams": ["ms teams", "teams", "msteams"],
  bluesky: ["bsky"],
  snapchat: ["snap"],
  "product-hunt": ["ph", "producthunt"],
  "reviews-io": ["reviewsio"],
};

function matchesNavPlatform(p: { name: string; slug: string }, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (p.name.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q)) return true;
  return (NAV_ALIASES[p.slug] ?? []).some((a) => a.includes(q) || q.includes(a));
}


const PAYMENT_PLATFORMS = [
  // Americas
  { name: "PayPal", href: "/payment/paypal", slug: "paypal", emoji: "🌐", color: "#003087", region: "Americas" },
  { name: "Venmo", href: "/payment/venmo", slug: "venmo", emoji: "V", color: "#008CFF", region: "Americas" },
  { name: "Cash App", href: "/payment/cashapp", slug: "cashapp", emoji: "$", color: "#00D64F", region: "Americas" },
  { name: "Zelle", href: "/payment/zelle", slug: "zelle", emoji: "Z", color: "#6D1ED4", region: "Americas" },
  { name: "Interac", href: "/payment/interac", slug: "interac", emoji: "🍁", color: "#F5A623", region: "Americas" },
  // Global
  { name: "Apple Pay", href: "/payment/applepay", slug: "applepay", emoji: "", color: "#111", region: "Global" },
  { name: "Google Pay", href: "/payment/googlepay", slug: "googlepay", emoji: "G", color: "#4285F4", region: "Global" },
  { name: "Stripe", href: "/payment/stripe", slug: "stripe", emoji: "S", color: "#635bff", region: "Global" },
  // Europe
  { name: "Wero", href: "/payment/wero", slug: "wero", emoji: "W", color: "#00B2A9", region: "Europe" },
  { name: "iDEAL", href: "/payment/ideal", slug: "ideal", emoji: "iD", color: "#0033A0", region: "Europe" },
  { name: "Bancontact", href: "/payment/bancontact", slug: "bancontact", emoji: "BC", color: "#005499", region: "Europe" },
  { name: "Bizum", href: "/payment/bizum", slug: "bizum", emoji: "bz", color: "#0066CC", region: "Europe" },
  { name: "Satispay", href: "/payment/satispay", slug: "satispay", emoji: "S", color: "#FF4D00", region: "Europe" },
  { name: "BLIK", href: "/payment/blik", slug: "blik", emoji: "BL", color: "#E91E63", region: "Europe" },
  { name: "MB WAY", href: "/payment/mbway", slug: "mbway", emoji: "MB", color: "#ED1C24", region: "Europe" },
  { name: "TWINT", href: "/payment/twint", slug: "twint", emoji: "TW", color: "#111", region: "Europe" },
  // Scandinavia
  { name: "Swish", href: "/payment/swish", slug: "swish", emoji: "~", color: "#E11D48", region: "Scandinavia" },
  { name: "Vipps", href: "/payment/vipps", slug: "vipps", emoji: "V", color: "#FF5B24", region: "Scandinavia" },
  { name: "MobilePay", href: "/payment/mobilepay", slug: "mobilepay", emoji: "MP", color: "#5A4FCF", region: "Scandinavia" },
  // India & Asia
  { name: "Paytm", href: "/payment/paytm", slug: "paytm", emoji: "₹", color: "#00baf2", region: "India" },
  { name: "PhonePe", href: "/payment/phonepe", slug: "phonepe", emoji: "Ph", color: "#5f259f", region: "India" },
  { name: "BHIM UPI", href: "/payment/upi", slug: "upi", emoji: "UPI", color: "#ff9933", region: "India" },
  { name: "Fonepay", href: "/payment/fonepay", slug: "fonepay", emoji: "FP", color: "#ed1c24", region: "Asia" },
  // Australia & China Travel
  { name: "PayID", href: "/payment/payid", slug: "payid", emoji: "ID", color: "#006678", region: "Australia" },
  { name: "Afterpay", href: "/payment/afterpay", slug: "afterpay", emoji: "AP", color: "#0f766e", region: "Australia" },
  { name: "Zip Pay", href: "/payment/zip", slug: "zip", emoji: "Z", color: "#1A085D", region: "Australia" },
  { name: "Osko", href: "/payment/osko", slug: "osko", emoji: "O", color: "#FF5A00", region: "Australia" },
  { name: "BPAY", href: "/payment/bpay", slug: "bpay", emoji: "B", color: "#003366", region: "Australia" },
  { name: "Beem", href: "/payment/beem", slug: "beem", emoji: "bm", color: "#512DA8", region: "Australia" },
  { name: "Alipay", href: "/payment/alipay", slug: "alipay", emoji: "支", color: "#1677FF", region: "China" },
  { name: "WeChat Pay", href: "/payment/wechatpay", slug: "wechatpay", emoji: "微", color: "#07C160", region: "China" },
  { name: "UnionPay", href: "/payment/unionpay", slug: "unionpay", emoji: "UP", color: "#00447C", region: "China" },
  // Middle East & Africa
  { name: "STC Pay", href: "/payment/stcpay", slug: "stcpay", emoji: "STC", color: "#6B2D8B", region: "Middle East" },
  { name: "KNET", href: "/payment/knet", slug: "knet", emoji: "KN", color: "#007A3D", region: "Middle East" },
  { name: "PayShap", href: "/payment/payshap", slug: "payshap", emoji: "PS", color: "#00843D", region: "Africa" },
];

const PAYMENT_REGIONS = [
  { label: "🇦🇺 AU & 🇨🇳 CN", keys: ["Australia", "China"] },
  { label: "🌎 Americas", key: "Americas" },
  { label: "🌍 Global", key: "Global" },
  { label: "🇪🇺 Europe", key: "Europe" },
  { label: "🏔️ Scandinavia", key: "Scandinavia" },
  { label: "🇮🇳 India & Asia", keys: ["India", "Asia"] },
  { label: "🌐 Mid East & Africa", keys: ["Middle East", "Africa"] },
];


const BILL_PLATFORMS = [
  { name: "Amazon Invoice", href: "/bill-generator/amazon", slug: "amazon", description: "Official Amazon order invoice PDF mockup" },
  { name: "Walmart Invoice", href: "/bill-generator/walmart", slug: "walmart", description: "Standard Walmart order details layout" },
  { name: "Product Bill", href: "/bill-generator/supplement", slug: "supplement", description: "Custom product invoice & POS receipt mockup" },
];

const Navbar = () => {
  const pathname = usePathname();
  const { isAuthenticated, username, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<
    "reviews" | "chats" | "payments" | "bills" | "ai" | null
  >(null);
  
  // Mobile accordion states
  const [mobileReviewsOpen, setMobileReviewsOpen] = useState(false);
  const [mobileChatsOpen, setMobileChatsOpen] = useState(false);
  const [mobilePaymentsOpen, setMobilePaymentsOpen] = useState(false);
  const [mobileBillsOpen, setMobileBillsOpen] = useState(false);
  const [mobileAIOpen, setMobileAIOpen] = useState(false);
  const [reviewNavQuery, setReviewNavQuery] = useState("");
  const [paymentNavQuery, setPaymentNavQuery] = useState("");
  const [mobileNavQuery, setMobileNavQuery] = useState("");
  
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  const navigation: { name: string; href: string }[] = [
    { name: "UI Guides", href: "/guides" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    setDesktopDropdown(null);
    setProfileDropdownOpen(false);
    setIsMenuOpen(false);
    setMobileReviewsOpen(false);
    setMobileChatsOpen(false);
    setMobilePaymentsOpen(false);
    setMobileBillsOpen(false);
    setMobileAIOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (!desktopMenuRef.current) return;
      if (!desktopMenuRef.current.contains(event.target as Node)) {
        setDesktopDropdown(null);
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/home";
    return pathname === href;
  };

  const isReviewRoute = pathname.startsWith("/platform/");
  const isChatRoute = pathname.startsWith("/chat");
  const isPaymentRoute = pathname.startsWith("/payment");
  const isBillRoute = pathname.startsWith("/bill-generator");

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B0F14]/95 backdrop-blur-md text-slate-100 shadow-lg">
      <div className="w-full px-4 sm:px-6 lg:px-8" ref={desktopMenuRef}>
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center flex-shrink-0">
            <Link
              href="/"
              className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Image
                src="/logo/logo.png"
                alt="ReviewCraft Logo"
                width={120}
                height={40}
                priority
                unoptimized
                className="h-8 sm:h-10 w-[96px] sm:w-[120px] brightness-0 invert filter transition-all duration-300 hover:opacity-90"
              />
            </Link>
          </div>

          {/* Right Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1.5">

            {/* Reviews Dropdown Link (Mega Menu) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((open) =>
                    open === "reviews" ? null : "reviews",
                  )
                }
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 inline-flex items-center gap-1 ${
                  desktopDropdown === "reviews" || isReviewRoute
                    ? "bg-indigo-950/60 text-indigo-300 border border-indigo-500/30"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
                aria-expanded={desktopDropdown === "reviews"}
                aria-haspopup="menu"
              >
                Review Mockups
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDropdown === "reviews" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {desktopDropdown === "reviews" && (
                <div className="absolute left-0 top-full mt-2 w-[62rem] max-w-[calc(100vw-8rem)] rounded-2xl border border-slate-800 bg-[#111827] p-5 shadow-2xl z-50">
                  <div className="mb-4 flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
                    <div className="relative flex-1 max-w-md">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={reviewNavQuery}
                        onChange={(e) => setReviewNavQuery(e.target.value)}
                        placeholder="Search Google AU, ProductReview, Dianping, Trip.com, Reddit..."
                        aria-label="Search review platforms"
                        className="w-full pl-9 pr-8 py-1.5 rounded-lg bg-[#0B0F14] border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                      />
                      {reviewNavQuery && (
                        <button
                          type="button"
                          onClick={() => setReviewNavQuery("")}
                          aria-label="Clear search"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                        >
                          <X size={13} />
                        </button>
                      )}
                    </div>
                    <span className="flex items-center gap-3 text-[11px] font-semibold text-slate-400">
                      <span>
                        {REVIEW_CATEGORIES.reduce(
                          (acc, c) =>
                            acc + c.platforms.filter((p) => matchesNavPlatform(p, reviewNavQuery)).length,
                          0,
                        )}{" "}
                        platforms
                      </span>
                      <Link
                        href="/platforms"
                        onClick={() => setDesktopDropdown(null)}
                        className="text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        View all categories →
                      </Link>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 max-h-[26rem] overflow-y-auto pr-1">
                    {REVIEW_CATEGORIES.map((category) => {
                      const matches = category.platforms.filter((p) =>
                        matchesNavPlatform(p, reviewNavQuery),
                      );
                      if (matches.length === 0) return null;
                      return (
                        <div key={category.title} className="flex flex-col">
                          <div className="flex items-center gap-2 mb-3">
                            <span className={`flex items-center justify-center text-[11px] font-bold px-2 py-1 rounded-lg border ${category.color}`}>
                              <span className="mr-1">{category.icon}</span>
                              {category.title}
                            </span>
                          </div>
                          <ul className="space-y-1">
                            {matches.map((platform) => (
                              <li key={platform.slug}>
                                <Link
                                  href={platform.href}
                                  className="group/item flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs sm:text-sm text-slate-300 hover:bg-slate-800/60 hover:text-white transition-all duration-200"
                                  onClick={() => {
                                    setDesktopDropdown(null);
                                    setReviewNavQuery("");
                                  }}
                                >
                                  <span className="flex items-center justify-center shrink-0">
                                    {getBrandIcon(platform.slug, 24)}
                                  </span>
                                  <span className="truncate">{platform.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Chat Platforms Link */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((open) =>
                    open === "chats" ? null : "chats",
                  )
                }
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 inline-flex items-center gap-1 ${
                  desktopDropdown === "chats" || isChatRoute
                    ? "bg-indigo-950/60 text-indigo-300 border border-indigo-500/30"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
                aria-expanded={desktopDropdown === "chats"}
                aria-haspopup="menu"
              >
                Chat Platforms
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDropdown === "chats" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {desktopDropdown === "chats" && (
                <div className="absolute left-0 top-full mt-2 w-[34rem] max-w-[calc(100vw-8rem)] rounded-2xl border border-slate-800 bg-[#111827] p-4 shadow-2xl overflow-hidden z-50">
                  <div className="grid grid-cols-2 gap-2.5">
                    {CHAT_PLATFORMS.map((platform) => (
                      <Link
                        key={platform.slug}
                        href={platform.href}
                        className="group/item flex min-h-[64px] items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-slate-800/70 transition-all duration-200"
                        onClick={() => setDesktopDropdown(null)}
                      >
                        <div className="flex items-center justify-center shrink-0 w-10 h-10">
                          {getBrandIcon(platform.slug, 32)}
                        </div>
                        <div className="min-w-0 text-left">
                          <div className="text-sm font-semibold text-slate-100 group-hover/item:text-white transition-colors truncate">{platform.name}</div>
                          <div className="text-xs text-slate-400 truncate mt-0.5 group-hover/item:text-slate-300 transition-colors">{platform.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Receipts Link */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((open) =>
                    open === "payments" ? null : "payments",
                  )
                }
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 inline-flex items-center gap-1 ${
                  desktopDropdown === "payments" || isPaymentRoute
                    ? "bg-indigo-950/60 text-indigo-300 border border-indigo-500/30"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
                aria-expanded={desktopDropdown === "payments"}
                aria-haspopup="menu"
              >
                Payment Mockups
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDropdown === "payments" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {desktopDropdown === "payments" && (
                <div className="fixed left-0 right-0 top-[60px] z-[100] px-4" style={{ pointerEvents: "auto" }}>
                  <div className="mx-auto max-w-7xl">
                    <div
                      className="rounded-2xl border border-slate-700/60 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden"
                      style={{ background: "linear-gradient(135deg, #0d1117 0%, #111827 50%, #0f172a 100%)", backdropFilter: "blur(20px)" }}
                    >
                      {/* Header with Search */}
                      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-700/50">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                          <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Payment Mockups</span>
                          <span className="ml-1 text-[10px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full font-bold">
                            {PAYMENT_PLATFORMS.length} Apps
                          </span>
                        </div>
                        <div className="relative flex-1 max-w-xs">
                          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            value={paymentNavQuery}
                            onChange={(e) => setPaymentNavQuery(e.target.value)}
                            placeholder="Search PayID, Afterpay, Alipay..."
                            aria-label="Search payment platforms"
                            className="w-full pl-8 pr-7 py-1 rounded-lg bg-[#0B0F14] border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                          />
                          {paymentNavQuery && (
                            <button
                              type="button"
                              onClick={() => setPaymentNavQuery("")}
                              aria-label="Clear payment search"
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </div>
                        <Link
                          href="/payment"
                          className="flex items-center gap-1 text-xs font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 px-3 py-1.5 rounded-lg transition-all"
                          onClick={() => {
                            setDesktopDropdown(null);
                            setPaymentNavQuery("");
                          }}
                        >
                          Browse all →
                        </Link>
                      </div>

                      {/* Region columns */}
                      <div className="p-4 grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3 max-h-[26rem] overflow-y-auto">
                        {PAYMENT_REGIONS.map((region) => {
                          const regionKeys = (region as any).keys ?? [(region as any).key];
                          const platforms = PAYMENT_PLATFORMS.filter(
                            (p) =>
                              regionKeys.includes(p.region) &&
                              (!paymentNavQuery.trim() ||
                                p.name.toLowerCase().includes(paymentNavQuery.toLowerCase()) ||
                                p.slug.toLowerCase().includes(paymentNavQuery.toLowerCase()) ||
                                p.region.toLowerCase().includes(paymentNavQuery.toLowerCase())),
                          );
                          if (platforms.length === 0) return null;
                          return (
                            <div key={region.label}>
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
                                {region.label}
                              </div>
                              <div className="flex flex-col gap-0.5">
                                {platforms.map((platform) => (
                                  <Link
                                    key={platform.slug}
                                    href={platform.href}
                                    className="group/p flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-slate-700/50 transition-all duration-150"
                                    onClick={() => {
                                      setDesktopDropdown(null);
                                      setPaymentNavQuery("");
                                    }}
                                  >
                                    <div className="shrink-0 flex items-center justify-center">
                                      {getBrandIcon(platform.slug, 26)}
                                    </div>
                                    <span className="text-[12.5px] font-semibold text-slate-300 group-hover/p:text-white transition-colors truncate">
                                      {platform.name}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Footer */}
                      <div className="px-5 py-2.5 border-t border-slate-700/40 flex items-center justify-between">
                        <p className="text-[11px] text-slate-500">Generate payment receipt mockups for design purposes only</p>
                        <Link href="/payment" className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors" onClick={() => setDesktopDropdown(null)}>
                          View country guide →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bill Generator Link */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((open) =>
                    open === "bills" ? null : "bills",
                  )
                }
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 inline-flex items-center gap-1 ${
                  desktopDropdown === "bills" || isBillRoute
                    ? "bg-indigo-950/60 text-indigo-300 border border-indigo-500/30"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
                aria-expanded={desktopDropdown === "bills"}
                aria-haspopup="menu"
              >
                Invoice Mockups
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDropdown === "bills" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {desktopDropdown === "bills" && (
                <div className="absolute right-0 lg:left-0 top-full mt-2 w-[34rem] max-w-[calc(100vw-8rem)] rounded-2xl border border-slate-800 bg-[#111827] p-4 shadow-2xl overflow-hidden z-50">
                  <div className="grid grid-cols-2 gap-2.5">
                    {BILL_PLATFORMS.map((platform) => (
                      <Link
                        key={platform.slug}
                        href={platform.href}
                        className="group/item flex min-h-[64px] items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-slate-800/70 transition-all duration-200"
                        onClick={() => setDesktopDropdown(null)}
                      >
                        <div className="flex items-center justify-center shrink-0 w-10 h-10">
                          {getBrandIcon(platform.slug, 32)}
                        </div>
                        <div className="min-w-0 text-left">
                          <div className="text-sm font-semibold text-slate-100 group-hover/item:text-white transition-colors truncate">{platform.name}</div>
                          <div className="text-xs text-slate-400 truncate mt-0.5 group-hover/item:text-slate-300 transition-colors">{platform.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* AI Tools Dropdown Link */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((open) =>
                    open === "ai" ? null : "ai",
                  )
                }
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 inline-flex items-center gap-1 ${
                  desktopDropdown === "ai"
                    ? "bg-indigo-950/60 text-indigo-300 border border-indigo-500/30"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
                aria-expanded={desktopDropdown === "ai"}
                aria-haspopup="menu"
              >
                AI Tools
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDropdown === "ai" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {desktopDropdown === "ai" && (
                <div className="absolute right-0 top-full mt-2 w-[20rem] max-w-[calc(100vw-4rem)] rounded-2xl border border-slate-800 bg-[#111827] p-2 shadow-2xl overflow-hidden z-50">
                  <Link
                    href="/ai-generator"
                    onClick={() => setDesktopDropdown(null)}
                    className="group/item flex gap-3 rounded-xl p-3 hover:bg-slate-800/60 transition-all duration-200"
                  >
                    <div className="flex items-center justify-center shrink-0 w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover/item:bg-emerald-500/20 transition-colors">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold text-slate-200 group-hover/item:text-white transition-colors">AI Reviewer</span>
                        <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">PRO</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 group-hover/item:text-slate-300 transition-colors">Generate reviews with locales automatically.</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Guides & About Nav Links (Right Side) */}
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActiveRoute(item.href)
                    ? "bg-[#1E293B] text-white border border-slate-700/50 shadow-sm"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="ml-2 h-6 w-px bg-slate-800" aria-hidden="true" />

            {/* Ad-Free Personal Mode Badge / Profile */}
            {isAuthenticated ? (
              <div className="relative ml-2">
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/50 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-900/50 hover:border-emerald-500/60 transition-all shadow-sm shadow-emerald-950/40"
                  aria-expanded={profileDropdownOpen}
                  aria-label="Personal Ad-Free Mode Status"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Ad-Free</span>
                  <ChevronDownIcon
                    className={`w-3 h-3 text-emerald-400 transition-transform duration-200 ${
                      profileDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-800 bg-[#111827] p-3 shadow-2xl z-50 animate-slide-in">
                    <div className="px-2 py-2 border-b border-slate-800/80 mb-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-slate-400">Personal Admin</span>
                        <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Active</span>
                      </div>
                      <p className="text-xs font-bold text-white truncate mt-1">{username || "Admin"}</p>
                      <p className="text-[10px] text-emerald-400/90 mt-1">✓ Zero ads & scripts</p>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        setProfileDropdownOpen(false);
                        await logout();
                      }}
                      className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : null}

            {/* Action CTA Button */}
            <Link
              href="/home"
              className="ml-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white transition-all shadow-md shadow-indigo-950/40 hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-950/60 active:scale-[0.98]"
            >
              Try Generator
            </Link>
          </div>

          {/* Hamburger Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 min-h-[48px] md:min-h-0 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-expanded={isMenuOpen}
              aria-label="Open main menu"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#0B0F14] absolute left-0 right-0 top-16 rounded-b-xl shadow-2xl p-4 space-y-3 max-h-[calc(100vh-4rem)] overflow-y-auto z-50">
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActiveRoute(item.href)
                      ? "bg-slate-800 text-white"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Quick Search across all templates */}
              <div className="pt-2 pb-1">
                <div className="relative">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={mobileNavQuery}
                    onChange={(e) => setMobileNavQuery(e.target.value)}
                    placeholder="Search PayID, Afterpay, Alipay, Google AU..."
                    aria-label="Quick search templates"
                    className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                  />
                  {mobileNavQuery && (
                    <button
                      type="button"
                      onClick={() => setMobileNavQuery("")}
                      aria-label="Clear mobile search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
                {mobileNavQuery.trim() && (
                  <div className="mt-2 rounded-2xl border border-slate-700 bg-slate-900 p-2 max-h-60 overflow-y-auto space-y-1">
                    {[
                      ...REVIEW_CATEGORIES.flatMap((c) => c.platforms.map((p) => ({ ...p, kind: "Review" }))),
                      ...PAYMENT_PLATFORMS.map((p) => ({ name: p.name, href: p.href, slug: p.slug, kind: "Payment" })),
                      ...CHAT_PLATFORMS.map((p) => ({ name: p.name, href: p.href, slug: p.slug, kind: "Chat" })),
                      ...BILL_PLATFORMS.map((p) => ({ name: p.name, href: p.href, slug: p.slug, kind: "Bill" })),
                    ]
                      .filter((item) => matchesNavPlatform(item, mobileNavQuery))
                      .slice(0, 12)
                      .map((item) => (
                        <Link
                          key={`${item.kind}-${item.href}`}
                          href={item.href}
                          onClick={() => {
                            setIsMenuOpen(false);
                            setMobileNavQuery("");
                          }}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {getBrandIcon(item.slug, 20)}
                            <span className="truncate">{item.name}</span>
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-indigo-300 bg-indigo-500/15 px-2 py-0.5 rounded-full shrink-0">
                            {item.kind}
                          </span>
                        </Link>
                      ))}
                  </div>
                )}
              </div>

              {/* Mobile Review Platforms accordion */}
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => setMobileReviewsOpen(!mobileReviewsOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isReviewRoute
                      ? "bg-indigo-950/40 text-indigo-300 border border-indigo-500/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                  }`}
                  aria-expanded={mobileReviewsOpen}
                >
                  <span>Review Platforms</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileReviewsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileReviewsOpen && (
                  <div className="mt-2 pl-2 pr-1 py-1 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-4 max-h-[18rem] overflow-y-auto">
                    {REVIEW_CATEGORIES.map((category) => (
                      <div key={category.title} className="p-2 space-y-1">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2.5 mb-1.5 flex items-center gap-1.5">
                          <span>{category.icon}</span>
                          {category.title}
                        </div>
                        <div className="grid grid-cols-1 gap-0.5">
                          {category.platforms.map((platform) => (
                            <Link
                              key={platform.slug}
                              href={platform.href}
                              className="flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                              onClick={() => {
                                setIsMenuOpen(false);
                                setMobileReviewsOpen(false);
                              }}
                            >
                              <span className="shrink-0">{getBrandIcon(platform.slug, 20)}</span>
                              <span>{platform.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Chat Platforms accordion */}
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => setMobileChatsOpen(!mobileChatsOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isChatRoute
                      ? "bg-indigo-950/40 text-indigo-300 border border-indigo-500/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                  }`}
                  aria-expanded={mobileChatsOpen}
                >
                  <span>Chat Platforms</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileChatsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileChatsOpen && (
                  <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-2 space-y-0.5 max-h-[15rem] overflow-y-auto">
                    {CHAT_PLATFORMS.map((platform) => (
                      <Link
                        key={platform.slug}
                        href={platform.href}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setMobileChatsOpen(false);
                        }}
                      >
                        <span className="shrink-0">{getBrandIcon(platform.slug, 22)}</span>
                        <span>{platform.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Payment Receipts accordion */}
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => setMobilePaymentsOpen(!mobilePaymentsOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isPaymentRoute
                      ? "bg-indigo-950/40 text-indigo-300 border border-indigo-500/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                  }`}
                  aria-expanded={mobilePaymentsOpen}
                >
                  <span>Payment Receipts</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobilePaymentsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobilePaymentsOpen && (
                  <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-2 space-y-0.5 max-h-[15rem] overflow-y-auto">
                    {PAYMENT_PLATFORMS.map((platform) => (
                      <Link
                        key={platform.slug}
                        href={platform.href}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setMobilePaymentsOpen(false);
                        }}
                      >
                        <span className="shrink-0">{getBrandIcon(platform.slug, 22)}</span>
                        <span>{platform.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Bill Generator accordion */}
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => setMobileBillsOpen(!mobileBillsOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isBillRoute
                      ? "bg-indigo-950/40 text-indigo-300 border border-indigo-500/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                  }`}
                  aria-expanded={mobileBillsOpen}
                >
                  <span>Bill Generator</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileBillsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileBillsOpen && (
                  <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-2 space-y-0.5 max-h-[15rem] overflow-y-auto">
                    {BILL_PLATFORMS.map((platform) => (
                      <Link
                        key={platform.slug}
                        href={platform.href}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setMobileBillsOpen(false);
                        }}
                      >
                        <span className="shrink-0">{getBrandIcon(platform.slug, 22)}</span>
                        <span>{platform.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile AI Tools accordion */}
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => setMobileAIOpen(!mobileAIOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors"
                  aria-expanded={mobileAIOpen}
                >
                  <span>AI Tools</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileAIOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileAIOpen && (
                  <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-2 space-y-0.5">
                    <Link
                      href="/ai-generator"
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors font-medium"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setMobileAIOpen(false);
                      }}
                    >
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <span>Generate AI Reviews</span>
                      <span className="ml-auto bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">PRO</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Call To Action & Session Controls */}
              <div className="pt-4 space-y-2.5">
                <Link
                  href="/home"
                  className="block w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-center text-sm font-semibold text-white hover:from-indigo-500 hover:to-violet-500 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Try Generator
                </Link>

                {isAuthenticated ? (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <div>
                        <p className="text-xs font-bold text-emerald-200">Ad-Free Mode Active</p>
                        <p className="text-[10px] text-emerald-400/80">{username || "Admin"}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        setIsMenuOpen(false);
                        await logout();
                      }}
                      className="flex items-center gap-1 text-xs font-semibold text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-lg"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="block w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-center text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Personal Login (Ad-Free)
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
