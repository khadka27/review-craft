export interface GuidePost {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  category: string;
  description: string;
  readTime: string;
  date: string;
  lastUpdated?: string;
  author: {
    name: string;
    role: string;
  };
  reviewer?: string;
  relatedTools?: { name: string; href: string; slug: string }[];
  content: string;
}

import { SUPPORTING_SEO_GUIDES } from "@/content/articles/supporting-articles";

const CORE_GUIDES: GuidePost[] = [
  {
    slug: "review-mockups",
    title: "The Complete Guide to Designing Review UI Mockups for Web & Mobile",
    seoTitle: "Review Mockups: The Complete Design Guide | ReviewCraft",
    seoDescription:
      "What review mockups are, when to use them, and how to design review cards that test well - with examples from 38 platform layouts.",
    category: "UI/UX Prototyping",
    description: "What review mockups are, when to use them, and how to design review cards that test well - with examples from 38 platform layouts.",
    readTime: "12 min read",
    date: "2026-08-14",
    lastUpdated: "2026-11-29",
    author: {
      name: "ReviewCraft Design Team",
      role: "UI/UX & Product Design Specialist"
    },
    reviewer: "Abishek Khadka, Lead Product Designer",
    relatedTools: [
      { name: "Google Review Mockup Generator", href: "/platform/google", slug: "google" },
      { name: "Amazon Review Mockup Generator", href: "/platform/amazon", slug: "amazon" },
      { name: "Testimonial Wall Generator", href: "/platform/testimonial", slug: "testimonial" },
    ],
    content: `
# The Complete Guide to Designing Review UI Mockups for Web & Mobile

Customer feedback visual cards are among the most critical visual components in modern interface design. Whether you are building an e-commerce storefront, a SaaS landing page, or a mobile marketplace app, review UI mockups communicate trust, establish visual hierarchy, and help users evaluate value propositions at a glance.

This comprehensive guide breaks down the visual anatomy, design system tokens, typography rules, and responsive layout patterns required to create effective review card wireframes and prototypes.

---

## 1. Visual Anatomy of a Modern Review Component

A well-structured review component balances information density with visual clarity. When designing review cards for prototypes, ensure every sub-component serves an explicit communication purpose:

### Primary Structural Nodes:
1. User Identity Header:
   - Avatar Container: Standard 40x40px or 48x48px circular image frame with fallback initials.
   - User Display Name: Primary font weight (Semibold/Bold, 14-16px) with clean line-height.
   - Verification Indicator: Subdued icon (e.g., checkmark badge) representing account or purchase status in prototype state.
   - Timestamp / Locale: Secondary text opacity (400 weight, 12-14px, muted slate/gray).

2. Rating Component & Score Display:
   - Star Rating Scale: 5-point visual star container (20x20px icons, 2px padding). Use contrasting HSL color tokens (e.g., #F59E0B or #FFC72C) for filled stars and neutral HSL for empty state (#E2E8F0).
   - Numerical Score Tag: Optional badge (e.g., 4.9 / 5.0) for quick scannability in summary dashboards.

3. Content Body Container:
   - Headline / Title: Short, punchy summary (16-18px font size, line-height 1.4).
   - Feedback Prose: Body paragraph (14-16px, line-height 1.6). Limit prose container width to 60-75 characters per line for optimal reading ergonomics.

4. Engagement & Micro-Interaction Footer:
   - Helpful / Reaction Counters (Thumbs Up, Helpful Vote Count).
   - Reply Thread Indicator (e.g., "Developer Response Attached").

---

## 2. Layout Patterns for Desktop vs Mobile Viewports

Designing responsive review components requires adapting layout flow based on device screen constraints:

### Desktop Grid Layouts (Multi-Column & Masonry)
On desktop viewports (1024px+), review cards are commonly presented in:
- 3-Column Grid: Fixed 320-380px card widths with 24px column gap. Excellent for testimonial summary sections.
- Horizontal Cards with Sidebar Filters: Left-hand filter panel (facet ratings, search, breakdown bar) paired with a stacked 1-column review feed.

### Mobile Viewport Optimization (375px-414px)
On mobile devices:
- Horizontal Swipe Carousel: Touch-friendly card carousels with visible peek edges (e.g., 85% viewport width per card) indicating horizontal scrollability.
- Single-Column Vertical Stack: Full-width cards with 16px padding and subtle bottom border separators (1px solid #F1F5F9).

---

## 3. Micro-Typography & Color Token Guidelines

To maintain visual realism in UI wireframes, follow these established design system tokens:

CSS Design System Tokens for Review Components:
- Background: #FFFFFF
- Border: #E2E8F0
- Border Radius: 12px
- Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05)
- Primary Font: 'Inter', system-ui, sans-serif
- Title Text: #0F172A
- Body Text: #334155
- Muted Text: #64748B
- Star Filled: #F59E0B
- Star Empty: #CBD5E1

### Typography Contrast Rules
- Headline: Font-weight 600 or 700. Contrast ratio minimum 4.5:1 against card background.
- Prose: Font-weight 400. Line height 1.5 to 1.6 for comfortable scanning.
- Metadata: Font-weight 400 or 500. Use muted slate colors to maintain visual hierarchy.

---

## 4. Prototype Scenarios & Wireframing Best Practices

When creating wireframes in prototyping software or visual mockup tools:
- Test Both Edge Cases: Always test card wrapping with short 1-line feedback vs long 500-word feedback paragraphs to ensure layout containers expand gracefully.
- Include Critical States: Do not design exclusively 5-star positive cards. Include 3-star and 4-star feedback layouts to test how mixed rating feeds look in UI state demonstrations.
- Maintain Simulation Disclaimers: In client presentations and design system documentation, clearly label simulated visual components to distinguish wireframe prototypes from live customer data.
`
  },
  {
    slug: "social-proof-design",
    title: "Principles of Social Proof Interface Design & Layout Hierarchy",
    category: "Design Strategy",
    description: "An in-depth exploration of visual hierarchy, component density, and layout balance when presenting social proof UI in product landing pages.",
    readTime: "14 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Research",
      role: "Product Strategy & UX Architect"
    },
    content: `
# Principles of Social Proof Interface Design & Layout Hierarchy

Social proof is a fundamental psychological driver in digital user experience. When users land on an unfamiliar web product or mobile app, they actively look for visual signals that demonstrate peer validation, activity, and trust.

Designing social proof interface components requires more than pasting star icons onto a page. It demands a rigorous understanding of visual hierarchy, cognitive load, spatial arrangement, and content density.

---

## 1. The 4 Core Types of Social Proof Components

Modern UI/UX design systems utilize four distinct visual patterns for social proof:

1. Aggregated Summary Headers:
   - Displays overall score averages (e.g., 4.8 / 5.0 out of 2,400+ Ratings).
   - Features histogram distribution bars showing rating breakdown percentages across 1-5 stars.

2. Individual Customer Feedback Cards:
   - Detailed visual cards featuring reviewer avatar, date, location, verified purchase badge, and prose commentary.

3. Logo Grid & Accreditation Rows:
   - Horizontal client/media logo bars displayed in low-saturation or monochrome styles to convey institutional trust.

4. Real-Time Activity Micro-Banners:
   - Small notification pills (e.g., "Sarah from Austin signed up 5 mins ago") designed to convey active platform velocity.

---

## 2. Establishing Visual Hierarchy on Landing Pages

Where and how social proof is positioned directly impacts user comprehension. Follow this recommended page visual hierarchy:

### Above the Fold (Hero Section)
- Position an aggregated mini-rating component directly below the primary CTA button or main headline.
- Example: ★★★★★ 4.9/5 from 1,000+ UI Designers.
- Keep this element compact (32-40px height) so it does not distract from the primary value proposition.

### Mid-Page Validation Section
- Dedicate a full-width section to detailed review UI cards or a testimonial grid.
- Use contrasting section background color (e.g., light gray #F8FAFC on a white site, or dark slate #0F172A on a dark site) to visually anchor the social proof block.

### Checkout / Conversion Point
- Repeat high-trust micro-badges (e.g., "100% Satisfaction Guarantee", "Verified Platform Component") adjacent to checkout forms or pricing tables to mitigate final conversion hesitation.

---

## 3. Avoid Common UX Pitfalls in Social Proof Layouts

- Avoid Overcrowding: Displaying 20 identical review cards in a row leads to visual fatigue. Limit visible grid items to 3-6 cards with an option to "Load More" or browse via paginated carousel.
- Ensure Typography Readability: Do not drop font sizes below 12px for body copy or dates inside review cards.
- Maintain Clear Separation: Ensure clear visual boundaries between user-generated feedback cards and editorial product features.
`
  },
  {
    slug: "review-ui-design",
    title: "Designing Effective Customer Review Cards in Modern UI Systems",
    category: "UI/UX Design",
    description: "Step-by-step technical breakdown of constructing modular, reusable review card components in Figma, React, and Tailwind CSS.",
    readTime: "10 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Engineering",
      role: "Design System Lead"
    },
    content: `
# Designing Effective Customer Review Cards in Modern UI Systems

Building a scalable design system requires creating modular, atomic UI components that can be reused across marketing pages, mobile apps, and client dashboards.

In this guide, we break down how to code and structure a production-grade Review Card component using React, TypeScript, and clean CSS flexbox/grid layout principles.

---

## 1. Modular React Component Architecture

Below is a clean TypeScript interfaces pattern for a universal Review Card UI component:

Component Features:
- authorName (string): Display name of the user
- authorRole (string, optional): Role or location string
- rating (number, 1-5): Star rating score
- title & content (string): Review title and prose text
- isSimulated (boolean): Disciplinary disclaimer toggle

---

## 2. Key Design Tokens Checklist

When integrating this component into your design system:
- Padding: Use 24px (p-6) for desktop cards and 16px (p-4) for mobile cards.
- Border Radius: 12px to 16px (rounded-2xl) creates modern, approachable card containers.
- Elevation: Subtle drop shadow (shadow-sm with 4% opacity) prevents cards from looking flat against light backgrounds.
`
  },
  {
    slug: "customer-feedback-ui",
    title: "How to Structure User Feedback Components in SaaS Products",
    category: "Product Management",
    description: "Best practices for designing in-app feedback widgets, NPS rating screens, and customer sentiment dashboards for B2B SaaS software.",
    readTime: "11 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Editorial",
      role: "SaaS Product Strategist"
    },
    content: `
# How to Structure User Feedback Components in SaaS Products

Collecting and displaying user feedback inside SaaS platforms requires thoughtful UX design. Whether you are building an in-app Net Promoter Score (NPS) popup, a feature request voting board, or a customer sentiment dashboard, clarity and non-intrusiveness are critical.

---

## 1. Types of In-App Feedback Components

1. Micro-Surveys (NPS / CSAT):
   - Slide-in bottom corner modal (e.g., 320px width).
   - Uses 1-10 numerical scale or 5-emoji rating scale for instant 1-click submission.

2. Feature Feedback Drawers:
   - Right-side slide-over panel triggering when users interact with beta features.
   - Includes structured category dropdowns (Bug, Feature Request, Usability) and prose text area.

3. Public Product Feedback Boards:
   - Community-facing board displaying upvoted feature suggestions, roadmap status tags (Planned, In Progress, Complete), and staff responses.

---

## 2. Guidelines for Wireframing Feedback Features

- Trigger Timing: Never trigger feedback modals immediately upon user login. Allow users to complete a primary task before prompting for sentiment.
- Micro-Copy Matters: Use clear, empathetic prompts such as "How can we make this workflow faster for you?" rather than generic "Submit Feedback".
- Visual Status Markers: Use color-coded status badges (Green for Resolved, Blue for In Review, Gray for Under Consideration).
`
  },
  {
    slug: "designing-review-components",
    title: "Component Anatomy: Rating Stars, Badges, and Text Containers",
    category: "UI/UX Design",
    description: "Deep technical breakdown of micro-components: star rating vectors, verified badge alignment, and body text line-height calculations.",
    readTime: "13 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Design Team",
      role: "Vector & System Designer"
    },
    content: `
# Component Anatomy: Rating Stars, Badges, and Text Containers

Precision in micro-component design separates amateur interface wireframes from polished, enterprise-ready UI design systems.

This guide provides explicit mathematical guidelines and SVG vector rules for designing rating stars, badge icons, and text containers.

---

## 1. Precision Vector Math for Star Rating Icons

When creating custom SVG star rating vectors:
- Use a 24x24px viewBox with a 5-point star path geometry.
- Apply a 1.5px stroke width with rounded join corners to soften harsh star tips.
- Spacing: Maintain exactly 4px gap between individual star icons in a rating bar.

---

## 2. Verified Badges & Micro-Copy Alignment

Verified buyer or platform verification badges should never visually overpower the reviewer's display name:
- Icon Size: 14x14px or 16x16px checkmark badge.
- Vertical Alignment: Align badge icon using inline-flex centered to the font cap-height.
- Coloring: Use soft slate (#64748B) or muted emerald (#059669) rather than bright neon colors.
`
  },
  {
    slug: "ui-prototyping",
    title: "Rapid Visual Prototyping Workflows for Marketing & Product Teams",
    category: "UI/UX Prototyping",
    description: "How growth marketers and product managers can leverage browser-based mockup tools to rapidly iterate on landing page concepts.",
    readTime: "9 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Editorial",
      role: "Growth Design Lead"
    },
    content: `
# Rapid Visual Prototyping Workflows for Marketing & Product Teams

In fast-moving digital teams, waiting days for custom design comps can stall landing page campaigns and product launches. Rapid visual prototyping enables cross-functional teams to mock up and test conversion concepts in hours.

---

## 1. The 3-Step Rapid Prototyping Workflow

1. Wireframe Section Structure:
   - Layout page sections (Hero, Value Props, Social Proof Review Cards, Pricing Table) using structural placeholder blocks.

2. Populate Realistic Visual Mockups:
   - Replace generic text with formatted review card components that reflect real-world typography and card dimensions.

3. Stakeholder & Usability Review:
   - Export high-resolution PNG or SVG assets into pitch decks or Figma frames for team review.

---

## 2. Benefits of Fictional Prototyping Components

- Enables UI testing before actual customer reviews are aggregated.
- Helps copywriters evaluate headline lengths and line breaks under real font constraints.
- Allows QA teams to test mobile breakpoint wrapping across different screen resolutions.
`
  },
  {
    slug: "ethical-social-proof",
    title: "Ethical Standards & FTC Compliance in Social Proof & UI Mockups",
    seoTitle: "Ethical Social Proof: Design Trust Without Faking It | ReviewCraft",
    seoDescription:
      "How to design testimonial and review sections honestly - FTC rules, clear labeling, and social proof patterns that build real trust.",
    category: "Ethics & Compliance",
    description: "How to design testimonial and review sections honestly - FTC rules, clear labeling, and social proof patterns that build real trust.",
    readTime: "15 min read",
    date: "2026-08-14",
    lastUpdated: "2026-11-29",
    author: {
      name: "ReviewCraft Legal & Ethics Committee",
      role: "Digital Compliance Specialist"
    },
    reviewer: "ReviewCraft Editorial & Design Standards Team",
    relatedTools: [
      { name: "Testimonial Mockup Generator", href: "/platform/testimonial", slug: "testimonial" },
      { name: "Trustpilot Review Mockup Generator", href: "/platform/trustpilot", slug: "trustpilot" },
      { name: "Google Review Mockup Generator", href: "/platform/google", slug: "google" },
    ],
    content: `
# Ethical Standards & FTC Compliance in Social Proof & UI Mockups

As digital design tools become more powerful, maintaining strict ethical standards in interface design is paramount. Misrepresenting simulated UI components as genuine customer endorsements on live commercial websites violates Federal Trade Commission (FTC) guidelines, consumer protection statutes, and platform policies.

---

## 1. Understanding FTC Endorsement Guidelines

The FTC strictly regulates commercial endorsements, reviews, and testimonials:
- No Fabricated Commercial Reviews: Businesses are prohibited from publishing fabricated customer feedback as real buyer experiences on commercial storefronts.
- Clear Disclosure of Material Connections: Any incentivized, sponsored, or simulated feedback must feature prominent disclosures.
- No Dark Patterns: Designing UI components that fake live purchasing activity or manipulate star ratings to mislead consumers constitutes deceptive trade practices.

---

## 2. Permissible vs Prohibited Uses of Mockup Tools

### Permissible Legitimate Uses:
- UI/UX Prototyping: Testing layout placement and typography in wireframes and Figma files.
- Client & Pitch Deck Demonstrations: Showing prospective clients how a landing page section will look once launched.
- Software QA &  Testing: Training design students and testing mobile responsive breakpoints.

### Prohibited Deceptive Uses:
- Publishing generated review cards on a live commercial site to fake customer satisfaction.
- Generating fake payment receipts or transaction records to deceive buyers or institutions.
- Impersonating real individuals or businesses without authorization.

---

## 3. ReviewCraft's Commitment to Responsible Design

ReviewCraft embeds permanent, non-removable simulation disclaimers on exported visual components ("SIMULATED MOCKUP - NOT A REAL REVIEW") to prevent visual assets from being mistaken for real customer feedback.
`
  },
  {
    slug: "using-mockups-in-presentations",
    title: "How to Present Product Feedback in Client Decks & Case Studies",
    category: "Design Strategy",
    description: "A guide for agency teams and freelancers on framing design prototypes, presenting wireframes, and managing client expectations.",
    readTime: "10 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Editorial",
      role: "Agency Relations Lead"
    },
    content: `
# How to Present Product Feedback in Client Decks & Case Studies

When presenting web design comps or agency case studies to clients, how you frame user feedback UI components can determine project approval.

---

## 1. Frame Wireframes as Strategic Layout Concepts

When walking clients through landing page mockups:
- Explain that review card components illustrate visual real estate and hierarchy, not final published text.
- Highlight how star rating placement supports conversion goals above the fold.
- Show both desktop and mobile mockups side-by-side to demonstrate responsive flexibility.

---

## 2. Include Simulation Disclaimers in Pitch Materials

To maintain total transparency:
- Label mockup cards with "Simulated Content Example for Design Presentation".
- Provide clear copy guidelines to the client's marketing team on how real customer testimonials will be collected prior to site launch.
`
  },
  {
    slug: "testing-review-interfaces",
    title: "Usability Testing & A/B Wireframing for Customer Reviews",
    category: "UI/UX Prototyping",
    description: "Methods for conducting user research, tree testing, and A/B wireframe evaluations on customer feedback UI components.",
    readTime: "11 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft UX Lab",
      role: "UX Research Specialist"
    },
    content: `
# Usability Testing & A/B Wireframing for Customer Reviews

Testing how target users interact with review components provides valuable data before writing production code.

---

## 1. Key Usability Metrics to Measure

When running user testing on review card prototypes:
- Time to First Interaction: How quickly users locate review filters or search bars.
- Scannability Index: Whether users notice key summary badges (e.g., Overall Score, Rating Distribution) during 5-second impression tests.
- Scroll Depth: Tracking how far users scroll down feedback feeds on mobile viewports.

---

## 2. Running A/B Wireframe Tests

Create two visual variants to test engagement:
- Variant A: Compact horizontal card carousel.
- Variant B: Expanded 2-column card grid with histogram summary header.

Evaluate which layout pattern yields higher comprehension and trust ratings in user research panels.
`
  },
  {
    slug: "review-interface-accessibility",
    title: "Accessible Review UI: WCAG Standards for Rating & Testimonial Components",
    category: "Accessibility",
    description: "A comprehensive guide to building WCAG 2.1 AA compliant rating stars, accessible screen-reader labels, and keyboard-navigable feedback widgets.",
    readTime: "13 min read",
    date: "2026-08-14",
    author: {
      name: "ReviewCraft Accessibility Team",
      role: "WCAG & Inclusive Design Specialist"
    },
    content: `
# Accessible Review UI: WCAG Standards for Rating & Testimonial Components

Ensuring customer review components are accessible to users with disabilities is an essential requirement for modern web applications.

This technical guide covers WCAG 2.1 AA compliance standards for star ratings, screen reader announcements, color contrast, and keyboard navigation.

---

## 1. Screen Reader Accessibility for Star Ratings

Visual star icons (e.g., ★★★★☆) are unreadable by screen readers unless properly annotated with ARIA attributes.

Passes WCAG 2.1 AA: Use role="img" and aria-label="Rated 4 out of 5 stars" on star containers while hiding decorative star symbols with aria-hidden="true".

---

## 2. Color Contrast Requirements (WCAG 2.1 AA)

- Star Fill Color: The star icon fill color must satisfy a minimum 3:1 contrast ratio against the card background for graphical objects (WCAG 1.4.11 Non-Text Contrast).
- Body Prose & Titles: Text must satisfy a minimum 4.5:1 contrast ratio against card backgrounds.
- Focus Rings: Interactive buttons (e.g., Helpful vote, Filter dropdowns) must display visible focus rings with at least 3:1 contrast against surrounding elements when navigated via keyboard Tab key.

---

## 3. Keyboard Navigation Checklist

- Ensure all interactive controls (e.g., Filter by Rating, Helpful Vote, Expand Review) are reachable via Tab key.
- Trigger actions on both Enter and Space key presses.
`
  },
  {
    slug: "review-ui-design-testing-guide",
    title: "Review UI Design & Testing Guide: Complete Pillar for Product Teams",
    seoTitle: "Review UI Design & Testing Guide - Mockups, Accessibility & QA | ReviewCraft",
    seoDescription:
      "The complete pillar guide to designing, building, stress-testing, and ethically labeling customer review UI components across web, mobile, and Figma systems.",
    category: "UI/UX Prototyping",
    description:
      "The hub guide connecting accessible star-rating architecture, React & Tailwind review cards, mobile QA checklists, and FTC/UK/ACCC compliance.",
    readTime: "15 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Design Systems Team",
      role: "UI Architecture & UX Research",
    },
    relatedTools: [
      { name: "Review Card Generator", href: "/review-card-generator", slug: "review-card-generator" },
      { name: "Review UI Testing Tool", href: "/review-ui-testing", slug: "review-ui-testing" },
      { name: "Review Design System", href: "/review-design-system", slug: "review-design-system" },
    ],
    content: `
# Review UI Design & Testing Guide: Complete Pillar for Product Teams

Customer review cards are one of the highest-impact patterns on modern SaaS pricing pages, local service websites, and ecommerce product pages. Yet teams frequently design them with two lines of ideal "Lorem ipsum" and ship broken wrapping, inaccessible star ratings, and missing disclosures.

This pillar guide maps the complete workflow from early wireframing to production QA and legal review integrity.

---

## 1. Visual Anatomy & Platform Patterns

Across Google, Amazon, Trustpilot, Yelp, G2, and the App Store, strong review cards separate four layers:

1. **Identity & Context:** Avatar, display name, relative timestamp, and verified context tag.
2. **Score Signal:** Crisp star glyphs backed by screen-reader ARIA labels and numeric text (e.g., \`4.8 / 5\`).
3. **Narrative Body:** Scannable headline (when supported) and expandable multi-line body copy.
4. **Action & Moderation:** Helpful votes, owner reply blocks, and accessible filter controls.

---

## 2. Accessibility & WCAG 2.1 AA Foundations

- Pair decorative star SVGs with explicit screen-reader text (\`aria-label="Rated 4.5 out of 5 stars"\`).
- Maintain at least **3:1 contrast** for star fills and **4.5:1 contrast** for metadata timestamps and muted attribution copy.
- Ensure helpful-vote toggles and "Read more" buttons support keyboard focus rings and \`Enter\`/\`Space\` activation.

---

## 3. Stress-Testing Edge Cases Before Shipping

Never approve a review card layout with only a 5-star, 12-word English example:

- **1-star vs 3-star vs 5-star states:** Check alert tones, negative badge contrast, and business reply spacing.
- **Long reviewer names & CJK / accented text:** Test truncation (\`truncate\` / \`min-w-0\`) without pushing stars off-screen on 390px mobile viewports.
- **Photo grid variance:** Verify 0, 1, and 3+ review images across both light and dark surface containers.

---

## 4. Disclosure, Ethics & International Compliance

Whether prototyping in the **United States (FTC Consumer Reviews Rule)**, **United Kingdom (DMCC Act / CMA April 2025)**, **Canada (Competition Bureau)**, or **Australia (ACCC)**, simulated review visuals belong strictly in wireframes, staging tests, pitch decks, and classrooms-never live commercial listings.

Use ReviewCraft's browser-based generators to prototype cards fast, stress-test real text wrapping, and keep every internal deck transparently labeled as a simulated UI example.
`
  },
  {
    slug: "accessible-star-rating-components-wcag",
    title: "Accessible Star Rating Components: WCAG Design Guide",
    seoTitle: "Accessible Star Rating Components - WCAG 2.1 AA Design Guide | ReviewCraft",
    seoDescription:
      "Learn how to build accessible static and interactive 5-star rating components in HTML & React with proper ARIA labels, contrast ratios, and keyboard focus.",
    category: "Accessibility",
    description:
      "Build screen-reader friendly, keyboard-navigable, WCAG AA compliant 5-star rating components without sacrificing clean visual design.",
    readTime: "10 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Accessibility Team",
      role: "WCAG & Inclusive Design Lead",
    },
    relatedTools: [
      { name: "Star Rating Component Generator", href: "/star-rating-component-generator", slug: "star-rating-component-generator" },
      { name: "Review Card Generator", href: "/review-card-generator", slug: "review-card-generator" },
      { name: "Google Review Mockup", href: "/google-review-mockup", slug: "google-review-mockup" },
    ],
    content: `
# Accessible Star Rating Components: WCAG Design Guide

Star ratings look effortless visually, yet they are among the most commonly broken UI widgets for screen-reader and keyboard users.

---

## 1. Static Display Ratings (Read-Only Cards)

Avoid wrapping five separate SVG icons in bare divs-screen readers either announce nothing or read "graphic graphic graphic graphic graphic".

Recommended structure:
- Put \`role="img"\` and \`aria-label="Rated 4 out of 5 stars"\` on the star-row wrapper.
- Set \`aria-hidden="true"\` on every visual star SVG.
- Pair with visible numeric text like \`4.0 / 5\` so users with cognitive or low-vision needs do not rely on counting glyphs.

---

## 2. Interactive Rating Selectors

For review submission forms, use native semantic radio inputs (\`<fieldset>\` + \`<legend>\` + 5 \`<input type="radio">\`) styled visually as stars:
- Users can arrow seamlessly between 1 and 5 stars.
- \`aria-checked\` and form submission work natively without custom JavaScript hacks.

---

## 3. Non-Text Color Contrast (WCAG 1.4.11)

Bright yellow stars on white cards frequently fail WCAG 3:1 non-text contrast! Aim for rich amber/gold (\`#D97706\` or \`#F59E0B\` with a crisp 1px darker stroke) on white backgrounds, or high-luminance gold (\`#FACC15\`) on dark surfaces.
`
  },
  {
    slug: "build-review-card-component-react",
    title: "How to Build a Review Card Component in React & Tailwind",
    seoTitle: "Build a Review Card Component in React & Tailwind CSS | ReviewCraft",
    seoDescription:
      "Step-by-step TypeScript, React, and Tailwind CSS architecture for responsive, accessible customer review cards with avatars, ratings, and truncation.",
    category: "UI/UX Design",
    description:
      "Practical React + TypeScript + Tailwind pattern for reusable review cards supporting light/dark modes, badges, and responsive photo grids.",
    readTime: "11 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Engineering",
      role: "Frontend Architecture",
    },
    relatedTools: [
      { name: "Review Design System", href: "/review-design-system", slug: "review-design-system" },
      { name: "Review Card Generator", href: "/review-card-generator", slug: "review-card-generator" },
      { name: "Testimonial Card Generator", href: "/testimonial-card-generator", slug: "testimonial-card-generator" },
    ],
    content: `
# How to Build a Review Card Component in React & Tailwind

A maintainable review card component relies on clean separation between domain data (\`ReviewItem\`), responsive Tailwind layout primitives, and zero hard-coded platform assumptions.

---

## 1. Define a Clean TypeScript Interface

Include fields for \`authorName\`, \`avatarUrl\`, \`rating\`, \`publishedAt\`, \`headline\`, \`body\`, \`verifiedLabel\`, \`helpfulCount\`, and optional \`photos\`. Keeping fields optional avoids breaking when rendering title-free Google cards alongside headline-first Amazon cards.

---

## 2. Prevent Mobile Horizontal Overflow

On 390px screens, long unbroken usernames or badges inside flex rows commonly blow past viewport edges:
- Always apply \`min-w-0\` to the flex child wrapping name and metadata.
- Use \`flex-wrap\` between identity and rating badges on narrow screens.
- Apply \`break-words\` on user-submitted review body paragraphs.

---

## 3. Test Real String Lengths in a Prototype Before Coding

Use ReviewCraft's Large Text QA and desktop/mobile toggles to preview 15-character vs 400-character copy before locking CSS line-clamp rules in production.
`
  },
  {
    slug: "review-ui-testing-checklist",
    title: "Review UI Testing Checklist for Product Teams",
    seoTitle: "Review UI Testing Checklist for Product & QA Teams | ReviewCraft",
    seoDescription:
      "A comprehensive QA checklist covering 1-star states, responsive wrapping at 390px, empty avatars, image failures, and accessibility checks for review widgets.",
    category: "Product Management",
    description:
      "Pre-launch QA checklist to catch broken avatars, truncation bugs, contrast failures, and layout shifts across review and testimonial modules.",
    readTime: "9 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft QA Guild",
      role: "Product Quality & Release Testing",
    },
    relatedTools: [
      { name: "Review UI Testing", href: "/review-ui-testing", slug: "review-ui-testing" },
      { name: "Generic 1-Star Template", href: "/platform/generic-1-star", slug: "generic-1-star" },
      { name: "Generic 5-Star Template", href: "/platform/generic-5-star", slug: "generic-5-star" },
    ],
    content: `
# Review UI Testing Checklist for Product Teams

Before releasing any customer review carousel, grid, or PDP feedback tab, verify these critical edge cases:

---

## 1. Rating & Copy Extremes
- **1-Star & Low Ratings:** Confirm critical copy wraps gracefully and merchant reply containers maintain visual separation.
- **Short vs 500-Character Reviews:** Test both two-word praise and multi-paragraph feedback inside fixed-height cards to verify alignment.

---

## 2. Media & Avatar Fallbacks
- **Broken or Missing Avatars:** Confirm crisp initials fallback renders instantly without layout shift (\`CLS\`).
- **Multiple Uploaded Photos:** Verify thumbnail rows stack or wrap cleanly at 390px width.

---

## 3. Accessibility, Contrast & Simulation Hygiene
- Verify keyboard focus rings, ARIA labels, and contrast on dates/subtitles.
- Confirm any placeholder or simulated staging seed data is clearly flagged and isolated from production databases.
`
  },
  {
    slug: "customer-review-card-ux-patterns",
    title: "Customer Review Card Design: 20 UX Patterns",
    seoTitle: "Customer Review Card Design: 20 UX Patterns & Examples | ReviewCraft",
    seoDescription:
      "Explore 20 proven UX patterns across Google, Amazon, Trustpilot, G2, Airbnb, and App Store review cards to improve scannability and hierarchy.",
    category: "Design Strategy",
    description:
      "Compare 20 layout patterns across B2B SaaS, ecommerce, travel, and local service review cards to choose the right hierarchy for your product.",
    readTime: "14 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Design Systems Team",
      role: "UI Pattern Research",
    },
    relatedTools: [
      { name: "Review Design System", href: "/review-design-system", slug: "review-design-system" },
      { name: "G2 Review Mockup", href: "/platform/g2", slug: "g2" },
      { name: "Trustpilot Review Mockup", href: "/platform/trustpilot", slug: "trustpilot" },
    ],
    content: `
# Customer Review Card Design: 20 UX Patterns

Different buyer decisions demand different visual proof structures.

---

## 1. High-Scannability Patterns (B2C & Local)
1. **Title-Free Local Cards (Google style):** Rapid reading inside maps and sidebars.
2. **Headline-Anchored Lists (Amazon style):** Lets shoppers skim five reviews in three seconds.
3. **Sub-Score Matrix (Airbnb & Trip.com):** Splits Cleanliness, Accuracy, Location, and Value.
4. **Recommendation Ratio Badges:** Instant clarity above long paragraphs.

---

## 2. Structured B2B SaaS & Enterprise Patterns
5. **Pros vs Cons Split Columns (G2 / Capterra style):** Surfaces trade-offs honestly.
6. **Company Size & Role Attribution:** Helps buyers match feedback to their own team scale.
7. **Project Budget & Rate Pills (Clutch style):** Critical for agency procurement.

Explore these structures interactively across 50+ mockup presets in our generator workspace.
`
  },
  {
    slug: "simulated-reviews-ui-prototypes",
    title: "How to Use Simulated Reviews Safely in UI Prototypes",
    seoTitle: "How to Use Simulated Reviews Safely in UI Prototypes | ReviewCraft",
    seoDescription:
      "Best practices for labeling fictional feedback mockups in Figma frames, staging builds, client decks, and classroom demos.",
    category: "Ethics & Compliance",
    description:
      "Practical workflow safeguards ensuring fictional review mockups stay strictly inside prototyping, QA, and  environments.",
    readTime: "8 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Trust & Safety",
      role: "Compliance & Prototyping Guidance",
    },
    relatedTools: [
      { name: "Testimonial Card Generator", href: "/testimonial-card-generator", slug: "testimonial-card-generator" },
      { name: "Review UI Testing", href: "/review-ui-testing", slug: "review-ui-testing" },
      { name: "Editorial Policy", href: "/editorial-policy", slug: "editorial-policy" },
    ],
    content: `
# How to Use Simulated Reviews Safely in UI Prototypes

Designers need realistic-shaped cards long before customer interviews or post-launch orders produce live feedback. Following simple team safeguards keeps prototypes compliant everywhere.

---

## 1. Keep Fictional Seeds Isolated From Production
- Store placeholder copy in dedicated \`*.mock.ts\` or Figma prototype layers, never in production CMS collections.
- Name files clearly (e.g., \`mockup-sample-testimonial.png\`) so marketing teams do not accidentally publish wireframe assets.

---

## 2. Label Pitch Decks & Client Approvals Transparently
- Add a clear footnote on design slides: *"Simulated review layout for UI hierarchy demonstration - replace with verified customer feedback prior to launch."*
- Avoid impersonating real private individuals or naming actual competitors in comparative sample quotes.
`
  },
  {
    slug: "review-mockups-vs-real-reviews-ethics",
    title: "Review Mockups vs Real Reviews: Ethical Design Guidelines",
    seoTitle: "Review Mockups vs Real Reviews - Ethical Design Guidelines | ReviewCraft",
    seoDescription:
      "Understand the bright line between UX review prototyping and prohibited fake consumer reviews under US FTC, UK CMA, Canadian, and Australian ACCC standards.",
    category: "Ethics & Compliance",
    description:
      "A practical comparison for founders, agencies, and UX teams clarifying what is legal prototyping versus deceptive endorsement publishing.",
    readTime: "9 min read",
    date: "2026-12-15",
    lastUpdated: "2026-12-15",
    author: {
      name: "ReviewCraft Trust & Safety",
      role: "Global Review Integrity Team",
    },
    relatedTools: [
      { name: "Google AU Mockup", href: "/platform/google-au", slug: "google-au" },
      { name: "Acceptable Use Policy", href: "/acceptable-use", slug: "acceptable-use" },
      { name: "US FTC Blog Guide", href: "/blog/are-fake-reviews-illegal-us-ftc-rule", slug: "ftc" },
    ],
    content: `
# Review Mockups vs Real Reviews: Ethical Design Guidelines

Modern consumer protection agencies enforce strict penalties against fabricated consumer feedback, making clarity essential for agencies and SaaS builders.

---

## 1. Permitted UX Prototyping vs Prohibited Publishing

| Practice | Permitted? | Why |
|---|---|---|
| Testing spacing & typography in Figma/React | **Yes** | Internal UX validation before live data exists |
| Presenting wireframe slides to a client | **Yes** | Illustrates UI layout; clearly labeled as sample |
| Publishing fictional 5-star cards on a live checkout page | **No** | Violates US FTC Rule, UK DMCC Act, and ACCC law |
| Submitting AI or mock reviews to Google/Trustpilot | **No** | Prohibited commercial deception |

---

## 2. Regional Regulatory Benchmarks
- **United States (FTC):** Prohibits buying, selling, or disseminating fake consumer reviews or testimonials in commerce.
- **United Kingdom (CMA / DMCC Act 2025):** Treats submitting or commissioning fake reviews as a banned unfair commercial practice.
- **Australia (ACCC):** Prohibits fake or misleading reviews, including fabricated AI testimonials.

For regional UX hubs, explore our [US Guide](/us), [UK Guide](/gb), [Canada Guide](/ca), and [Australia Guide](/au).
`
  },
  {
    slug: "how-to-test-a-review-card-on-mobile",
    title: "How to Test a Review Card on Mobile (320px, 390px & 768px QA)",
    seoTitle: "How to Test a Review Card on Mobile Breakpoints | ReviewCraft",
    seoDescription:
      "Compare the same fictional review text across 320px, 390px, and 768px viewports to catch header clipping, rating overflow, and mobile wrapping regressions.",
    category: "UI/UX Prototyping",
    description:
      "Step-by-step responsive QA guide testing identical sample review copy at 320px, 390px, and 768px breakpoints before launch.",
    readTime: "7 min read",
    date: "2026-12-27",
    lastUpdated: "2026-12-27",
    author: {
      name: "ReviewCraft QA Engineering",
      role: "Frontend Accessibility & Responsive Systems",
    },
    relatedTools: [
      { name: "Review Card Editor", href: "/review-card-generator", slug: "review-card-generator" },
      { name: "Design System Test Matrix", href: "/review-design-system", slug: "review-design-system" },
      { name: "Review UI Testing Sandbox", href: "/review-ui-testing", slug: "review-ui-testing" },
    ],
    content: `
# How to Test a Review Card on Mobile (320px, 390px & 768px QA)

Most testimonial and review card bugs only surface on real mobile viewports. Long customer names push metadata off-screen, date stamps wrap awkwardly onto three narrow lines, and 5-star bars clip when containers omit \`min-w-0\`.

Test your layout with the exact same sample string across three widths in the [Review Card Generator](/review-card-generator) or inspect live side-by-side containers in our [Review Design System Matrix](/review-design-system).

---

## 1. Test String Fixture Across Breakpoints

Use one fixed fictional sample across all breakpoints rather than inventing short copy on mobile:

- **Sample Author:** \`Alexandria Montgomery-Hayes\`
- **Sample Quote:** \`Compact travel ergonomics hold up nicely across tight tray tables, though the hinge tension feels noticeably stiffer after extended typing sessions.\`

### What Breaks at Each Width
1. **320px (Small Phone Edge):** Header row combining avatar + hyphenated surname + verified badge + timestamp routinely overflows horizontally unless flex children define \`min-w-0\` and \`flex-wrap\`.
2. **390px (Primary Mobile Traffic):** Body line measure settles around 38–44 characters; check that \`line-height\` stays at least \`1.55\` and action counters retain \`44px\` tap spacing.
3. **768px (Tablet Split Grid):** Two-column testimonial cards expose mismatched height alignment when one sample includes a title and another is quote-only.

---

## 2. Mobile Review Card QA Checklist

- Add \`min-w-0\` on flex text columns inside header rows so long names wrap cleanly instead of widening the parent card.
- Ensure star SVG rows have \`shrink-0\` so narrow text never squashes individual stars.
- Verify missing avatar URLs fall back cleanly to high-contrast initial circles.
- Test German (\`Bewertungsdetails\`), French (\`Vérifié\`), Spanish, and Italian labels before shipping multilingual templates.

Open this exact workflow inside [Review Card Generator](/review-card-generator) to export side-by-side screenshots for your QA checklist.
`
  },
  {
    slug: "how-to-design-a-saas-testimonial-section",
    title: "How to Design a Testimonial Section for a SaaS Landing Page",
    seoTitle: "Design a SaaS Testimonial Section That Prototypes Cleanly | ReviewCraft",
    seoDescription:
      "Compare short scannable quotes against extended customer stories, refine role attribution contrast, and prototype SaaS testimonial cards in ReviewCraft.",
    category: "Design Systems",
    description:
      "Compare concise 2-line quotes vs detailed testimonials, balance role attribution contrast, and test grid harmony cleanly.",
    readTime: "8 min read",
    date: "2026-12-27",
    lastUpdated: "2026-12-27",
    author: {
      name: "ReviewCraft Design Team",
      role: "UI/UX & Product Design Specialist",
    },
    relatedTools: [
      { name: "Testimonial Card Generator", href: "/testimonial-card-generator", slug: "testimonial-card-generator" },
      { name: "Review Design System", href: "/review-design-system", slug: "review-design-system" },
      { name: "Ethical Social Proof Guide", href: "/guides/ethical-social-proof", slug: "ethical-social-proof" },
    ],
    content: `
# How to Design a Testimonial Section for a SaaS Landing Page

SaaS pricing and feature pages rely heavily on customer quote blocks, yet wireframes regularly break when real interview quotes arrive longer or differently shaped than initial mockups.

Prototype quote balance and attribution contrast directly in our brand-neutral [Testimonial Card Generator](/testimonial-card-generator).

---

## 1. Comparing Short Quotes vs Extended Stories

| Variant | Target Length | Best Placement | Layout Watchout |
|---|---|---|---|
| **Short Hero Quote** | 18–28 words | Below primary CTA or pricing tiers | Keep attribution subtle so CTA remains primary |
| **Detailed Case Card** | 45–75 words | Multi-column social proof band | Cap card copy at 4 lines or align card heights via CSS Grid |

---

## 2. Attribution Hierarchy & Contrast Rules

- **Author Name:** \`14px–15px\`, semibold \`#18181B\` on light cards (at least \`7:1\` contrast).
- **Role & Organization:** \`12.5px–13px\` \`#52525B\` (ensure \`>= 4.5:1\` contrast; avoid pale \`#A1A1AA\` text on white).
- **Brand Neutrality:** Omit external platform badges on first-party SaaS quotes unless linking directly to verified third-party customer stories.
- **Compliance Reminder:** Always swap fictional wireframe quotes for verified, consented customer interviews prior to production launch.

Launch the [Testimonial Card Generator](/testimonial-card-generator) to preview a two-line SaaS quote with role attribution now.
`
  },
  {
    slug: "sample-review-text-for-ui-testing",
    title: "Sample Review Text for UI Testing: Short, Long & Multilingual Strings",
    seoTitle: "Sample Review Text for UI Testing & QA Fixtures | ReviewCraft",
    seoDescription:
      "Copy ready-labeled short, long, multilingual, and edge-case sample review text strings for frontend tests, Storybook fixtures, and responsive UI QA.",
    category: "Software & B2B",
    description:
      "Original short, long, multilingual, and boundary-case sample review strings for automated tests and visual QA—strictly labeled for testing.",
    readTime: "6 min read",
    date: "2026-12-27",
    lastUpdated: "2026-12-27",
    author: {
      name: "ReviewCraft QA Engineering",
      role: "Frontend Accessibility & Responsive Systems",
    },
    relatedTools: [
      { name: "AI Sample Text Generator", href: "/ai-generator", slug: "ai-generator" },
      { name: "Review Card Editor", href: "/review-card-generator", slug: "review-card-generator" },
      { name: "Review UI Testing Sandbox", href: "/review-ui-testing", slug: "review-ui-testing" },
    ],
    content: `
# Sample Review Text for UI Testing: Short, Long & Multilingual Strings

Hardcoding identical five-word placeholder reviews hides truncation bugs, RTL/diacritic vertical clipping, and button wrapping regressions. Below are original test fixtures clearly marked as **fictional QA samples**—use them to test component bounds or generate fresh variations inside our [Sample Review Text Generator](/ai-generator).

---

## 1. Boundary Test Strings (Sample Fixtures)

- **Ultra-Short Sample (Mobile Minimum Height):**
  \`Sample: Clear setup and sturdy frame.\`
- **Multi-Line Product Sample (Truncation & 4-Line Check):**
  \`Sample: Unboxed the desk stand in ten minutes and adjusted the tilt tension twice before settling on a comfortable reading angle. Rubber feet hold firmly on painted wood without leaving marks.\`
- **Long Unbroken Token Edge Case:**
  \`Sample: Tracking ref https://example.com/orders/2026-qa-layout-verification-long-slug-test and SKU-99887766554433221100.\`
- **Multilingual Samples (German / French / Spanish / Italian):**
  - **DE:** \`Beispiel: Klare Typografie, schnelle Bedienung und saubere Zeilenumbrüche auf schmalen Bildschirmen.\`
  - **FR:** \`Exemple : Présentation lisible avec des contrastes élevés et des marges régulières sur mobile.\`
  - **ES:** \`Ejemplo: Diseño limpio con espaciado equilibrado y buena legibilidad en pantallas pequeñas.\`
  - **IT:** \`Esempio: Impaginazione ordinata, testi chiari e spaziatura coerente su smartphone.\`

---

## 2. Try Strings in Interactive Editors

Paste any sample string above directly into the [Review Card Generator](/review-card-generator) to inspect 320px/390px rendering, or open the [Sample Review Text Generator](/ai-generator) to synthesize topic-specific placeholder datasets for Storybook and Playwright tests.
`
  }
];

const SEEN_GUIDE_SLUGS = new Set<string>();
export const GUIDES: GuidePost[] = [...CORE_GUIDES, ...SUPPORTING_SEO_GUIDES].filter((g) => {
  if (SEEN_GUIDE_SLUGS.has(g.slug)) return false;
  SEEN_GUIDE_SLUGS.add(g.slug);
  return true;
});
