import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Sparkles, CreditCard, Globe } from "lucide-react";
import AdUnit from "@/components/AdUnit";
import {
  PaymentDirectoryClient,
  PaymentPlatformInfo,
} from "@/components/payment/PaymentDirectoryClient";

export const metadata: Metadata = {
  title: "Payment Receipt Mockup Generator - PayID, Afterpay, Alipay, PayPal & 30+ Apps",
  description:
    "Generate simulated payment receipt UI mockups for PayID, Afterpay, Zip, Osko, BPAY, Alipay, WeChat Pay, UnionPay, PayPal, Venmo, Stripe & 25+ global apps.",
  alternates: { canonical: "/payment" },
  openGraph: {
    title: "Payment Receipt Mockup Generators - 35+ Global Apps | ReviewCraft",
    description:
      "Create realistic payment confirmation screen mockups for 35+ platforms across Australia, USA, Europe, Scandinavia, Middle East, and Asia.",
    url: "/payment",
    type: "website",
  },
};

const PAYMENT_PLATFORMS: PaymentPlatformInfo[] = [
  // ── Australia (AU) Priority Rails & BNPL ─────────────────────────────
  {
    name: "PayID",
    slug: "payid",
    subtitle: "AU Instant Transfer (NPP)",
    description: "Create simulated Australian PayID NPP confirmation screen mockups with AUD amounts and mandatory scam-prevention banners.",
    badge: "AU Priority · Simulated",
    accent: "from-[#002B3D] to-[#00838F]",
    hoverGlow: "rgba(0,181,184,0.18)",
    region: "Australia",
    regionGroup: "au",
    isScamWarningRail: true,
  },
  {
    name: "Afterpay",
    slug: "afterpay",
    subtitle: "AU BNPL 4-Instalments",
    description: "Design Afterpay Buy Now Pay Later confirmation screens showing 4 interest-free AUD payments and order schedule.",
    badge: "AU #1 BNPL",
    accent: "from-[#000000] to-[#0f766e]",
    hoverGlow: "rgba(178,252,228,0.22)",
    region: "Australia",
    regionGroup: "au",
  },
  {
    name: "Zip Pay",
    slug: "zip",
    subtitle: "AU BNPL Wallet",
    description: "Build Zip Pay / Zip Money Australian BNPL order confirmation screens with AUD totals and weekly estimates.",
    badge: "Australia",
    accent: "from-[#1A085D] to-[#4C1D95]",
    hoverGlow: "rgba(170,143,255,0.2)",
    region: "Australia",
    regionGroup: "au",
  },
  {
    name: "Osko by BPAY",
    slug: "osko",
    subtitle: "AU Faster Bank Payment",
    description: "Generate simulated Australian Osko faster payment screens with BSB/PayID lines and mandatory simulation labels.",
    badge: "AU Bank · Simulated",
    accent: "from-[#0F172A] to-[#FF5A00]",
    hoverGlow: "rgba(255,90,0,0.18)",
    region: "Australia",
    regionGroup: "au",
    isScamWarningRail: true,
  },
  {
    name: "BPAY",
    slug: "bpay",
    subtitle: "AU Bill Payment",
    description: "Create simulated BPAY bill payment screens featuring Biller Code, CRN reference, and AUD confirmation.",
    badge: "AU Bill · Simulated",
    accent: "from-[#003366] to-[#0099D8]",
    hoverGlow: "rgba(0,153,216,0.18)",
    region: "Australia",
    regionGroup: "au",
    isScamWarningRail: true,
  },
  {
    name: "Beem",
    slug: "beem",
    subtitle: "AU P2P Split & Transfer",
    description: "Build Beem Australian peer-to-peer wallet confirmation screens with @handles and payment notes.",
    badge: "Australia",
    accent: "from-[#512DA8] to-[#00B0FF]",
    hoverGlow: "rgba(0,176,255,0.18)",
    region: "Australia",
    regionGroup: "au",
  },
  // ── China / Traveller & Cross-Border UX ──────────────────────────────
  {
    name: "Alipay (支付宝)",
    slug: "alipay",
    subtitle: "Cross-Border Payment UI",
    description: "Create realistic Alipay payment success screen mockups in CNY or AUD/USD for English traveller guides & UX prototypes.",
    badge: "China · Traveller UX",
    accent: "from-[#1677FF] to-[#0958D9]",
    hoverGlow: "rgba(22,119,255,0.18)",
    region: "China · Traveller",
    regionGroup: "cn",
  },
  {
    name: "WeChat Pay (微信支付)",
    slug: "wechatpay",
    subtitle: "Green Wallet Confirmation",
    description: "Build clean WeChat Pay green payment confirmation mockups for tourist onboarding flows and cross-border checkout UX.",
    badge: "China · Traveller UX",
    accent: "from-[#07C160] to-[#059669]",
    hoverGlow: "rgba(7,193,96,0.18)",
    region: "China · Traveller",
    regionGroup: "cn",
  },
  {
    name: "UnionPay (银联)",
    slug: "unionpay",
    subtitle: "QuickPass Card Approval",
    description: "Design UnionPay Cloud QuickPass card approval screen mockups for hospitality, retail POS, and international demos.",
    badge: "China · Traveller UX",
    accent: "from-[#00447C] to-[#007B85]",
    hoverGlow: "rgba(226,24,54,0.16)",
    region: "China · Traveller",
    regionGroup: "cn",
  },
  // ── Americas ─────────────────────────────────────────────────────────
  {
    name: "PayPal",
    slug: "paypal",
    subtitle: "Global Payment Receipt",
    description: "Generate realistic PayPal payment confirmation screenshots for global e-commerce, freelancing, and peer-to-peer payment mockups.",
    badge: "Global #1",
    accent: "from-[#003087] to-[#009CDE]",
    hoverGlow: "rgba(0,48,135,0.18)",
    region: "Americas · Global",
    regionGroup: "americas",
  },
  {
    name: "Venmo",
    slug: "venmo",
    subtitle: "Social Payment Feed",
    description: "Build mock Venmo receipts with social feed notes, liking actions, transaction comments, and @handles.",
    badge: "USA",
    accent: "from-[#008CFF] to-[#005FB8]",
    hoverGlow: "rgba(0,140,255,0.15)",
    region: "USA",
    regionGroup: "americas",
  },
  {
    name: "Cash App",
    slug: "cashapp",
    subtitle: "Cash App Transaction",
    description: "Create realistic green Cash App transaction screens with custom $cashtags, amounts, and web receipt links.",
    badge: "USA",
    accent: "from-[#00D64F] to-[#00A33C]",
    hoverGlow: "rgba(0,214,79,0.15)",
    region: "USA",
    regionGroup: "americas",
  },
  {
    name: "Zelle",
    slug: "zelle",
    subtitle: "Bank Transfer Receipt",
    description: "Generate authentic Zelle bank-to-bank transfer screenshots with confirmation codes and purple branding.",
    badge: "USA",
    accent: "from-[#6D1ED4] to-[#9b51e0]",
    hoverGlow: "rgba(109,30,212,0.15)",
    region: "USA",
    regionGroup: "americas",
  },
  {
    name: "Interac e-Transfer",
    slug: "interac",
    subtitle: "Canadian Bank Transfer",
    description: "Create realistic Interac e-Transfer receipt screenshots for Canadian banking UI prototypes with CAD amounts.",
    badge: "Canada",
    accent: "from-[#F5A623] to-[#E08E00]",
    hoverGlow: "rgba(245,166,35,0.15)",
    region: "Canada",
    regionGroup: "americas",
  },
  // ── Global / Europe ──────────────────────────────────────────────────
  {
    name: "Apple Pay",
    slug: "applepay",
    subtitle: "Wallet Screenshot",
    description: "Generate realistic iOS Apple Pay transaction sheets and Apple Card cleared balances in high quality.",
    badge: "Global",
    accent: "from-black to-slate-800",
    hoverGlow: "rgba(255,255,255,0.1)",
    region: "Global",
    regionGroup: "americas",
  },
  {
    name: "Stripe",
    slug: "stripe",
    subtitle: "Payment Receipt",
    description: "Create realistic Stripe payment confirmation screenshots for ecommerce websites and SaaS mockups.",
    badge: "API Standard",
    accent: "from-[#635bff] to-[#0a2540]",
    hoverGlow: "rgba(99,91,255,0.15)",
    region: "Global",
    regionGroup: "americas",
  },
  {
    name: "Wero",
    slug: "wero",
    subtitle: "Instant Payment",
    description: "Generate Wero instant payment receipt screenshots - the new European payment standard replacing PayLib in France & Netherlands.",
    badge: "France · NL",
    accent: "from-[#00B2A9] to-[#00D4CA]",
    hoverGlow: "rgba(0,178,169,0.15)",
    region: "France · Netherlands",
    regionGroup: "europe",
  },
  {
    name: "iDEAL",
    slug: "ideal",
    subtitle: "Dutch Bank Payment",
    description: "Create realistic iDEAL Dutch bank payment confirmation screenshots used by 10M+ Netherlands consumers daily.",
    badge: "Netherlands",
    accent: "from-[#0033A0] to-[#0066FF]",
    hoverGlow: "rgba(0,51,160,0.15)",
    region: "Netherlands",
    regionGroup: "europe",
  },
  {
    name: "Bancontact",
    slug: "bancontact",
    subtitle: "Belgian Payment",
    description: "Generate realistic Bancontact Belgian mobile payment receipt screenshots - Belgium's most-used payment method.",
    badge: "Belgium",
    accent: "from-[#005499] to-[#0080CC]",
    hoverGlow: "rgba(0,84,153,0.15)",
    region: "Belgium",
    regionGroup: "europe",
  },
  {
    name: "Bizum",
    slug: "bizum",
    subtitle: "Spanish Mobile Payment",
    description: "Create realistic Bizum Spanish instant payment screenshots - used by 25M+ Spanish bank customers.",
    badge: "Spain",
    accent: "from-[#0066CC] to-[#3399FF]",
    hoverGlow: "rgba(0,102,204,0.15)",
    region: "Spain",
    regionGroup: "europe",
  },
  {
    name: "Satispay",
    slug: "satispay",
    subtitle: "Italian Payment",
    description: "Generate realistic Satispay Italian mobile payment confirmation screenshots for fintech UI design.",
    badge: "Italy",
    accent: "from-[#FF4D00] to-[#FF7A40]",
    hoverGlow: "rgba(255,77,0,0.15)",
    region: "Italy",
    regionGroup: "europe",
  },
  {
    name: "BLIK",
    slug: "blik",
    subtitle: "Polish Payment",
    description: "Create realistic BLIK Polish bank payment screenshots - Poland's dominant mobile payment standard.",
    badge: "Poland",
    accent: "from-[#E91E63] to-[#F06292]",
    hoverGlow: "rgba(233,30,99,0.15)",
    region: "Poland",
    regionGroup: "europe",
  },
  {
    name: "MB WAY",
    slug: "mbway",
    subtitle: "Portuguese Payment",
    description: "Generate realistic MB WAY Portuguese mobile payment confirmation screenshots for fintech app mockups.",
    badge: "Portugal",
    accent: "from-[#ED1C24] to-[#FF5A5A]",
    hoverGlow: "rgba(237,28,36,0.15)",
    region: "Portugal",
    regionGroup: "europe",
  },
  {
    name: "TWINT",
    slug: "twint",
    subtitle: "Swiss Payment",
    description: "Create realistic TWINT Swiss mobile payment receipts - Switzerland's #1 payment app for CHF transactions.",
    badge: "Switzerland",
    accent: "from-[#111] to-[#444]",
    hoverGlow: "rgba(100,100,100,0.15)",
    region: "Switzerland",
    regionGroup: "europe",
  },
  // ── Scandinavia ──────────────────────────────────────────────────────
  {
    name: "Swish",
    slug: "swish",
    subtitle: "Swedish Payment",
    description: "Generate realistic Swish Swedish payment receipt screenshots - used by 8M+ Swedes for instant SEK transfers.",
    badge: "Sweden",
    accent: "from-[#E11D48] to-[#FB7185]",
    hoverGlow: "rgba(225,29,72,0.15)",
    region: "Sweden",
    regionGroup: "nordics_mea",
  },
  {
    name: "Vipps",
    slug: "vipps",
    subtitle: "Norwegian Payment",
    description: "Create realistic Vipps Norwegian mobile payment screenshots - Norway's dominant peer-to-peer payment app.",
    badge: "Norway",
    accent: "from-[#FF5B24] to-[#FF8C42]",
    hoverGlow: "rgba(255,91,36,0.15)",
    region: "Norway",
    regionGroup: "nordics_mea",
  },
  {
    name: "MobilePay",
    slug: "mobilepay",
    subtitle: "Nordic Payment",
    description: "Generate realistic MobilePay payment confirmation screenshots - used across Denmark and Finland.",
    badge: "Denmark · FI",
    accent: "from-[#5A4FCF] to-[#7B72E9]",
    hoverGlow: "rgba(90,79,207,0.15)",
    region: "Denmark · Finland",
    regionGroup: "nordics_mea",
  },
  // ── India & South Asia ───────────────────────────────────────────────
  {
    name: "Google Pay (GPay)",
    slug: "googlepay",
    subtitle: "GPay Transaction",
    description: "Create realistic Google Pay/GPay transaction success screens for design demos and prototypes.",
    accent: "from-[#4285F4] via-[#EA4335] to-[#FBBC05]",
    hoverGlow: "rgba(66,133,244,0.15)",
    region: "Global",
    regionGroup: "south_asia",
  },
  {
    name: "Paytm",
    slug: "paytm",
    subtitle: "Success Receipt",
    description: "Generate realistic Paytm wallet success screenshots with custom amounts, transaction numbers, and receiver details.",
    badge: "India",
    accent: "from-[#00baf2] to-[#002e6e]",
    hoverGlow: "rgba(0,186,242,0.15)",
    region: "India",
    regionGroup: "south_asia",
  },
  {
    name: "PhonePe",
    slug: "phonepe",
    subtitle: "PhonePe Screenshot",
    description: "Generate realistic PhonePe receipt mockups featuring Indian Rupees, sender bank maskings, and success status indicators.",
    badge: "India",
    accent: "from-[#5f259f] to-[#8c52ff]",
    hoverGlow: "rgba(95,37,159,0.15)",
    region: "India",
    regionGroup: "south_asia",
  },
  {
    name: "BHIM UPI",
    slug: "upi",
    subtitle: "UPI Receipt",
    description: "Generate realistic standard BHIM UPI successful receipts with custom reference IDs, UTRs, and sender names.",
    badge: "India UPI",
    accent: "from-[#ff9933] to-[#138808]",
    hoverGlow: "rgba(255,153,51,0.15)",
    region: "India",
    regionGroup: "south_asia",
  },
  {
    name: "Fonepay",
    slug: "fonepay",
    subtitle: "Nepal QR Receipt",
    description: "Generate realistic Fonepay payment screenshots for Nepalese market demonstrations, merchant names, and trace IDs.",
    badge: "Nepal",
    accent: "from-[#ed1c24] to-[#c1272d]",
    hoverGlow: "rgba(237,28,36,0.15)",
    region: "Nepal",
    regionGroup: "south_asia",
  },
  // ── Middle East ──────────────────────────────────────────────────────
  {
    name: "STC Pay",
    slug: "stcpay",
    subtitle: "Saudi Mobile Payment",
    description: "Generate realistic STC Pay Saudi mobile payment receipt screenshots for Middle East fintech UI demos.",
    badge: "Saudi Arabia",
    accent: "from-[#6B2D8B] to-[#9B59B6]",
    hoverGlow: "rgba(107,45,139,0.15)",
    region: "Saudi Arabia",
    regionGroup: "nordics_mea",
  },
  {
    name: "KNET",
    slug: "knet",
    subtitle: "Kuwait Bank Payment",
    description: "Create realistic KNET Kuwaiti bank payment confirmation screenshots for Middle East fintech UI mockups.",
    badge: "Kuwait",
    accent: "from-[#007A3D] to-[#00A84F]",
    hoverGlow: "rgba(0,122,61,0.15)",
    region: "Kuwait",
    regionGroup: "nordics_mea",
  },
  // ── Africa ───────────────────────────────────────────────────────────
  {
    name: "PayShap",
    slug: "payshap",
    subtitle: "South Africa Instant Pay",
    description: "Create South African PayShap instant payment confirmation screenshots - the new RTP standard for ZAR transfers.",
    badge: "South Africa",
    accent: "from-[#00843D] to-[#00B84E]",
    hoverGlow: "rgba(0,132,61,0.15)",
    region: "South Africa",
    regionGroup: "nordics_mea",
  },
];

