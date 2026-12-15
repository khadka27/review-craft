import type { GuidePost } from "@/lib/guides-data";

export const SUPPORTING_SEO_GUIDES: GuidePost[] = [
  {
    slug: "how-to-design-a-mobile-chat-interface",
    title: "How to Design a Mobile Chat Interface: Grouping, Composers & Safe Areas",
    seoTitle: "How to Design a Mobile Chat Interface - UI Architecture Guide | ReviewCraft",
    seoDescription:
      "Design readable mobile messaging screens covering consecutive bubble grouping, inline read ticks, dynamic safe areas, and accessible light/dark contrast.",
    category: "Mobile Messaging UX",
    description:
      "Learn practical component architecture for iOS and Android chat screens: consecutive turn spacing, 36px header avatars, and touch-safe composers.",
    readTime: "8 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Design Systems Team",
      role: "Mobile & Frontend Architecture",
    },
    relatedTools: [
      { name: "Discord Chat Mockup Tool", href: "/chat/discord", slug: "discord" },
      { name: "Messenger Chat UI Preview", href: "/chat/messenger", slug: "messenger" },
      { name: "iMessage iOS Conversation Mockup", href: "/chat/imessage", slug: "imessage" },
    ],
    content: `
# How to Design a Mobile Chat Interface: Grouping, Composers & Safe Areas

Mobile messaging screens live under strict viewport constraints. On a 390px phone screen, oversized headers or inflated avatars quickly crowd conversation history down to just two or three visible messages.

## 1. Consecutive Message Grouping
When a single speaker sends two or more consecutive bubbles, tighten vertical spacing from \`8px\` down to \`2px–3px\` and sharpen the shared facing corner radius from \`18px\` to \`6px\`. Users visually parse clustered turns as a single thought without scanning duplicate timestamps.

## 2. Keeping Avatars & Icons Proportionate
- **Header Avatars**: Target \`34px–38px\` so two-line display names and presence text fit cleanly inside a \`54px\` navigation bar.
- **Channel / Thread Feeds (Discord)**: Keep inline avatars near \`38px–40px\` aligned strictly to the left baseline.
- **Line Width Cap**: Cap chat bubbles around \`78%\` horizontal width to keep left/right speaker separation effortless.

## 3. Respecting Device Safe Areas
Never let navigation controls clip behind iOS Dynamic Island insets (\`47pt–62pt\`) or rest flush against the bottom home indicator (\`34pt\`). Keep hardware bezels cleanly outside your logical screen layout. Test live across our [Messenger Chat Mockup Tool](/chat/messenger) and [iMessage Mockup Tool](/chat/imessage).
`,
  },
  {
    slug: "mobile-ui-dimensions-for-ios-and-android",
    title: "Mobile UI Dimensions for iOS and Android: Logical Viewports & DPR Guide",
    seoTitle: "Mobile UI Dimensions for iOS & Android - Logical Viewport Reference",
    seoDescription:
      "Reference table for logical widths, safe-area insets, and DPR multipliers across iPhone SE, iPhone 16 Pro Max, and Material 3 Android viewports.",
    category: "Responsive Engineering",
    description:
      "Exact logical viewport sizes, top/bottom safe-area heights, and uniform scaling strategies for iOS and Android UI design testing.",
    readTime: "6 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Design Systems Team",
      role: "Frontend & Mobile Engineering",
    },
    relatedTools: [
      { name: "ReviewCraft Multi-Device Studio", href: "/studio", slug: "studio" },
      { name: "iMessage Conversation Mockup", href: "/chat/imessage", slug: "imessage" },
    ],
    content: `
# Mobile UI Dimensions for iOS and Android: Logical Viewports & DPR Guide

Responsive design tools should separate **editor chrome size** from the **logical target viewport**. If a component uses viewport breakpoints instead of uniform canvas scaling, icons and fonts shrink unpredictably when resizing an editor sidebar.

## Common Logical Viewport Targets

| Preset | Logical Size | Typical DPR | Top Inset |
|---|---|---|---|
| iPhone SE | 375 × 667 | 2x | 20pt |
| iPhone 13 | 390 × 844 | 3x | 47pt |
| iPhone 16 Pro Max | 440 × 956 | 3x | 62pt |
| Android Compact | 360 × 800 | Configurable | 32dp |
| Android Large | 412 × 915 | Configurable | 38dp |

Explore all 13 presets inside the [ReviewCraft Studio Workspace](/studio).
`,
  },
  {
    slug: "how-to-test-messaging-interfaces-with-sample-data",
    title: "How to Test Messaging Interfaces with Synthetic Sample Data",
    seoTitle: "How to Test Messaging Interfaces with Sample Data - QA Guide | ReviewCraft",
    seoDescription:
      "Learn how QA engineers and product teams validate truncation, CJK scripts, RTL text, and reply previews using deterministic synthetic conversation fixtures.",
    category: "QA & Software Testing",
    description:
      "Use synthetic handles, long URL strings, and mixed timestamps to expose overflow regressions before shipping messaging apps.",
    readTime: "7 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft QA Engineering",
      role: "Visual Regression & Accessibility",
    },
    relatedTools: [
      { name: "Discord Chat Mockup Tool", href: "/chat/discord", slug: "discord" },
      { name: "Telegram Chat Mockup Tool", href: "/chat/telegram", slug: "telegram" },
    ],
    content: `
# How to Test Messaging Interfaces with Synthetic Sample Data

Testing chat components with short two-word "Hello world" fixtures misses real-world UI bugs: unbroken query strings, hyphenated names, voice-note durations, and date separator shifts.

## Essential QA Fixture Checklist
1. **Unbroken Tokens**: Test long tracking URLs inside a 360px bubble to confirm \`overflow-wrap: anywhere\`.
2. **Dark vs. Light Themes**: Audit secondary timestamps inside outgoing dark emerald and slate bubbles to keep contrast legible.
3. **Chronological Date Groups**: Ensure date dividers always match sorted message history cleanly.

Try these scenarios in the [Discord Chat Mockup Tool](/chat/discord) or [WhatsApp Chat Mockup Tool](/chat/whatsapp).
`,
  },
  {
    slug: "how-to-design-accessible-star-rating-components",
    title: "How to Design Accessible Star Rating Components (WCAG AA Guide)",
    seoTitle: "How to Design Accessible Star Rating Components - WCAG AA | ReviewCraft",
    seoDescription:
      "Build semantic, screen-reader friendly 5-star and tile rating components with proper aria-labels, SVG crispness, and >=3:1 graphical contrast.",
    category: "Accessibility & UI Systems",
    description:
      "Practical React and HTML patterns for accessible rating badges, color-blind safe star contrast, and crisp vector geometry.",
    readTime: "6 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Accessibility Team",
      role: "WCAG UI Architecture",
    },
    relatedTools: [
      { name: "Google Review UI Mockup", href: "/platform/google", slug: "google" },
      { name: "Trustpilot Review Layout Tool", href: "/platform/trustpilot", slug: "trustpilot" },
    ],
    content: `
# How to Design Accessible Star Rating Components (WCAG AA Guide)

Star ratings are compact data visualizations. Relying solely on low-contrast pale yellow icons or unlabelled Unicode stars makes feedback scores invisible to screen readers and hard to parse for low-vision shoppers.

## Practical Checklist
- Pair visual SVG glyphs with a descriptive container \`aria-label="4.5 out of 5 stars"\` and mark decorative stars \`aria-hidden="true"\`.
- Do not rely on color alone: distinct empty vs. filled shapes or tile fills ensure clear perception under color-vision deficiencies.
- Keep star glyphs crisply aligned inside \`14px–18px\` viewboxes without mixing stroke weights.

Compare star versus square tile ratings across our [Google Review UI Mockup](/platform/google) and [Trustpilot Review Layout Tool](/platform/trustpilot).
`,
  },
  {
    slug: "how-to-identify-fake-google-reviews",
    title: "How to Identify Fake Google Reviews & Protect Authentic Social Proof",
    seoTitle: "How to Identify Fake Google Reviews - Integrity Guide | ReviewCraft",
    seoDescription:
      "Learn practical warning signs of coordinated or fabricated Google reviews, why businesses must never post simulated feedback, and how to earn real trust.",
    category: "Review Integrity",
    description:
      "Spot suspicious review velocity spikes, vague repetitive phrasing, and reviewer profile patterns while keeping UI prototypes clearly separated from live listings.",
    readTime: "7 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Editorial Team",
      role: "Trust & Compliance Education",
    },
    relatedTools: [
      { name: "Google Review UI Mockup", href: "/platform/google", slug: "google" },
      { name: "Yelp Review UI Mockup", href: "/platform/yelp", slug: "yelp" },
    ],
    content: `
# How to Identify Fake Google Reviews & Protect Authentic Social Proof

Both the US Federal Trade Commission rule and major consumer laws in the UK and Australia strictly prohibit posting, buying, or orchestrating fake consumer reviews. Beyond regulatory penalties, fabricated reviews erode buyer trust rapidly.

## Warning Signals of Suspicious Review Activity
- Sudden bursts of vague 5-star or 1-star ratings within hours without corresponding customer traffic.
- Repeated identical phrasing or awkward template copy across unrelated business categories.
- Reviewer accounts leaving dozens of remote reviews across distant cities on the same day.

When preparing internal design slides or UX studies, keep visual prototypes strictly fictional inside tools like our [Google Review UI Mockup](/platform/google) and never upload simulated assets to real business profiles.
`,
  },
  {
    slug: "how-to-verify-cash-app-payments",
    title: "How to Verify Cash App & Venmo Payments Safely (Anti-Scam Guide)",
    seoTitle: "How to Verify Cash App & Venmo Payments Safely | ReviewCraft",
    seoDescription:
      "Never rely on texted or shown screenshots when selling online. Learn official in-app ledger checks and common US marketplace payment scam scripts.",
    category: "Consumer Payment Safety",
    description:
      "Actionable safety verification steps for peer-to-peer marketplace sellers using Cash App, Venmo, or Zelle in the United States.",
    readTime: "6 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Consumer Safety Team",
      role: "Payment Education",
    },
    relatedTools: [
      { name: "Cash App Payment Safety Guide", href: "/payment/cashapp", slug: "cashapp" },
      { name: "Venmo Verification Guide", href: "/payment/venmo", slug: "venmo" },
    ],
    content: `
# How to Verify Cash App & Venmo Payments Safely (Anti-Scam Guide)

In local US marketplace transactions, social-engineering scammers routinely display edited payment confirmation screens or spoofed "pending business upgrade" emails.

## Three Non-Negotiable Verification Rules
1. **Verify Inside Your Own App**: Open Cash App Activity or Venmo Statements directly on your own phone - never inspect a photo on the buyer's screen.
2. **Reject 'Unlock Fee' Claims**: Neither Cash App nor Venmo requires recipients to pay a fee or send money back to unlock incoming funds.
3. **Confirm Cleared Balance**: Wait until settled balance updates before releasing electronics, vehicles, or services.

Review visual verification indicators in our [Cash App Safety Guide](/payment/cashapp) and [Venmo Verification Guide](/payment/venmo).
`,
  },
  {
    slug: "how-to-verify-digital-payments-safely",
    title: "How to Verify Digital Payments Safely: UPI UTR, NPP PayID & Card Auth",
    seoTitle: "How to Verify Digital Payments Safely Around the World | ReviewCraft",
    seoDescription:
      "Merchant verification playbook covering India UPI 12-digit UTRs, Australian PayID NPP checks, and international wallet settlement logs.",
    category: "Consumer Payment Safety",
    description:
      "Stop edited screenshot fraud across retail counters and marketplaces using transaction reference IDs and direct bank ledger confirmation.",
    readTime: "7 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Consumer Safety Team",
      role: "Global Fintech Education",
    },
    relatedTools: [
      { name: "PhonePe Verification Guide", href: "/payment/phonepe", slug: "phonepe" },
      { name: "PayID Australia Safety Guide", href: "/payment/payid", slug: "payid" },
    ],
    content: `
# How to Verify Digital Payments Safely: UPI UTR, NPP PayID & Card Auth

Across India (UPI / PhonePe / Paytm), Australia (PayID / Osko), and Europe (Wero / Bizum / BLIK), instant rails settle in seconds - yet scammers exploit visual trust in confirmation screens.

## Universal Verification Habits
- Match **12-digit UTR numbers** inside your merchant app or linked savings SMS rather than trusting cropped screenshots.
- Remember: entering a **UPI PIN** or **Mobile PIN** authorizes a debit - you never enter a PIN to receive funds.
- On Australian **PayID / Osko**, ignore emails demanding you pay a refund to upgrade to a "business account".

Study real verification cues in our [PhonePe UPI Guide](/payment/phonepe) and [PayID Australia Guide](/payment/payid).
`,
  },
  {
    slug: "png-vs-jpeg-vs-webp-for-ui-screenshots",
    title: "PNG vs JPEG vs WebP for UI Screenshots & Design Documentation",
    seoTitle: "PNG vs JPEG vs WebP for UI Screenshots - Export Guide | ReviewCraft",
    seoDescription:
      "Choose the best export format and DPR resolution (1x to 4x) to keep crisp vector borders and typography artifacts-free in UI mockups.",
    category: "Design Export & Assets",
    description:
      "Compare lossless PNG, WebP, JPEG, and vector-sharp PDF exports when exporting UI components for documentation and Core Web Vitals.",
    readTime: "5 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Design Systems Team",
      role: "Frontend Asset Optimization",
    },
    relatedTools: [
      { name: "ReviewCraft Multi-Device Studio", href: "/studio", slug: "studio" },
      { name: "Google Review UI Mockup", href: "/platform/google", slug: "google" },
    ],
    content: `
# PNG vs JPEG vs WebP for UI Screenshots & Design Documentation

When exporting high-contrast text, thin 1px dividers, and SVG rating icons, format selection determines whether text looks razor-sharp or exhibits fuzzy compression halos.

- **Lossless PNG (2x / 3x DPR)**: Best for Figma imports, design specs, and dark-mode UI where flat colors and crisp anti-aliased text matter most.
- **WebP**: Ideal for fast-loading documentation pages and blogs, keeping sharp edges at roughly 25–35% smaller file weight than PNG.
- **JPEG**: Only recommended when the frame contains large photographic attachments and file size outweighs crispness on small captions.
- **PDF**: Ideal for printable invoice sheets or multi-page UX handoff decks.

Try exporting at 1x, 2x, 3x, or 4x DPR directly in [ReviewCraft Studio](/studio).
`,
  },
  {
    slug: "how-to-test-stripe-payments-in-test-mode",
    title: "How to Test Stripe Payments in Test Mode & Design Checkout Confirmations",
    seoTitle: "How to Test Stripe Payments in Test Mode & Receipt UI | ReviewCraft",
    seoDescription:
      "Pair Stripe Test Mode webhooks and PaymentIntent verification with clean SaaS receipt UI prototypes during local frontend engineering.",
    category: "Developer Engineering",
    description:
      "Best practices for testing SaaS checkout confirmation screens using Stripe Test Mode fixtures and signed webhooks.",
    readTime: "6 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Developer Docs",
      role: "SaaS Checkout Engineering",
    },
    relatedTools: [
      { name: "Stripe Test Mode & UI Guide", href: "/payment/stripe", slug: "stripe" },
      { name: "Sample E-Commerce Invoice", href: "/bill-generator/amazon", slug: "amazon" },
    ],
    content: `
# How to Test Stripe Payments in Test Mode & Design Checkout Confirmations

When building SaaS billing dashboards, engineers need clear confirmation UI alongside strict server-side verification.

1. Never grant paid entitlements based purely on client-side query params - always listen for signed \`payment_intent.succeeded\` webhook events on the backend.
2. Keep test-mode confirmation screens distinct from production billing records in documentation.
3. Prototype responsive confirmation card layouts safely with our [Stripe Payment UI Guide](/payment/stripe).
`,
  },
  {
    slug: "how-to-use-synthetic-data-in-software-testing",
    title: "How to Use Synthetic Data in Software Testing & Visual QA Suites",
    seoTitle: "How to Use Synthetic Data in Software Testing - Visual QA | ReviewCraft",
    seoDescription:
      "Replace production PII in UI tests, visual regression snapshots, and stakeholder demos using structured synthetic names, dates, and locales.",
    category: "QA & Software Testing",
    description:
      "Strategies for building deterministic, privacy-safe test fixtures across e-commerce cards, chat threads, and billing layouts.",
    readTime: "6 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft QA Engineering",
      role: "Test Automation",
    },
    relatedTools: [
      { name: "ReviewCraft Multi-Device Studio", href: "/studio", slug: "studio" },
      { name: "Shopify Product Review UI", href: "/platform/shopify", slug: "shopify" },
    ],
    content: `
# How to Use Synthetic Data in Software Testing & Visual QA Suites

Using real customer names, emails, or order IDs inside screenshots, bug tickets, or Playwright visual regression suites creates serious privacy compliance risks under GDPR and CCPA.

Using **synthetic sample data** lets frontend teams lock deterministic dates, currency formats, and stress-test names ("Alexandria Montgomery-Hayes") so Playwright diffs catch genuine CSS regressions reliably across CI runs.
`,
  },
];
