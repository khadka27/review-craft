"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AdsterraSmartlink } from "@/components/AdUnit";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const currentDateString = `${currentYear}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;

  const footerLinks = {
    product: [
      { name: "Home", href: "/" },
      { name: "Review Card Generator", href: "/review-card-generator" },
      { name: "Google Review Mockup", href: "/google-review-mockup" },
      { name: "Testimonial Generator", href: "/testimonial-card-generator" },
      { name: "Star Rating WCAG Tool", href: "/star-rating-component-generator" },
      { name: "Review UI Testing", href: "/review-ui-testing" },
      { name: "Review Design System", href: "/review-design-system" },
      { name: "UI Guides", href: "/guides" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Personal Mode", href: "/login" },
    ],
    legal: [
      { name: "Editorial Policy", href: "/editorial-policy" },
      { name: "Acceptable Use", href: "/acceptable-use" },
      { name: "Terms", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Cookie Policy", href: "/cookie-policy" },
      { name: "Disclaimer", href: "/disclaimer" },
    ],
    reviewPlatforms: [
      { name: "Google Reviews", href: "/platform/google" },
      { name: "Google AU Reviews", href: "/platform/google-au" },
      { name: "Amazon Reviews", href: "/platform/amazon" },
      { name: "Trustpilot", href: "/platform/trustpilot" },
      { name: "Yelp", href: "/platform/yelp" },
      { name: "ProductReview AU", href: "/platform/productreview" },
      { name: "hipages AU", href: "/platform/hipages" },
      { name: "Dianping", href: "/platform/dianping" },
      { name: "Trip.com", href: "/platform/tripcom" },
      { name: "Custom Testimonials", href: "/platform/testimonial" },
      { name: "App Store", href: "/platform/appstore" },
      { name: "G2 Reviews", href: "/platform/g2" },
      { name: "View All Platforms →", href: "/#platforms" },
    ],
    paymentPlatforms: [
      { name: "PayID (AU)", href: "/payment/payid" },
      { name: "Afterpay (AU)", href: "/payment/afterpay" },
      { name: "Zip Pay (AU)", href: "/payment/zip" },
      { name: "Alipay", href: "/payment/alipay" },
      { name: "WeChat Pay", href: "/payment/wechatpay" },
      { name: "UnionPay", href: "/payment/unionpay" },
      { name: "PayPal", href: "/payment/paypal" },
      { name: "Stripe Receipt", href: "/payment/stripe" },
      { name: "Google Pay", href: "/payment/googlepay" },
      { name: "Apple Pay", href: "/payment/applepay" },
      { name: "Venmo", href: "/payment/venmo" },
      { name: "PhonePe", href: "/payment/phonepe" },
      { name: "View All 35+ Apps →", href: "/payment" },
    ],
    chatPlatforms: [
      { name: "WhatsApp", href: "/chat/whatsapp" },
      { name: "Messenger", href: "/chat/messenger" },
      { name: "Instagram", href: "/chat/instagram" },
      { name: "Telegram", href: "/chat/telegram" },
      { name: "Twitter", href: "/chat/twitter" },
      { name: "Discord", href: "/chat/discord" },
      { name: "iMessage", href: "/chat/imessage" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white" suppressHydrationWarning={true}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Brand Section */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <Image
                src="/logo/logo.png"
                alt="ReviewCraft Logo"
                width={120}
                height={40}
                className="h-8 sm:h-10 w-[96px] sm:w-[120px]"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Independent visual prototyping tool for UI/UX designers, developers, and educators to create simulated review layouts, social proof prototypes, and feedback interface mockups.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              ReviewCraft is an independent design and prototyping tool and is not affiliated with or endorsed by any platform shown in its templates.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors py-1 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors py-1 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">
              Payments
            </h3>
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2 scrollbar-thin">
              {footerLinks.paymentPlatforms.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors py-1 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Review Platform Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">
              Review Platforms
            </h3>
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2 scrollbar-thin">
              {footerLinks.reviewPlatforms.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors py-1 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bill Platform Links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">
            E-Commerce Bill Generator
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2">
            <li>
              <Link
                href="/bill-generator/amazon"
                className="block rounded-lg border border-gray-800 bg-gray-800/40 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
              >
                Amazon Invoice Mockup
              </Link>
            </li>
            <li>
              <Link
                href="/bill-generator/walmart"
                className="block rounded-lg border border-gray-800 bg-gray-800/40 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
              >
                Walmart Invoice Mockup
              </Link>
            </li>
            <li>
              <Link
                href="/bill-generator/supplement"
                className="block rounded-lg border border-gray-800 bg-gray-800/40 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
              >
                Product Bill (Custom Receipt)
              </Link>
            </li>
          </ul>
        </div>

        {/* Chat Platform Links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">
            Chat Platforms
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
            {footerLinks.chatPlatforms.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="block rounded-lg border border-gray-800 bg-gray-800/40 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Regional Prototyping Hubs */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider">
            Regional Hubs &amp; Compliance
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "🇺🇸 United States (en-US)", href: "/us" },
              { label: "🇬🇧 United Kingdom (en-GB)", href: "/gb" },
              { label: "🇨🇦 Canada (en-CA)", href: "/ca" },
              { label: "🇦🇺 Australia (en-AU)", href: "/au" },
              { label: "Pillar: UI Design & Testing", href: "/guides/review-ui-design-testing-guide" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg border border-gray-800 bg-gray-800/40 px-3 py-1.5 text-xs font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-sm text-slate-300">
              <span suppressHydrationWarning={true}>
                © {currentYear} ReviewCraft. Updated: {currentDateString}.
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-500/15 border border-blue-500/30 text-blue-300 select-none">
                v2.0
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-sm text-slate-300 text-center sm:text-right">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("rc-open-cookie-settings"))}
                className="text-xs text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Cookie Settings
              </button>
              <AdsterraSmartlink />
              <span>
                All generated content is simulated for educational purposes only
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
