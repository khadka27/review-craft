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
  seoTitle: string;
  seoDescription: string;
  badge: string;
  h1: string;
  heroDescription: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  checklistHeading: string;
  checklistItems: { title: string; detail: string }[];
  relatedLinks: { label: string; href: string; tag: string }[];
  faqs: { q: string; a: string }[];
}

export const INTENT_PAGES: Record<IntentSlug, IntentPageConfig> = {
  "review-card-generator": {
    slug: "review-card-generator",
    initialPlatform: "google",
    seoTitle: "Review Card Generator - Free Customer Feedback UI Mockups | ReviewCraft",
    seoDescription:
      "Design realistic customer review card mockups in seconds. Customise avatars, star ratings, titles, badges, and mobile/desktop layouts for Figma, React, and decks.",
    badge: "UI Component Prototyping",
    h1: "Review Card Generator for Web, Mobile & Figma Mockups",
    heroDescription:
      "Create clean, realistic customer review cards across 50+ UI styles in your browser. Ideal for landing page wireframes, React component QA, and client presentations.",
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
      { label: "Review UI Design & Testing Pillar", href: "/guides/review-ui-design-testing-guide", tag: "Pillar Guide" },
      { label: "Build a Review Card in React", href: "/guides/build-review-card-component-react", tag: "React Guide" },
      { label: "Customer Review Card: 20 UX Patterns", href: "/guides/customer-review-card-ux-patterns", tag: "UX Patterns" },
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
    seoTitle: "Google Review Mockup Generator - Local Business & Maps UI | ReviewCraft",
    seoDescription:
      "Create Google-style review card mockups for local service wireframes, agency pitch decks, and mobile Maps UI testing. Free browser-based PNG/JPEG export.",
    badge: "Google Maps & GBP UI",
    h1: "Google Review Mockup Generator for Wireframes & Agency Decks",
    heroDescription:
      "Prototype authentic Google Business Profile & Maps review cards with Local Guide tags, star ratings, photo strips, and mobile/desktop framing-for UX design and demos.",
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
    seoTitle: "Testimonial Card Generator - SaaS Social Proof UI Mockups | ReviewCraft",
    seoDescription:
      "Build clean B2B SaaS & agency testimonial card mockups for pricing pages, hero banners, and Figma wireframes. Editable avatars, roles, quotes & star cards.",
    badge: "SaaS & Agency Wireframing",
    h1: "Testimonial Card Generator for SaaS Pricing & Landing Pages",
    heroDescription:
      "Design polished brand-neutral customer testimonial cards and 5-star praise blocks to prototype pricing pages, hero social proof sections, and client case study layouts.",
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
      { label: "Ethical Social Proof Guidelines", href: "/guides/ethical-social-proof", tag: "Compliance" },
      { label: "Simulated Reviews Safely in Prototypes", href: "/guides/simulated-reviews-ui-prototypes", tag: "Safety Guide" },
      { label: "Social Proof Design Principles", href: "/guides/social-proof-design", tag: "UI Hierarchy" },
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
