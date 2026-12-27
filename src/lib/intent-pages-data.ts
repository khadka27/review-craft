import type { Platform } from "@/types/review";

export type IntentSlug =
  | "review-card-generator"
  | "google-review-mockup"
  | "testimonial-card-generator"
  | "star-rating-component-generator"
  | "review-ui-testing"
  | "review-design-system";

export interface IntentPageConfig {
  slug: IntentSlug;
  initialPlatform: Platform;
  lockPlatform?: boolean;
  initialSample?: Partial<ReviewData>;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  h1: string;
  heroDescription: string;
  steps?: { title: string; detail: string }[];
  designTip?: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  checklistHeading: string;
  checklistItems: { title: string; detail: string }[];
  relatedLinks: { label: string; href: string; tag: string }[];
  faqs: { q: string; a: string }[];
}

import type { ReviewData } from "@/types/review";

export const INTENT_PAGES: Record<IntentSlug, IntentPageConfig> = {
  "review-card-generator": {
    slug: "review-card-generator",
    initialPlatform: "ecommerce",
    initialSample: {
      id: "sample-review-card-long",
      name: "Alexandria Hayes (Sample)",
      username: "alexandria.qa",
      title: "Sample: Compact travel keyboard holds up well during long QA sprints",
      content:
        "Fictional product feedback sample for testing multi-line wrapping: scissor switches feel consistent across long writing sessions, Bluetooth pairing stays steady between laptop and tablet, and matte keycaps resist smudges without glare under bright studio lighting.",
      rating: 4,
      likes: 18,
      replies: 2,
      shares: 1,
    },
    seoTitle: "Review Card Generator for Web and Mobile | ReviewCraft",
    seoDescription:
      "Design neutral review cards and customer feedback mockups for web, mobile, and Figma wireframes. Test names, star ratings, and multi-line text wrapping cleanly.",
    badge: "UI Component Prototyping",
    h1: "Design a review card for web or mobile",
    heroDescription:
      "Build neutral, customizable review card mockups in your browser to test reviewer names, star ratings, timestamps, and multi-line text wrapping across desktop and mobile frames.",
    steps: [
      {
        title: "Customize sample fields in Content",
        detail: "Edit the reviewer name, headline, star rating, and long/short feedback copy.",
      },
      {
        title: "Test themes & breakpoints in Device",
        detail: "Toggle Light/Dark mode and switch between Mobile (390px) and Desktop frames.",
      },
      {
        title: "Download clean exports",
        detail: "Open Export to save PNG, JPEG, or WebP prototypes for wireframes or QA reviews.",
      },
    ],
    designTip:
      "Always pair star icons with a numeric rating (e.g. 4.0 / 5) and test hyphenated surnames at 320px width to catch header overflow early.",
    overviewHeading: "Why Build Review Cards Before Live Reviews Arrive?",
    overviewParagraphs: [
      "Using generic Lorem ipsum placeholders hides real wrapping issues inside review cards: overflowing reviewer names, cramped rating badges on 390px screens, and unpredictable vertical card heights when customer photos are present.",
      "ReviewCraft lets UI/UX designers and frontend engineers generate realistic review card screenshots in PNG, JPEG, or WEBP directly in the browser-completely private and built strictly for design prototyping and QA testing.",
    ],
    checklistHeading: "Core Anatomy of High-Converting Review Card Components",
    checklistItems: [
      {
        title: "Identity Hierarchy",
        detail: "Circular avatar (with crisp initials fallback), truncated reviewer name using min-w-0, and subtle date metadata.",
      },
      {
        title: "WCAG AA Rating Signal",
        detail: "Accessible star glyphs paired with numeric values (e.g. 4.8 / 5) and high-contrast amber fills.",
      },
      {
        title: "Balanced Body Wrapping",
        detail: "Supports concise 1-sentence quotes through multi-paragraph 500-character reviews without shifting sibling columns.",
      },
      {
        title: "Light & Dark Theme Parity",
        detail: "Preview review card contrast across white e-commerce backgrounds and dark-surface mobile cards before code freeze.",
      },
    ],
    relatedLinks: [
      { label: "How to Test a Review Card on Mobile", href: "/guides/how-to-test-a-review-card-on-mobile", tag: "Mobile QA" },
      { label: "Sample Review Text for UI Testing", href: "/guides/sample-review-text-for-ui-testing", tag: "Fixtures" },
      { label: "Review Card QA Matrix", href: "/review-design-system", tag: "Design System" },
    ],
    faqs: [
      {
        q: "Can I switch between platform styles in this review card generator?",
        a: "Yes. Use the searchable Platform selector to switch across Google, Amazon, Trustpilot, G2, Testimonial Wall, App Store, and 50+ layouts.",
      },
      {
        q: "Are generated review cards free to use in Figma and pitch decks?",
        a: "Yes. Every mockup exports cleanly in PNG, JPEG, or WEBP with zero sign-up required for design mockups, presentations, and internal testing.",
      },
      {
        q: "Can generated cards be uploaded to live business listings?",
        a: "No. Generated cards are simulated design assets strictly for mockups, QA, and education-never for posting as genuine customer feedback.",
      },
    ],
  },
  "google-review-mockup": {
    slug: "google-review-mockup",
    initialPlatform: "google",
    lockPlatform: true,
    initialSample: {
      id: "sample-google-cafe",
      name: "Hannah Reid (Sample)",
      username: "Local Guide · Fictional Sample",
      title: "",
      content:
        "Fictional café sample: Stopped into Corner Roastery & Bakehouse before the morning train—bright window seating, quick espresso counter service, and fresh cardamom buns.",
      rating: 5,
      likes: 6,
      replies: 1,
      shares: 0,
    },
    seoTitle: "Google Review Mockup Generator | ReviewCraft",
    seoDescription:
      "Preview a fictional Maps-style Google review card for local service wireframes, agency mockups, and mobile UI layout testing. Free in your browser.",
    badge: "Google Maps & GBP UI",
    h1: "Preview a Google-style review card",
    heroDescription:
      "Customize a clearly fictional Maps-style local business review card with Local Guide metadata, star ratings, optional photo thumbnails, and light or dark mode previews.",
    steps: [
      {
        title: "Adjust local business sample details",
        detail: "Update the reviewer name, Local Guide line, and short place-visit summary.",
      },
      {
        title: "Toggle single card or rating badge",
        detail: "Inspect spacing in single-review mode or compact summary widget mode.",
      },
      {
        title: "Verify mobile framing & export",
        detail: "Check 390px phone wrapping and export clean PNG, JPEG, or WebP prototypes.",
      },
    ],
    designTip:
      "Maps-style reviews omit separate headlines—verify the 5-star row sits cleanly between reviewer metadata and the opening sentence on 390px viewports.",
    overviewHeading: "Prototyping Google Business Profile Card Layouts",
    overviewParagraphs: [
      "Google review cards omit separate headlines and open directly with reviewer identity, Local Guide metadata, five gold stars, relative timing, and multi-line review body-making accurate vertical spacing crucial on local service websites.",
      "Need Australian examples? Open our dedicated Google AU mockup tool (/platform/google-au) or switch between single-card view and summary rating badges right inside the form.",
    ],
    checklistHeading: "Key Elements Tested in Google Review UI Mockups",
    checklistItems: [
      {
        title: "Single Card vs Summary Badge",
        detail: "Toggle Google View Mode between individual detailed reviews and compact overall star rating summary widgets.",
      },
      {
        title: "Local Guide Metadata",
        detail: "Model realistic reviewer history lines alongside reviewer avatars on both desktop and 390px mobile widths.",
      },
      {
        title: "Image Gallery Impact",
        detail: "Upload sample dish, clinic, or contractor photos to verify how photo thumbnails alter testimonial grid heights.",
      },
      {
        title: "US, UK, CA & AU Ethics Alignment",
        detail: "Designed strictly for agency pitch decks and wireframe layouts-never for posting fake reviews to Google Maps.",
      },
    ],
    relatedLinks: [
      { label: "Google AU Review Mockup", href: "/platform/google-au", tag: "Australia" },
      { label: "Google Review Screenshots Guide", href: "/blog/google-review-screenshots-guide-for-marketers", tag: "Marketing" },
      { label: "US FTC Fake Review Rule Guide", href: "/blog/are-fake-reviews-illegal-us-ftc-rule", tag: "Compliance" },
    ],
    faqs: [
      {
        q: "Can I preview a Google rating summary badge as well as a single review?",
        a: "Yes. Switch Google View Mode to Summary Badge inside the form to prototype compact overall score badges.",
      },
      {
        q: "Do you have a localised Australian Google review mockup page?",
        a: "Yes. Visit our Australia Google Review Mockup page (/platform/google-au) or the Australia Hub (/au).",
      },
      {
        q: "Is ReviewCraft affiliated with Google LLC?",
        a: "No. ReviewCraft is an independent UI prototyping application.",
      },
    ],
  },
  "testimonial-card-generator": {
    slug: "testimonial-card-generator",
    initialPlatform: "testimonial",
    lockPlatform: true,
    initialSample: {
      id: "sample-testimonial-saas",
      name: "Maya Patel (Sample)",
      username: "Product Operations Lead, Northwind Ops",
      title: "Sample: Cleaner pricing page handoffs",
      content:
        "\"Replacing placeholder text with realistic two-line customer quotes helped our team balance card heights across our three-column SaaS pricing grid.\"",
      rating: 5,
      likes: 0,
      replies: 0,
      shares: 0,
    },
    seoTitle: "Testimonial Card Generator for Landing Pages | ReviewCraft",
    seoDescription:
      "Design brand-neutral testimonial cards with quote, role attribution, and high-contrast typography for SaaS landing pages and wireframes.",
    badge: "SaaS & Agency Wireframing",
    h1: "Design a testimonial card for a landing page",
    heroDescription:
      "Prototype a clean quote, author role, and attribution card for SaaS pricing pages, hero proof sections, and UI design systems without third-party platform chrome.",
    steps: [
      {
        title: "Enter quote & role attribution",
        detail: "Edit the sample two-line quote, author name, and role/company subtitle in Content.",
      },
      {
        title: "Inspect dark & light contrast",
        detail: "Preview subtitle legibility against white and dark surfaces using Design mode.",
      },
      {
        title: "Export for Figma or React QA",
        detail: "Download high-resolution PNG/WebP assets or compare grid heights visually.",
      },
    ],
    designTip:
      "Keep SaaS landing page quotes around 20–35 words so 3-column desktop grids stay visually aligned without oversized vertical gaps.",
    overviewHeading: "Clean Social Proof Architecture Without Third-Party Noise",
    overviewParagraphs: [
      "SaaS marketing sites and B2B agencies frequently prefer brand-neutral testimonial cards that match their own Tailwind or Figma design tokens cleanly without third-party platform chrome.",
      "Pre-loaded with the Custom Testimonial template (plus instant switching to Generic 5-Star, G2, Capterra, and LinkedIn), this tool lets product teams test quote cadence, role attribution lines, and mobile card grids in seconds.",
    ],
    checklistHeading: "Testimonial Card Best Practices for UX Designers",
    checklistItems: [
      {
        title: "Keep Quotes 25–45 Words",
        detail: "Matches standard 3-line hero grid cards on desktop and avoids orphan card heights across 3-column layouts.",
      },
      {
        title: "Attribution Clarity",
        detail: "Pair full name, role/company title, and clean headshot avatar to mirror authentic customer interview placement.",
      },
      {
        title: "Ethical Replacement Before Launch",
        detail: "Always swap sample placeholder quotes for verified customer interviews prior to shipping production marketing pages.",
      },
      {
        title: "Dark & Light Contrast Testing",
        detail: "Verify legibility of muted role subtitles and quotation icons against both white and slate surfaces.",
      },
    ],
    relatedLinks: [
      { label: "Design a SaaS Testimonial Section", href: "/guides/how-to-design-a-saas-testimonial-section", tag: "SaaS UI" },
      { label: "Simulated Reviews Safely in Prototypes", href: "/guides/simulated-reviews-ui-prototypes", tag: "Safety Guide" },
      { label: "Ethical Social Proof Guidelines", href: "/guides/ethical-social-proof", tag: "Compliance" },
    ],
    faqs: [
      {
        q: "Can I add star ratings to my testimonial card mockup?",
        a: "Yes. Choose Generic 5-Star, G2, or Trustpilot from the Platform dropdown to combine testimonial copy with 1–5 star bars.",
      },
      {
        q: "How should I label simulated testimonials in Figma decks?",
        a: "Add a clear slide note marking quotes as wireframe sample placeholders until approved customer stories are supplied.",
      },
    ],
  },
  "star-rating-component-generator": {
    slug: "star-rating-component-generator",
    initialPlatform: "generic5star",
    seoTitle: "Star Rating Component Generator - Accessible UI Mockups | ReviewCraft",
    seoDescription:
      "Prototype 1-star to 5-star UI rating components across ecommerce, SaaS, and app store styles. Test color contrast, WCAG accessibility, and responsive wrapping.",
    badge: "Rating Systems & WCAG",
    h1: "Star Rating Component Generator & Accessibility Sandbox",
    heroDescription:
      "Inspect and export 1-star through 5-star review component states across generic, Trustpilot, Google, Amazon, and App Store patterns with WCAG AA contrast guidance.",
    overviewHeading: "Testing Half-Star, 1-Star & 5-Star UI States Visually",
    overviewParagraphs: [
      "Designers often test a rating widget only in its bright 5-star ideal state. Real review systems must communicate 1-star dissatisfaction, 3-star mixed feedback, and score labels clearly across colour-blindness and screen-reader scenarios.",
      "Adjust scores interactively, toggle Large Text QA, and switch between platform themes to verify visual balance before writing React or Tailwind rating code.",
    ],
    checklistHeading: "Star Rating Accessibility & Engineering Checklist",
    checklistItems: [
      {
        title: "Minimum 3:1 Non-Text Contrast",
        detail: "Ensure star fill colours meet WCAG 1.4.11 contrast against light card backgrounds-avoid pale pastel yellows.",
      },
      {
        title: "Programmatic ARIA Announcements",
        detail: "Wrap decorative SVG glyphs with aria-hidden=\"true\" and expose rating scores via a single descriptive aria-label.",
      },
      {
        title: "Pair Glyphs With Numeric Scores",
        detail: "Displaying 4.5 / 5 alongside visual stars helps low-vision and screen-magnifier users read ratings immediately.",
      },
      {
        title: "Keyboard Interactive Selectors",
        detail: "Use native semantic radio groups for interactive rating inputs so Arrow keys and Screen Readers navigate cleanly.",
      },
    ],
    relatedLinks: [
      { label: "Accessible Star Rating WCAG Guide", href: "/guides/accessible-star-rating-components-wcag", tag: "WCAG AA" },
      { label: "Review Interface Accessibility", href: "/guides/review-interface-accessibility", tag: "Standards" },
      { label: "Review UI Testing Tool", href: "/review-ui-testing", tag: "QA Sandbox" },
    ],
    faqs: [
      {
        q: "Which color contrast ratio applies to star icons?",
        a: "Under WCAG 2.1 Level AA Success Criterion 1.4.11 (Non-text Contrast), filled star icons should achieve at least 3:1 contrast against adjacent card backgrounds.",
      },
      {
        q: "Can I test 1-star negative states here?",
        a: "Yes. Click the 1-star selector in the form or switch the Platform dropdown to Generic 1-Star.",
      },
    ],
  },
  "review-ui-testing": {
    slug: "review-ui-testing",
    initialPlatform: "generic1star",
    seoTitle: "Review UI Testing Tool - Stress-Test Edge Cases & 390px Layouts | ReviewCraft",
    seoDescription:
      "Stress-test review UI components with 1-star complaints, 500-character blocks, CJK text, Large Text QA scaling, and 390px mobile frames before release.",
    badge: "QA & Usability Testing",
    h1: "Review UI Testing Workspace for Edge Cases & Mobile QA",
    heroDescription:
      "Evaluate how 1-star reviews, 500-character feedback walls, long reviewer names, and 115% Large Text accessibility scaling hold up across 390px mobile and desktop viewports.",
    overviewHeading: "Catch Review Layout Bugs Before Production Users Do",
    overviewParagraphs: [
      "Production review feeds break on edge cases: a 1-star escalation with 480 characters, missing avatars, or German/CJK strings that push badge containers outside mobile margins.",
      "Pre-loaded with a critical 1-star configuration and quick industry presets (SaaS, Hotel, E-Commerce, Local Service), this QA sandbox helps engineering and product teams audit card resilience quickly.",
    ],
    checklistHeading: "Essential QA Checks for Customer Feedback Modules",
    checklistItems: [
      {
        title: "1-Star Negative Tone & Replies",
        detail: "Confirm critical scores, apology badges, and support replies preserve readable hierarchy without harsh low-contrast reds.",
      },
      {
        title: "500-Character Wrapping & Line Clamp",
        detail: "Toggle Large Text QA to verify font scaling at 115%+ never clips lines or overlaps action buttons.",
      },
      {
        title: "390px Mobile Breakpoint Verification",
        detail: "Switch Screen Mode to Mobile to validate padding, image thumbnail grids, and touch targets.",
      },
      {
        title: "Strict Staging Isolation",
        detail: "Never reuse fictional QA copy in live customer-facing databases; isolate fixtures under dedicated test suites.",
      },
    ],
    relatedLinks: [
      { label: "Review UI Testing Checklist", href: "/guides/review-ui-testing-checklist", tag: "QA Checklist" },
      { label: "Usability Testing & A/B Wireframes", href: "/guides/testing-review-interfaces", tag: "Usability" },
      { label: "Accessibility Standards Guide", href: "/guides/review-interface-accessibility", tag: "WCAG" },
    ],
    faqs: [
      {
        q: "How do I test enlarged accessibility font sizes here?",
        a: "Click the Large Text QA toggle right below the hero banner to inspect scaled typography spacing.",
      },
      {
        q: "What mobile width does Mobile Screen Mode simulate?",
        a: "Mobile Screen Mode constrains the live preview to a smartphone viewport (~390px container width) so you can inspect wrapping prior to export.",
      },
    ],
  },
  "review-design-system": {
    slug: "review-design-system",
    initialPlatform: "g2",
    seoTitle: "Review Design System Guide & Component Playground | ReviewCraft",
    seoDescription:
      "Compare review UI anatomy, typography scales, badge tokens, and structured B2B/B2C layout patterns across Google, G2, Trustpilot, Amazon, and App Store.",
    badge: "Design Systems & Tokens",
    h1: "Review Design System Playground & Pattern Comparison",
    heroDescription:
      "Benchmark structured B2B SaaS cards (G2, Capterra, Clutch), B2C marketplace templates (Amazon, ProductReview AU), and editorial cards to unify your design system.",
    overviewHeading: "Standardizing Review Components Across Multi-Product Teams",
    overviewParagraphs: [
      "Growing product organizations often end up with four inconsistent testimonial cards across marketing landing pages, help docs, checkout flows, and in-app banners.",
      "Compare B2B structured patterns (Pros/Cons, Company Size, Role) against lightweight consumer cards right inside the interactive generator, then adopt our React & Tailwind reference architecture.",
    ],
    checklistHeading: "Design Token Decisions for Review Components",
    checklistItems: [
      {
        title: "Consistent Radius & Border Elevation",
        detail: "Stick to 12px–16px card radiuses with 1px light slate borders (#E2E8F0) so cards group cleanly in 2–4 column grids.",
      },
      {
        title: "Typography Token Scale",
        detail: "16px bold summary titles, 14px relaxed body prose (leading-relaxed), and at least 12px Slate-600 metadata text.",
      },
      {
        title: "Structured B2B Metadata Pills",
        detail: "Limit verified badges and role chips to a single wrapping flex row so badges never collide on narrow phones.",
      },
      {
        title: "Cross-Platform Benchmarking",
        detail: "Inspect G2, Capterra, Amazon, Google, Trustpilot, and TripAdvisor side by side via the Platform dropdown.",
      },
    ],
    relatedLinks: [
      { label: "Review UI Design & Testing Pillar", href: "/guides/review-ui-design-testing-guide", tag: "Pillar Guide" },
      { label: "Component Anatomy Guide", href: "/guides/designing-review-components", tag: "Anatomy" },
      { label: "Build a Review Card in React", href: "/guides/build-review-card-component-react", tag: "React & Tailwind" },
    ],
    faqs: [
      {
        q: "Which templates showcase B2B SaaS review card architecture?",
        a: "Try G2, Capterra, Clutch, and LinkedIn inside the Platform selector to inspect Pros/Cons blocks, company size lines, and project badges.",
      },
      {
        q: "Do you provide React and Tailwind reference guides?",
        a: "Yes. Check our React & Tailwind Review Card guide and Component Anatomy guide linked below.",
      },
    ],
  },
};