export default function PaymentPlatformsPage() {
  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ backgroundColor: "#0B0F14", fontFamily: "Inter, sans-serif", color: "#F8FAFC" }}
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles size={12} />
            <span>35+ Global, Australian &amp; Travel Payment Apps</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            Payment{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Receipt Mockups
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Generate pixel-perfect simulated payment receipts for PayID, Afterpay, Zip, Osko, BPAY, Alipay, WeChat Pay, UnionPay, PayPal, Venmo, Zelle, Stripe &amp; 20+ more global apps. Search by name or filter by region.
          </p>

          {/* Quick stats */}
          <div className="flex items-center justify-center flex-wrap gap-4 mt-8">
            {[
              { n: "35+", label: "Payment Platforms" },
              { n: "40+", label: "Countries Covered" },
              { n: "100%", label: "Free & Simulated" },
            ].map(({ n, label }) => (
              <div key={label} className="flex flex-col items-center px-5 py-3 rounded-xl bg-[#111827] border border-[#1E293B]">
                <span className="text-2xl font-black text-blue-400">{n}</span>
                <span className="text-xs text-[#64748B] font-semibold mt-0.5">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        {/* Live Search + Filterable Platforms Grid */}
        <PaymentDirectoryClient platforms={PAYMENT_PLATFORMS} />

        {/* SEO Region Table */}
        <div className="mb-12 bg-[#111827] border border-[#1E293B] rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
            <Globe size={20} className="text-blue-400" />
            Payment Apps by Country & Region
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1E293B]">
                  <th className="text-left py-3 pr-6 text-[#64748B] font-bold text-xs uppercase tracking-wider">Market</th>
                  <th className="text-left py-3 text-[#64748B] font-bold text-xs uppercase tracking-wider">Top Payment Apps</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { market: "🇺🇸 USA", apps: [["paypal", "PayPal"], ["venmo", "Venmo"], ["cashapp", "Cash App"], ["zelle", "Zelle"]] },
                  { market: "🇨🇦 Canada", apps: [["interac", "Interac e-Transfer"]] },
                  { market: "🇬🇧 UK", apps: [["paypal", "PayPal"], ["applepay", "Apple Pay"]] },
                  { market: "🇩🇪 Germany", apps: [["paypal", "PayPal"]] },
                  { market: "🇫🇷 France", apps: [["paypal", "PayPal"], ["wero", "Wero"]] },
                  { market: "🇳🇱 Netherlands", apps: [["ideal", "iDEAL"], ["wero", "Wero"]] },
                  { market: "🇧🇪 Belgium", apps: [["bancontact", "Bancontact"]] },
                  { market: "🇪🇸 Spain", apps: [["bizum", "Bizum"]] },
                  { market: "🇮🇹 Italy", apps: [["satispay", "Satispay"]] },
                  { market: "🇵🇱 Poland", apps: [["blik", "BLIK"]] },
                  { market: "🇵🇹 Portugal", apps: [["mbway", "MB WAY"]] },
                  { market: "🇨🇭 Switzerland", apps: [["twint", "TWINT"]] },
                  { market: "🇸🇪 Sweden", apps: [["swish", "Swish"]] },
                  { market: "🇳🇴 Norway", apps: [["vipps", "Vipps"]] },
                  { market: "🇩🇰 Denmark / 🇫🇮 Finland", apps: [["mobilepay", "MobilePay"]] },
                  { market: "🇸🇦 Saudi Arabia", apps: [["applepay", "Apple Pay"], ["stcpay", "STC Pay"]] },
                  { market: "🇰🇼 Kuwait", apps: [["knet", "KNET"], ["applepay", "Apple Pay"]] },
                  { market: "🇦🇺 Australia / 🇳🇿 NZ", apps: [["payid", "PayID"], ["afterpay", "Afterpay"], ["zip", "Zip"], ["osko", "Osko"], ["bpay", "BPAY"], ["beem", "Beem"], ["applepay", "Apple Pay"], ["paypal", "PayPal"]] },
                  { market: "🇨🇳 China (Traveller & Cross-Border UX)", apps: [["alipay", "Alipay"], ["wechatpay", "WeChat Pay"], ["unionpay", "UnionPay"]] },
                  { market: "🇿🇦 South Africa", apps: [["payshap", "PayShap"], ["applepay", "Apple Pay"]] },
                  { market: "🇮🇳 India", apps: [["googlepay", "Google Pay"], ["phonepe", "PhonePe"], ["paytm", "Paytm"], ["upi", "UPI"]] },
                ].map(({ market, apps }) => (
                  <tr key={market} className="border-b border-[#1E293B]/60 hover:bg-[#1E293B]/30 transition-colors">
                    <td className="py-3 pr-6 text-[#94A3B8] font-semibold whitespace-nowrap">{market}</td>
                    <td className="py-3">
                      <div className="flex flex-wrap gap-2">
                        {apps.map(([slug, label]) => (
                          <Link
                            key={slug}
                            href={`/payment/${slug}`}
                            className="text-xs font-semibold text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 px-2.5 py-1 rounded-lg transition-all"
                          >
                            {label}
                          </Link>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Adsterra 4:1 Native Banner */}
        <AdUnit variant="native" surface="card" className="mb-12" />

        {/* Disclaimer */}
        <div className="bg-[#111827] border border-yellow-500/10 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/25 rounded-xl text-yellow-500 shrink-0">
              <CreditCard size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold text-yellow-500 mb-1">⚠️ Responsible & Ethical Usage Notice</h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                ReviewCraft's payment receipt generators are for design presentations, product mockups, and educational purposes only. Generating fake billing confirmations to deceive, defraud, or bypass verification is strictly illegal. Always act ethically and follow local laws regarding design materials.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
