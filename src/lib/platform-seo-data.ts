import { Platform } from "@/types/review";
import { RICH_PLATFORM_SEO_OVERRIDES } from "@/content/platforms/reviews-override";

export interface PlatformAnatomyPart {
  element: string;
  realRole: string;
  control: string;
}

export interface PlatformExampleItem {
  title: string;
  reviewer: string;
  rating: number;
  quote: string;
  alt: string;
  filename: string;
  context: string;
}

export interface PlatformHowToStep {
  name: string;
  text: string;
}

export interface PlatformSeoContent {
  slug: string;
  displayName: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  definition: string;
  anatomyIntro: string;
  anatomyParts: PlatformAnatomyPart[];
  detailedUseCases: { title: string; description: string }[];
  howToSteps: PlatformHowToStep[];
  examples: PlatformExampleItem[];
  faqs: { q: string; a: string }[];
  siblings: [Platform, Platform];
  guide: { slug: string; title: string };
}

interface PlatformSeed {
  slug?: string;
  displayName: string;
  seoTitle?: string;
  seoDescription?: string;
  h1?: string;
  definition: string;
  anatomyIntro: string;
  anatomyParts?: PlatformAnatomyPart[];
  detailedUseCases?: { title: string; description: string }[];
  examples?: PlatformExampleItem[];
  faqs?: { q: string; a: string }[];
  siblings: [Platform, Platform];
  guide: { slug: string; title: string };
  cardNoun?: string;
  audienceLabel?: string;
}

function defaultAnatomyParts(displayName: string): PlatformAnatomyPart[] {
  return [
    {
      element: "Reviewer Name, Handle & Circular Avatar",
      realRole: `Identifies the contributor at the top of a ${displayName}-style review card and sets visual balance alongside the header metadata.`,
      control: "Use the Reviewer Name, Username, Gender, and Avatar Upload controls to test short, long, and international names.",
    },
    {
      element: "Star Rating Scale & Timestamp",
      realRole: `Signals sentiment immediately using ${displayName}'s rating indicator paired with a realistic date or relative timestamp.`,
      control: "Adjust the 1–5 Star Rating selector and Date Picker to preview positive, mixed, or critical feedback states.",
    },
    {
      element: "Headline & Review Body Text",
      realRole: "Carries the core feedback narrative where text wrapping, truncation, and line-height behavior are evaluated in UI wireframes.",
      control: "Edit the 100-character Title and 500-character Review Content fields, or toggle Long Text / Large Text QA mode.",
    },
    {
      element: "Engagement Counters, Badges & Theme",
      realRole: "Displays helpful votes, replies, verified-style labels, or light/dark surface contrast typical of live product feeds.",
      control: "Configure Likes, Replies, Shares, Verified Badge toggle, Image Uploads, and Desktop/Mobile screen mode.",
    },
  ];
}

function defaultUseCases(displayName: string, audienceLabel: string): { title: string; description: string }[] {
  return [
    {
      title: `${displayName}-Style Landing Page Wireframes`,
      description: `Preview how ${displayName}-inspired feedback cards integrate into hero sections, pricing pages, and product comparison blocks for ${audienceLabel} before real customer reviews are collected.`,
    },
    {
      title: "Client Pitch Decks & Stakeholder Demos",
      description: `Replace generic placeholder text with structured ${displayName} review screenshots in Figma prototypes, agency proposals, and product walkthrough slides.`,
    },
    {
      title: "UI Wrapping, Truncation & Accessibility QA",
      description: `Test how 1-star complaints, 5-star praise, long usernames, and multi-line review bodies behave across desktop and mobile breakpoints without breaking grid alignment.`,
    },
    {
      title: " Case Studies & Design Systems",
      description: `Compare visual hierarchy, star placement, and badge contrast in classroom UX critiques and internal design-system documentation.`,
    },
  ];
}

function defaultExamples(displayName: string, slug: string): PlatformExampleItem[] {
  return [
    {
      title: `${displayName} 5-Star Feature Praise Mockup`,
      reviewer: "Jordan M.",
      rating: 5,
      quote: `Clean ${displayName}-style layout showing how a concise five-star review aligns with avatar, rating icons, and timestamp metadata.`,
      alt: `${displayName} 5-star review screenshot mockup example for landing page UI design`,
      filename: `${slug}-review-mockup-5-star-example.png`,
      context: "Landing Page Hero / Social Proof Section",
    },
    {
      title: `${displayName} Mixed 4-Star Balanced Feedback`,
      reviewer: "Elena R.",
      rating: 4,
      quote: `Balanced four-star feedback card demonstrating realistic multi-line text wrapping and constructive detail for UX testing.`,
      alt: `${displayName} 4-star balanced review mockup screenshot example for usability testing`,
      filename: `${slug}-review-mockup-4-star-example.png`,
      context: "Product Comparison & Usability QA",
    },
    {
      title: `${displayName} 1-Star Critical State QA Card`,
      reviewer: "Marcus T.",
      rating: 1,
      quote: `Critical one-star state mockup used to verify error-state hierarchy, response boxes, and visual contrast in support workflows.`,
      alt: `${displayName} 1-star critical review card screenshot example for QA and support training`,
      filename: `${slug}-review-mockup-1-star-example.png`,
      context: "Customer Support Training & Edge-Case QA",
    },
  ];
}

function defaultHowToSteps(displayName: string): PlatformHowToStep[] {
  return [
    {
      name: `Open the ${displayName} Review Mockup Template`,
      text: `The generator loads pre-configured with ${displayName}-style card proportions, typography, and rating graphics directly in your browser with no sign-up required.`,
    },
    {
      name: "Configure Reviewer Identity, Rating & Date",
      text: `Enter a fictional reviewer name, avatar image, 1–5 star rating, and realistic date, or click Load Example to populate a ready-made ${displayName} preset.`,
    },
    {
      name: `Customize ${displayName} Feedback & Layout Mode`,
      text: "Write your mockup headline and review body, adjust likes or verified-style indicators, upload optional review photos, and switch between desktop and mobile preview modes.",
    },
    {
      name: "Export Your Mockup Screenshot",
      text: `Download the finished ${displayName}-style mockup as PNG, JPEG, or WEBP-complete with a simulation notice on preview-for Figma, pitch decks, or QA testing.`,
    },
  ];
}

function defaultFaqs(displayName: string): { q: string; a: string }[] {
  return [
    {
      q: `Is ReviewCraft affiliated with ${displayName}?`,
      a: `No. ReviewCraft is an independent visual prototyping tool and is not affiliated with, sponsored by, or endorsed by ${displayName}. Platform names are used descriptively to identify UI layout styles.`,
    },
    {
      q: `Can I post generated reviews on a live ${displayName} listing?`,
      a: `No. Posting simulated reviews as genuine customer feedback violates ${displayName} platform policies and the US FTC rule on consumer reviews. Use exported screenshots strictly for design mockups, presentations, testing, and education.`,
    },
    {
      q: `Is the ${displayName} review mockup generator free without sign-up?`,
      a: `Yes. The ${displayName} review mockup tool is 100% free, requires no account or login, and exports PNG, JPEG, and WEBP screenshots immediately.`,
    },
    {
      q: "Does any text or image I enter get stored on your servers?",
      a: "No. Everything runs locally in your web browser-reviewer names, feedback text, and uploaded images stay on your device.",
    },
  ];
}

const SEEDS: Record<Platform, PlatformSeed> = {
  google: {
    displayName: "Google",
    seoTitle: "Google Review Mockup Generator - Free Screenshot Tool | ReviewCraft",
    seoDescription:
      "Create Google-style review screenshots for landing page mockups and local business demos. Customize stars, name, avatar and text. Free, no sign-up.",
    h1: "Google Review Generator for Mockups & Screenshots",
    definition:
      "A Google review generator for mockups creates a fictional, Google-style review card - reviewer name, avatar, star rating, date and review text in the familiar Google layout - so designers can prototype how reviews will look on a website, in a pitch deck or in a local business demo before real reviews are collected.",
    anatomyIntro:
      "Google review cards follow a recognizable hierarchy: circular avatar and reviewer name at the top, five-star rating with a relative date (\"2 weeks ago\"), review text that truncates with \"More\" on longer entries, and owner-response space below. In the generator you control each element: name and username, avatar image, star rating from 1 to 5, date, title-free body text up to 500 characters, and like counts. Switch screen mode to test the card on light and dark backgrounds.",
    anatomyParts: [
      {
        element: "Circular Avatar, Reviewer Name & Local Guide Metadata",
        realRole: "Anchors reviewer identity at the top of a Google Business Profile or Google Maps card.",
        control: "Edit Name, Username, Gender, and Avatar Upload (or load a preset example) to test realistic profiles.",
      },
      {
        element: "Five-Star Gold Rating Row & Relative Date",
        realRole: "Displays score from 1 to 5 alongside relative timestamps like \"2 weeks ago\" or custom dates.",
        control: "Set Star Rating (1–5) and Date Picker to model newly posted vs older reviews.",
      },
      {
        element: "Title-Free Review Body & \"More\" Wrapping Behavior",
        realRole: "Google reviews omit separate headlines; long comments wrap cleanly or truncate with a \"More\" cue.",
        control: "Type up to 500 characters in Review Content or toggle Long Text QA to inspect overflow.",
      },
      {
        element: "Owner Response, Helpful Likes & View Mode",
        realRole: "Shows business reply framing and helpful-count signals on both desktop embeds and mobile Maps cards.",
        control: "Adjust Likes, upload optional Photos, and toggle Desktop / Mobile screen mode.",
      },
    ],
    detailedUseCases: [
      {
        title: "Local Service Website Wireframes (Dentists, Plumbers, Salons)",
        description: "Wireframe a \"What customers say\" section on local service landing pages to verify star alignment, card spacing, and mobile readability before real client reviews are imported.",
      },
      {
        title: "Agency Google Business Profile Redesign Proposals",
        description: "Present before-and-after local SEO mockups and owner-response workflows in client pitch decks without pulling real third-party customer data.",
      },
      {
        title: "SaaS Review-Widget Embed Demos",
        description: "Demo embedded review carousels, rating badges, and dark/light surface contrast inside web app prototypes and Figma frames.",
      },
      {
        title: "Local SEO & UX Classroom Instruction",
        description: "Teach students how Google review card anatomy, star ratios, and response copy affect scannability and user trust in local search results.",
      },
    ],
    examples: [
      {
        title: "Local Dental Clinic 5-Star Google Review Mockup",
        reviewer: "Rachel Bennett",
        rating: 5,
        quote: "Clean Google Business Profile card showing five gold stars, relative date, and concise local service feedback for a dental landing page.",
        alt: "Google review mockup screenshot example for local dental clinic website",
        filename: "google-review-mockup-example.png",
        context: "Local Business Website / Hero Testimonial",
      },
      {
        title: "Home Services Agency Proposal 4-Star Mockup",
        reviewer: "Daniel Brooks",
        rating: 4,
        quote: "Realistic four-star plumbing service review demonstrating multi-line text wrapping and helpful-vote counter placement.",
        alt: "Google Maps style 4-star review card mockup for home services redesign",
        filename: "google-review-mockup-local-service-example.png",
        context: "Agency Pitch Deck / GBP Redesign",
      },
      {
        title: "Restaurant Photo Review & Mobile View Mockup",
        reviewer: "Sophia Chen",
        rating: 5,
        quote: "Mobile-width Google review mockup illustrating how uploaded dish photography affects card height in responsive grids.",
        alt: "Mobile Google review screenshot mockup with photo attachment example",
        filename: "google-review-mobile-photo-mockup.png",
        context: "Mobile UX & Restaurant Template QA",
      },
    ],
    faqs: [
      {
        q: "Is this affiliated with Google?",
        a: "No. ReviewCraft is an independent UI mockup tool and is not affiliated with, sponsored by, or endorsed by Google LLC.",
      },
      {
        q: "Can I post generated reviews to my Google listing?",
        a: "No - that violates Google policy and US FTC rules against fake or misleading reviews. Use generated cards strictly as design mockups, prototypes, demos, and  examples.",
      },
      {
        q: "Is it free?",
        a: "Yes, 100% free with no sign-up required, exporting PNG, JPEG, or WEBP screenshots directly in your browser.",
      },
      {
        q: "Does my text leave my browser?",
        a: "No. All mockup rendering happens locally in your browser; nothing you type or upload is stored on our servers.",
      },
    ],
    siblings: ["google-au", "yelp"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  amazon: {
    displayName: "Amazon",
    seoTitle: "Amazon Review Mockup Generator - Free Screenshot Tool | ReviewCraft",
    seoDescription:
      "Build Amazon-style product review screenshots for ecommerce mockups and listing redesigns. Stars, headline, headline and body - free in your browser.",
    h1: "Amazon Review Generator for Product Page Mockups",
    definition:
      "An Amazon review mockup generator builds a fictional product review in the Amazon layout - star rating, bold headline, review body, reviewer name and date - so ecommerce designers and sellers can prototype listing pages, A+ content and review sections before launch.",
    anatomyIntro:
      "Amazon reviews lead with the headline, not the body - the generator's 100-character title field maps directly to that bold headline beside the five-star bar. Set the rating, write the headline, add body text that mentions a specific use (\"fits under my kitchen cabinet\") to test realistic wrapping, and use the image upload to preview how photo reviews change the layout height.",
    anatomyParts: [
      {
        element: "Reviewer Avatar & Display Name",
        realRole: "Displays the shopper profile header at the top of the Amazon product review block.",
        control: "Customize Reviewer Name, Gender, and Avatar Upload to model diverse shopper profiles.",
      },
      {
        element: "Inline Star Bar + Bold 100-Character Headline",
        realRole: "Amazon pairs the orange 5-star bar directly with a bold summary headline-the single most scanned element on product detail pages.",
        control: "Use the Star Rating selector and the 100-character Title field to test scannable headlines.",
      },
      {
        element: "Verified-Style Purchase & Variant Metadata",
        realRole: "Shows purchase format/size context (\"Color: Matte Black\") and verified-style label placement.",
        control: "Toggle the Verified Badge option and edit Product Variation metadata fields.",
      },
      {
        element: "Review Body, Photo Strip & Helpful Votes",
        realRole: "Customer photo thumbnails and \"X people found this helpful\" counters dramatically change vertical card height.",
        control: "Enter up to 500 characters in Review Content, upload sample product photos, and adjust Likes.",
      },
    ],
    detailedUseCases: [
      {
        title: "Pre-Launch Listing Mockups for Investor & Team Reviews",
        description: "Preview how product detail pages, A+ content modules, and customer review blocks will look before inventory launches or real customer reviews arrive.",
      },
      {
        title: "Shopify & WooCommerce Product-Page Redesigns",
        description: "Borrow Amazon's proven review hierarchy-bold headline, rating summary, variant label, and helpful votes-when redesigning direct-to-consumer product pages.",
      },
      {
        title: "QA Testing of 1-Star and 5-Star Extremes",
        description: "Stress-test card height, photo thumbnails, and long headlines across 1-star complaints and 5-star praise so production layouts never break on real buyer feedback.",
      },
      {
        title: "Ecommerce CRO Presentations",
        description: "Illustrate above-the-fold vs below-the-fold review placement in conversion optimization decks using clean, disclaimer-marked mockups.",
      },
    ],
    examples: [
      {
        title: "Amazon 5-Star Appliance Photo Review Mockup",
        reviewer: "Hannah Miller",
        rating: 5,
        quote: "Compact espresso grinder fits cleanly under my kitchen cabinet-bold headline + photo attachment example for product detail page mockups.",
        alt: "Amazon style 5-star product review mockup screenshot with photo example",
        filename: "amazon-review-mockup-example.png",
        context: "Pre-Launch Listing / A+ Content Mockup",
      },
      {
        title: "Amazon 3-Star Size & Fit Note Mockup",
        reviewer: "Chris Dawson",
        rating: 3,
        quote: "Balanced three-star variant feedback testing color/size metadata wrapping in ecommerce product comparisons.",
        alt: "Amazon 3-star product variant review screenshot mockup example",
        filename: "amazon-review-variant-mockup-example.png",
        context: "Shopify / WooCommerce PDP Redesign",
      },
      {
        title: "Amazon 1-Star QA Edge-Case Mockup",
        reviewer: "Kevin Patel",
        rating: 1,
        quote: "Critical one-star review card built to test truncation, helpful vote alignment, and negative-feedback readability.",
        alt: "Amazon 1-star critical review mockup screenshot for QA testing",
        filename: "amazon-review-1-star-qa-mockup.png",
        context: "Ecommerce Layout Stress Test",
      },
    ],
    faqs: [
      {
        q: "Is this affiliated with Amazon?",
        a: "No. ReviewCraft is an independent design tool and is not affiliated with or endorsed by Amazon.com, Inc.",
      },
      {
        q: "Can I post generated reviews on an Amazon product listing?",
        a: "No. Posting simulated reviews to Amazon violates Amazon's Community Guidelines and US FTC rules. Exported cards are solely for design mockups, presentations, and QA testing.",
      },
      {
        q: "Why does Amazon review anatomy emphasize the headline?",
        a: "Shoppers scan bold headlines beside stars before reading paragraphs. Testing short vs long headlines helps ecommerce designers optimize mobile wrapping.",
      },
      {
        q: "Does ReviewCraft store my product names or text?",
        a: "No. Everything runs locally in your browser with zero server storage.",
      },
    ],
    siblings: ["walmart", "shopify"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
  },
  trustpilot: {
    displayName: "Trustpilot",
    seoTitle: "Trustpilot Review Mockup Generator - Free Screenshot Tool | ReviewCraft",
    seoDescription:
      "Create Trustpilot-style review cards and TrustBox mockups for SaaS landing pages and demos. Free, customizable, no sign-up.",
    h1: "Trustpilot Review Generator for Landing Page Mockups",
    definition:
      "A Trustpilot review mockup generator creates fictional reviews in Trustpilot's green-star visual style, letting SaaS and service businesses prototype TrustBox widgets, testimonial sections and pricing-page social proof before they have live reviews to display.",
    anatomyIntro:
      "Trustpilot's green star boxes are the most recognized trust signal in the set - test one single card versus a three-card row, short versus long titles, and five-star versus mixed-rating honesty (mixed sets consistently read as more credible in usability tests). Ideal for SaaS landing pages, agency case-study decks and checkout-page prototypes.",
    anatomyParts: [
      {
        element: "Emerald Green 5-Star Box Bar",
        realRole: "Trustpilot's signature green square-star bar creates immediate visual recognition on SaaS pricing and checkout pages.",
        control: "Set Star Rating from 1 to 5 to preview green, yellow, orange, or red score states.",
      },
      {
        element: "Bold Headline & Concise Card Body",
        realRole: "TrustBox carousel cards rely on tight headlines and 2–3 line quotes so 3 cards align horizontally.",
        control: "Test headline length in Title and body copy in Review Content using desktop vs mobile widths.",
      },
      {
        element: "Reviewer Name, Date of Experience & Verified Label",
        realRole: "Reinforces recency and review credibility below the testimonial copy.",
        control: "Customize Reviewer Name, Date Picker, and Verified Badge toggle.",
      },
      {
        element: "Light & Dark TrustBox Surface Modes",
        realRole: "Ensures TrustBox widgets integrate cleanly onto dark footers or light hero sections.",
        control: "Switch Screen Mode to verify legibility on light and dark backgrounds.",
      },
    ],
    detailedUseCases: [
      {
        title: "SaaS Landing Pages & Pricing Page Social Proof",
        description: "Prototype a TrustBox-style three-card row directly beneath pricing tiers or signup CTAs to test visual weight and horizontal alignment.",
      },
      {
        title: "Agency Case-Study & Conversion Decks",
        description: "Show clients how green-star review blocks elevate checkout reassurance without hand-drawing vector star boxes in Figma.",
      },
      {
        title: "Checkout-Page Reassurance Prototypes",
        description: "Test compact single-card TrustBox widgets in cart drawers and subscription checkout flows to balance trust signals with minimal distraction.",
      },
      {
        title: "Mixed-Rating Usability Testing",
        description: "Compare all-5-star rows against mixed 4-star and 5-star sets in user testing-mixed scores consistently feel more believable in UX research.",
      },
    ],
    examples: [
      {
        title: "SaaS Pricing Page 5-Star Trustpilot Mockup",
        reviewer: "Olivia Bennett",
        rating: 5,
        quote: "Crisp TrustBox-style card demonstrating emerald star boxes and concise onboarding praise for a SaaS pricing page wireframe.",
        alt: "Trustpilot style 5-star TrustBox review mockup screenshot for SaaS landing page",
        filename: "trustpilot-review-mockup-example.png",
        context: "SaaS Pricing Page / TrustBox Row",
      },
      {
        title: "Checkout Flow 4-Star Balanced Trustpilot Mockup",
        reviewer: "Nathan Cole",
        rating: 4,
        quote: "Four-star balanced feedback card showing how honest mixed ratings look inside a checkout reassurance widget.",
        alt: "Trustpilot 4-star review card mockup screenshot for checkout prototype",
        filename: "trustpilot-4-star-checkout-mockup.png",
        context: "Checkout Prototype / Mixed Rating Test",
      },
      {
        title: "Dark-Mode Footer Trustpilot Card Mockup",
        reviewer: "Claire Hughes",
        rating: 5,
        quote: "Dark background Trustpilot card example verifying star-box contrast and typography legibility in footer strips.",
        alt: "Dark mode Trustpilot review screenshot mockup example",
        filename: "trustpilot-dark-mode-mockup-example.png",
        context: "Dark Footer Social Proof Component",
      },
    ],
    faqs: [
      {
        q: "Is ReviewCraft affiliated with Trustpilot?",
        a: "No. ReviewCraft is an independent UI design tool and is not affiliated with or endorsed by Trustpilot A/S.",
      },
      {
        q: "Can I publish generated Trustpilot mockups as real reviews?",
        a: "No. Same rule as everywhere on this site: mockups only, never posted as real Trustpilot reviews or used to misrepresent live ratings.",
      },
      {
        q: "Can I test mixed 4-star and 5-star TrustBox cards?",
        a: "Yes. Adjust the star rating selector between 1 and 5 stars and export multiple cards to test mixed-score rows in your wireframes.",
      },
      {
        q: "Is it free and private?",
        a: "Yes. No sign-up is needed and all generation happens locally in your browser.",
      },
    ],
    siblings: ["g2", "google"],
    guide: { slug: "ethical-social-proof", title: "Ethical Standards & FTC Compliance in Social Proof" },
  },
  yelp: {
    displayName: "Yelp",
    seoTitle: "Yelp Review Mockup Generator - Free Screenshot Tool | ReviewCraft",
    seoDescription:
      "Design Yelp-style review screenshots for restaurant and local business mockups. Customize rating, text and photos - free in your browser.",
    h1: "Yelp Review Generator for Mockups & Screenshots",
    definition:
      "A Yelp review mockup generator creates fictional, Yelp-style local business review cards - red/orange star blocks, reviewer location, photos, and check-in counters - so designers and hospitality teams can prototype restaurant, salon, and local service pages before live reviews are embedded.",
    anatomyIntro:
      "Yelp cards stand out with their rounded red-orange star squares, reviewer city/state metadata, friend/review counts, and prominent food or venue photo grids. Controlling these fields lets restaurant and agency designers test visual balance on both desktop and mobile viewports.",
    siblings: ["google", "tripadvisor"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
    audienceLabel: "restaurants, hospitality brands, and local agencies",
  },
  testimonial: {
    displayName: "Testimonial",
    seoTitle: "Testimonial Generator - Free Customer Review Mockups | ReviewCraft",
    seoDescription:
      "Generate testimonial mockups for landing pages and pitch decks. Custom names, ratings and quotes for any industry. Free, no sign-up.",
    h1: "Testimonial Generator for Mockups & Screenshots",
    definition:
      "A testimonial mockup generator creates clean, brand-neutral customer quote cards - avatar, name, role or company, star rating, and quote text - so SaaS, agency, and ecommerce teams can wireframe testimonial sections without third-party platform logos.",
    anatomyIntro:
      "Brand-neutral testimonial cards focus on typography hierarchy: quotation marks or star ratings at the top, a readable customer quote in the middle, and circular avatar + name/role metadata below. Use industry preset examples (SaaS, Restaurant, Dental Clinic) to test real-world copy lengths in seconds.",
    siblings: ["generic5star", "g2"],
    guide: { slug: "social-proof-design", title: "Principles of Social Proof Interface Design" },
    audienceLabel: "SaaS teams, agencies, restaurants, and clinics",
  },
  facebook: {
    displayName: "Facebook",
    seoTitle: "Facebook Review Mockup Generator - Free Tool | ReviewCraft",
    seoDescription:
      "Create Facebook-style recommendation and review screenshots for social proof mockups and ad creative tests. Free in your browser.",
    h1: "Facebook Review Generator for Mockups & Screenshots",
    definition:
      "A Facebook review mockup generator builds fictional Facebook Recommendation and page-review cards - \"recommends\" header, profile photo, timestamp, reactions, and comment threads - for ad creative tests, social proof wireframes, and agency presentations.",
    anatomyIntro:
      "Facebook page recommendations center on the \"recommends [Business]\" badge, circular avatar, relative timestamp, post-style copy, and reaction bar (Like, Comment, Share). Toggle between post and recommendation views plus desktop/mobile widths.",
    siblings: ["instagram", "google"],
    guide: { slug: "ui-prototyping", title: "Rapid Visual Prototyping Workflows" },
    audienceLabel: "social media marketers and UI designers",
  },
  airbnb: {
    displayName: "Airbnb",
    seoTitle: "Airbnb Review Generator - Guest Review Mockups | ReviewCraft",
    seoDescription:
      "Create Airbnb-style guest review screenshots with ratings, stay summaries and traveler comments for rental design mockups. Free tool.",
    h1: "Airbnb Review Generator for Mockups & Screenshots",
    definition:
      "An Airbnb review mockup generator creates fictional vacation-rental guest review cards - traveler avatar, stay date, star score, and hospitality comment - so property managers and travel UI designers can prototype booking pages and host dashboards.",
    anatomyIntro:
      "Airbnb's minimal card layout pairs a clean circular avatar and guest first name with stay-month timestamps, compact five-star markers, and generous white space around the traveler narrative.",
    siblings: ["booking", "tripadvisor"],
    guide: { slug: "review-ui-design", title: "Designing Effective Customer Review Cards" },
    audienceLabel: "short-term rental hosts and travel UI designers",
  },
  tripadvisor: {
    displayName: "TripAdvisor",
    seoTitle: "TripAdvisor Review Mockup Generator - Free Tool | ReviewCraft",
    seoDescription:
      "Build TripAdvisor-style hotel and attraction review screenshots for travel design prototypes and presentations. Free, no sign-up.",
    h1: "TripAdvisor Review Generator for Mockups & Screenshots",
    definition:
      "A TripAdvisor review mockup generator creates fictional hotel, restaurant, and attraction review cards using TripAdvisor-style green bubble ratings, bold headlines, and travel-date context for hospitality UI wireframes and tourism decks.",
    anatomyIntro:
      "TripAdvisor cards pair signature green bubble rating circles with a bold review title, detailed trip narrative, date of stay, and helpful-vote buttons.",
    siblings: ["airbnb", "booking"],
    guide: { slug: "using-mockups-in-presentations", title: "How to Present Product Feedback in Client Decks" },
    audienceLabel: "hospitality designers and travel marketers",
  },
  appstore: {
    displayName: "App Store",
    seoTitle: "App Store Review Generator - iOS Review Mockups | ReviewCraft",
    seoDescription:
      "Create App Store-style review screenshots for ASO creatives, app demos and investor decks. Customize stars, title and text - free.",
    h1: "App Store Review Generator for Mockups & Screenshots",
    definition:
      "An Apple App Store review mockup generator creates fictional iOS review cards - San Francisco-style typography, gold stars, bold review title, date, and user nickname - for ASO creative tests, mobile app pitch decks, and iOS UI prototypes.",
    anatomyIntro:
      "iOS App Store cards feature compact rounded containers with a bold title on the top left, date/nickname on the right, crisp gold stars, and multi-line review body with optional editorial or classic templates.",
    siblings: ["playstore", "steam"],
    guide: { slug: "review-interface-accessibility", title: "Accessible Review UI: WCAG Standards" },
    audienceLabel: "iOS developers, ASO marketers, and mobile designers",
  },
  playstore: {
    displayName: "Play Store",
    seoTitle: "Play Store Review Generator - Android Review Mockups | ReviewCraft",
    seoDescription:
      "Design Google Play-style review screenshots for app prototypes and store listing tests. Free mockup tool, runs in your browser.",
    h1: "Play Store Review Generator for Mockups & Screenshots",
    definition:
      "A Google Play Store review mockup generator builds fictional Android app review cards - Material avatar, five-star rating row, review date, body copy, and \"Was this review helpful?\" counters - for Android UI prototypes and ASO experiments.",
    anatomyIntro:
      "Google Play cards follow Material Design spacing: circular avatar beside user name, 5-star row paired with DD/MM/YY date, concise feedback body, and helpfulness counters underneath.",
    siblings: ["appstore", "testimonial"],
    guide: { slug: "testing-review-interfaces", title: "Usability Testing & A/B Wireframing for Reviews" },
    audienceLabel: "Android product teams and ASO designers",
  },
  g2: {
    displayName: "G2",
    seoTitle: "G2 Review Mockup Generator - B2B Software Reviews | ReviewCraft",
    seoDescription:
      "Create G2-style B2B software review cards for SaaS landing pages and sales decks. Free testimonial mockup tool.",
    h1: "G2 Review Generator for Mockups & Screenshots",
    definition:
      "A G2 review mockup generator creates fictional B2B SaaS review cards - Leader badges, verified-user tags, company size metadata, and structured Pros & Cons blocks - for SaaS landing pages, comparison tables, and enterprise sales decks.",
    anatomyIntro:
      "G2 cards pack rich B2B context into a structured frame: orange star ratings, Leader/High Performer badge, job role & company size, and \"What do you like best? / What do you dislike?\" sections.",
    siblings: ["capterra", "trustpilot"],
    guide: { slug: "customer-feedback-ui", title: "How to Structure User Feedback Components in SaaS" },
    audienceLabel: "B2B SaaS marketers and product designers",
  },
  etsy: {
    displayName: "Etsy",
    seoTitle: "Etsy Review Mockup Generator - Shop Review Screenshots | ReviewCraft",
    seoDescription:
      "Build Etsy-style shop review screenshots for seller page mockups and marketplace design tests. Free, customizable, no sign-up.",
    h1: "Etsy Review Generator for Mockups & Screenshots",
    definition:
      "An Etsy review mockup generator creates fictional handmade-shop review cards - 5-star rating, buyer photo preview, item variation tag, and buyer name - for marketplace UI redesigns, craft brand pitch decks, and storefront wireframes.",
    anatomyIntro:
      "Etsy shop reviews highlight visual craftsmanship: clean black stars, reviewer avatar and date, item purchased thumbnail, and warm buyer copy.",
    siblings: ["shopify", "amazon"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
    audienceLabel: "marketplace sellers and ecommerce UI designers",
  },
  walmart: {
    displayName: "Walmart",
    seoTitle: "Walmart Review Mockup Generator - Product Reviews | ReviewCraft",
    seoDescription:
      "Create Walmart-style product review screenshots for retail and ecommerce design prototypes. Free in your browser.",
    h1: "Walmart Review Generator for Mockups & Screenshots",
    definition:
      "A Walmart review mockup generator creates fictional retail product review cards - star rating, bold headline, verified-style label, review body, and helpful counters - for omnichannel retail prototypes and ecommerce merchandising decks.",
    anatomyIntro:
      "Walmart product cards pair clean star icons with bold review headlines, verified-style buyer badges, date stamps, and helpfulness thumbs counters.",
    siblings: ["amazon", "bestbuy"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
    audienceLabel: "retail UX teams and ecommerce designers",
  },
  reddit: {
    displayName: "Reddit",
    definition: "A Reddit comment mockup generator creates fictional Reddit-style thread and comment cards with upvotes, usernames, timestamps, and nested discussion formatting for UX prototypes and media demos.",
    anatomyIntro: "Reddit comment blocks center on subreddit/author metadata, upvote/downvote score columns, threaded reply lines, and compact action bars.",
    siblings: ["discord", "twitter"],
    guide: { slug: "review-ui-design", title: "Designing Effective Customer Review Cards" },
  },
  twitter: {
    displayName: "Twitter / X",
    definition: "A Twitter / X comment mockup generator creates fictional X post and reply cards with handle, verified badge options, timestamp, and engagement counters for social UI prototypes and PR demos.",
    anatomyIntro: "X cards combine circular avatar, display name, @handle, verified checkmarks, concise post body, and Reply / Repost / Like / View metrics.",
    siblings: ["reddit", "instagram"],
    guide: { slug: "ui-prototyping", title: "Rapid Visual Prototyping Workflows" },
  },
  instagram: {
    displayName: "Instagram",
    definition: "An Instagram comment mockup generator builds fictional IG post and comment cards with circular avatars, heart likes, verified checks, and emoji-friendly text for creator mockups and mobile UI tests.",
    anatomyIntro: "Instagram comment layouts feature compact circular avatars, bold usernames inline with comment copy, relative timestamps, and right-aligned heart icons.",
    siblings: ["tiktok", "facebook"],
    guide: { slug: "social-proof-design", title: "Principles of Social Proof Interface Design" },
  },
  youtube: {
    displayName: "YouTube",
    definition: "A YouTube comment mockup generator creates fictional video comment cards with channel handle, avatar, timestamp, thumbs-up counts, and reply counts for creator thumbnails and video UI prototypes.",
    anatomyIntro: "YouTube comments use clean Material spacing: 40px circular avatar, @handle + relative timestamp, expandable comment text, and thumb/reply action row.",
    siblings: ["tiktok", "reddit"],
    guide: { slug: "review-ui-design", title: "Designing Effective Customer Review Cards" },
  },
  linkedin: {
    displayName: "LinkedIn",
    definition: "A LinkedIn recommendation mockup generator creates fictional professional endorsement cards with headline, role metadata, circular portrait, and recommendation text for portfolio mockups and B2B decks.",
    anatomyIntro: "LinkedIn recommendation cards pair professional headshot, name, job title, relationship context, and multi-paragraph endorsement copy.",
    siblings: ["g2", "testimonial"],
    guide: { slug: "using-mockups-in-presentations", title: "How to Present Product Feedback in Client Decks" },
  },
  tiktok: {
    displayName: "TikTok",
    definition: "A TikTok comment mockup generator creates fictional short-video comment overlays with avatar, username, comment text, heart counts, and reply tags for creator storyboards and social UI design.",
    anatomyIntro: "TikTok comment overlays rely on compact vertical rhythm, bold username headers, concise reaction text, and right-hand heart counters.",
    siblings: ["instagram", "youtube"],
    guide: { slug: "ui-prototyping", title: "Rapid Visual Prototyping Workflows" },
  },
  discord: {
    displayName: "Discord",
    definition: "A Discord comment mockup generator builds fictional community server message cards with role-colored usernames, timestamps, reactions, and dark/light chat themes for SaaS community prototypes.",
    anatomyIntro: "Discord message rows combine circular avatar, colored role username, inline timestamp, markdown-style message body, and emoji reaction pills.",
    siblings: ["reddit", "twitter"],
    guide: { slug: "customer-feedback-ui", title: "How to Structure User Feedback Components in SaaS" },
  },
  steam: {
    displayName: "Steam",
    definition: "A Steam review mockup generator creates fictional PC game review cards with Recommended/Not Recommended banners, hours played, Early Access badges, and award counts for game-store UI prototypes.",
    anatomyIntro: "Steam cards feature a prominent thumbs-up/down status header, total playtime counter, review body, and Helpful / Funny / Award reaction bars.",
    siblings: ["appstore", "playstore"],
    guide: { slug: "testing-review-interfaces", title: "Usability Testing & A/B Wireframing for Reviews" },
  },
  imdb: {
    displayName: "IMDb",
    definition: "An IMDb review mockup generator builds fictional movie and TV user review cards with 10-star rating badge, bold headline, helpfulness fraction, and review body for media-app prototypes.",
    anatomyIntro: "IMDb review cards spotlight the single star-out-of-10 score badge above a bold headline, author/date metadata, and long-form critique wrapping.",
    siblings: ["youtube", "reddit"],
    guide: { slug: "review-interface-accessibility", title: "Accessible Review UI: WCAG Standards" },
  },
  shopify: {
    displayName: "Shopify",
    definition: "A Shopify review mockup generator creates fictional DTC product review cards with star rating, verified-style buyer tag, product variant, and photos for ecommerce storefront wireframes.",
    anatomyIntro: "Shopify review blocks blend minimal star bars, buyer name, variant metadata, optional uploaded product photos, and clean responsive card padding.",
    siblings: ["amazon", "etsy"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  fiverr: {
    displayName: "Fiverr",
    definition: "A Fiverr review mockup generator creates fictional freelance service review cards with buyer flag/country, 5-star rating, service category context, and feedback copy for marketplace UI mockups.",
    anatomyIntro: "Fiverr review cards highlight buyer identity, country/location metadata, crisp gold rating stars, and seller-response spacing.",
    siblings: ["clutch", "testimonial"],
    guide: { slug: "social-proof-design", title: "Principles of Social Proof Interface Design" },
  },
  booking: {
    displayName: "Booking",
    definition: "A Booking.com-style review mockup generator creates fictional hotel and stay review cards with numeric 10-point score badge, positive/negative summary styling, and stay dates for travel UI wireframes.",
    anatomyIntro: "Booking-style layouts emphasize the boxed numeric score badge alongside concise guest highlights, room/stay context, and traveler date.",
    siblings: ["airbnb", "tripadvisor"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
  },
  ecommerce: {
    displayName: "Ecommerce",
    definition: "A generic ecommerce review mockup generator creates fictional brand-neutral product review cards with stars, verified-style tag, product variant, and photos for custom storefront prototypes.",
    anatomyIntro: "Brand-neutral ecommerce cards give UX teams clean star ratings, headline, variant label, photo upload grid, and helpful counters free of third-party logos.",
    siblings: ["shopify", "amazon"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  ebay: {
    displayName: "eBay",
    definition: "An eBay feedback mockup generator creates fictional marketplace buyer/seller feedback cards with positive/neutral/negative badge, item note, and timestamp for auction and marketplace prototypes.",
    anatomyIntro: "eBay feedback rows pair a compact sentiment icon with concise transaction feedback, buyer handle, and relative date.",
    siblings: ["amazon", "etsy"],
    guide: { slug: "review-ui-design", title: "Designing Effective Customer Review Cards" },
  },
  bestbuy: {
    displayName: "Best Buy",
    definition: "A Best Buy review mockup generator creates fictional consumer electronics review cards with star bar, bold title, verified-style tag, and helpful votes for retail UI wireframes.",
    anatomyIntro: "Best Buy product reviews combine blue-and-yellow retail contrast, concise headline, star rating, and helpfulness vote counters.",
    siblings: ["walmart", "amazon"],
    guide: { slug: "testing-review-interfaces", title: "Usability Testing & A/B Wireframing for Reviews" },
  },
  aliexpress: {
    displayName: "AliExpress",
    definition: "An AliExpress review mockup generator creates fictional cross-border ecommerce review cards with variant/shipping tags, star rating, and buyer photos for marketplace UI prototypes.",
    anatomyIntro: "AliExpress cards feature buyer flag/avatar, orange star ratings, SKU variant metadata, and compact customer photo thumbnails.",
    siblings: ["amazon", "ebay"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
  },
  alibaba: {
    displayName: "Alibaba",
    definition: "An Alibaba review mockup generator creates fictional B2B supplier review cards with trade-assurance style metadata, country tag, and rating scores for wholesale marketplace UI mockups.",
    anatomyIntro: "Alibaba supplier feedback cards balance company/buyer identifiers, star scores, order context, and concise product quality notes.",
    siblings: ["amazon", "clutch"],
    guide: { slug: "customer-feedback-ui", title: "How to Structure User Feedback Components in SaaS" },
  },
  daraz: {
    displayName: "Daraz",
    definition: "A Daraz review mockup generator creates fictional South Asian marketplace product review cards with star ratings, SKU variant tags, and photo thumbnails for ecommerce UI prototypes.",
    anatomyIntro: "Daraz review rows organize star ratings, verified-style buyer tags, product color/size variations, and uploaded review images.",
    siblings: ["amazon", "ecommerce"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  flipkart: {
    displayName: "Flipkart",
    definition: "A Flipkart review mockup generator creates fictional marketplace review cards with green rating pill, bold review title, buyer city metadata, and helpfulness counters for ecommerce UI prototypes.",
    anatomyIntro: "Flipkart review layouts lead with a colored rating pill beside a bold summary title, followed by review copy, city/date line, and thumbs counters.",
    siblings: ["amazon", "ecommerce"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
  },
  generic5star: {
    slug: "generic-5-star",
    displayName: "Generic 5-Star",
    definition: "A 5-star review mockup generator creates clean, brand-agnostic five-star customer praise cards for landing page hero sections, pricing pages, and marketing slide decks.",
    anatomyIntro: "Generic 5-star cards strip away third-party branding so emerald or gold stars, headline, quote, and customer attribution blend into any design system.",
    siblings: ["testimonial", "generic1star"],
    guide: { slug: "social-proof-design", title: "Principles of Social Proof Interface Design" },
  },
  generic1star: {
    slug: "generic-1-star",
    displayName: "Generic 1-Star",
    definition: "A 1-star negative review mockup generator creates fictional critical feedback cards for customer support training, crisis-response drills, and QA edge-case UI testing.",
    anatomyIntro: "Generic 1-star cards highlight alert-toned rating bars, complaint narrative, and response framing so product teams can test how interfaces handle critical feedback.",
    siblings: ["generic5star", "testimonial"],
    guide: { slug: "testing-review-interfaces", title: "Usability Testing & A/B Wireframing for Reviews" },
  },
  clutch: {
    displayName: "Clutch",
    definition: "A Clutch review mockup generator creates fictional B2B agency review cards with red star ratings, project size, hourly rate, service tags, and verified badge options for agency portfolio prototypes.",
    anatomyIntro: "Clutch cards combine executive reviewer quote, red star scores, min project size, hourly rate, and visual service breakdown bars.",
    siblings: ["g2", "linkedin"],
    guide: { slug: "using-mockups-in-presentations", title: "How to Present Product Feedback in Client Decks" },
  },
  bbb: {
    displayName: "BBB",
    definition: "A Better Business Bureau (BBB) review mockup generator creates fictional business profile rating cards with A+ to F letter grades, accreditation seal toggle, and customer feedback for trust-badge UI mockups.",
    anatomyIntro: "BBB profile cards highlight the blue accreditation banner, letter grade badge, years-in-business stat, and structured customer review copy.",
    siblings: ["angi", "google"],
    guide: { slug: "ethical-social-proof", title: "Ethical Standards & FTC Compliance in Social Proof" },
  },
  consumerreports: {
    displayName: "Consumer Reports",
    definition: "A Consumer Reports review mockup generator creates fictional product scorecard cards with overall 0–100 score circles, sub-category ratings, and Recommended badges for editorial product UI mockups.",
    anatomyIntro: "Consumer Reports cards center on the circular overall score, performance/reliability/satisfaction sub-scores, and concise member review copy.",
    siblings: ["amazon", "bestbuy"],
    guide: { slug: "review-interface-accessibility", title: "Accessible Review UI: WCAG Standards" },
  },
  capterra: {
    displayName: "Capterra",
    definition: "A Capterra review mockup generator creates fictional B2B software review cards with overall stars, value/features/support sub-scores, and pros & cons sections for SaaS comparison prototypes.",
    anatomyIntro: "Capterra cards pair overall star score with sub-score breakdowns, reviewer industry metadata, and structured Pros vs Cons blocks.",
    siblings: ["g2", "trustpilot"],
    guide: { slug: "customer-feedback-ui", title: "How to Structure User Feedback Components in SaaS" },
  },
  angi: {
    displayName: "Angi",
    definition: "An Angi (formerly Angie's List) review mockup generator creates fictional home-service contractor review cards with A–F grade badges, service category, approximate cost, and homeowner feedback.",
    anatomyIntro: "Angi cards spotlight the contractor letter grade, service category, cost-paid metadata, and homeowner review narrative.",
    siblings: ["yelp", "bbb"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  // ── Australia (AU) Review Platforms ──────────────────────────────────
  "google-au": {
    displayName: "Google AU",
    seoTitle: "Google Review Mockup Generator Australia - Free Screenshot UI | ReviewCraft",
    seoDescription:
      "Create Australian Google review card mockups for Sydney, Melbourne & Brisbane local business websites and agency pitch decks. Custom stars, suburbs, avatars - free & private.",
    h1: "Google Review Generator Australia (Localised AU UI Mockup)",
    definition:
      "An Australian Google review mockup generator localises the familiar Google Business Profile and Google Maps review card for Sydney, Melbourne, Brisbane, Perth, and Adelaide websites, tradie landing pages, and digital agency redesign proposals - before any live customer reviews are imported.",
    anatomyIntro:
      "Australian Google review cards mirror global Maps styling with circular avatar, Local Guide (Australia) metadata, 5 gold stars, relative timing, and optional Food/Service sub-scores or business owner replies. Test Aussie suburb names, AUD price references, and mobile card wrapping in seconds.",
    examples: [
      {
        title: "Sydney Bondi Dental Clinic 5-Star Google AU Mockup",
        reviewer: "Lachlan Mitchell",
        rating: 5,
        quote: "Clean Google Business Profile card tailored for an Eastern Suburbs dental landing page wireframe.",
        alt: "Google review mockup screenshot example for Sydney dental website",
        filename: "google-au-sydney-dental-mockup.png",
        context: "Local AU Service Website / Dental Demo",
      },
      {
        title: "Melbourne Electrician Quote Follow-Up 5-Star Mockup",
        reviewer: "Chloe Nguyen",
        rating: 5,
        quote: "Demonstrates concise feedback copy referencing upfront AUD pricing and on-time suburban arrival.",
        alt: "Google Maps Australia tradie review card mockup for Melbourne sparky",
        filename: "google-au-melbourne-tradie-mockup.png",
        context: "AU Tradie Agency Pitch Deck",
      },
      {
        title: "Brisbane Specialty Café Mobile Google Review Mockup",
        reviewer: "Jack Thompson",
        rating: 4,
        quote: "Mobile viewport preview showing uploaded flat-white photography and Local Guide badge hierarchy.",
        alt: "Mobile Google AU review mockup with coffee photo",
        filename: "google-au-brisbane-cafe-mockup.png",
        context: "Hospitality Mobile UX QA",
      },
    ],
    faqs: [
      {
        q: "How is Google AU different from the main Google review mockup tool?",
        a: "This localised Australian edition defaults to AU cities (Sydney, Melbourne, Brisbane), Aussie copy presets, and Australian service examples while keeping the exact same clean Google Maps UI layout.",
      },
      {
        q: "Can I use generated mockups on an Australian business listing?",
        a: "No. Posting fake reviews breaches ACCC Australian Consumer Law and Google policy. Only use generated images inside design prototypes, wireframes, and presentations.",
      },
      {
        q: "Is ReviewCraft affiliated with Google Australia?",
        a: "No. ReviewCraft is an independent prototyping tool not affiliated with Google LLC.",
      },
    ],
    siblings: ["productreview", "hipages"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  productreview: {
    displayName: "ProductReview.com.au",
    seoTitle: "ProductReview.com.au Mockup Generator - AU Consumer Review UI | ReviewCraft",
    seoDescription:
      "Create ProductReview.com.au-style consumer review card mockups for Australian retail websites and appliance UX prototypes. Stars, Verified Purchaser badge & helpful votes.",
    h1: "ProductReview.com.au Review Generator for AU Mockups",
    definition:
      "A ProductReview.com.au mockup generator builds fictional Australian consumer review cards featuring coral-orange star bars, Verified Purchaser AU badges, recommendation pills, and helpful vote buttons for local e-commerce prototypes.",
    anatomyIntro:
      "ProductReview.com.au cards emphasise Australian location tags, purchase verification, concise product headlines, and buyer recommendation signals.",
    siblings: ["google-au", "hipages"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
  },
  hipages: {
    displayName: "hipages",
    seoTitle: "hipages Review Mockup Generator - Australian Tradie UI Card | ReviewCraft",
    seoDescription:
      "Build hipages-style Australian tradie review mockups with Verified Hire badges, suburb tags, and star ratings for trade directory & contractor website wireframes.",
    h1: "hipages Review Generator for Australian Tradie Mockups",
    definition:
      "A hipages review mockup generator creates fictional Australian tradesperson feedback cards - navy header bar, Verified Hire badge, suburb location tag, and star scores - ideal for plumber, electrician, and builder landing page wireframes.",
    anatomyIntro:
      "hipages reviews centre on job completion verification, Australian suburb trust cues, and straightforward homeowner summaries.",
    siblings: ["airtasker", "oneflare"],
    guide: { slug: "using-mockups-in-presentations", title: "How to Present Product Feedback in Client Decks" },
  },
  airtasker: {
    displayName: "Airtasker",
    seoTitle: "Airtasker Review Mockup Generator - AU Task Marketplace UI | ReviewCraft",
    seoDescription:
      "Design Airtasker-style Australian task completion review cards with Verified ID badges, completion rates, and task summaries for marketplace UX prototypes.",
    h1: "Airtasker Review Generator for Service Marketplace UI",
    definition:
      "An Airtasker review mockup generator produces simulated task-poster feedback cards showing task completion rate badges, verified profile ticks, and concise job summaries for Australian gig-economy UI prototypes.",
    anatomyIntro:
      "Airtasker review cards pair worker reliability metrics cleanly alongside a task title pill and short written review.",
    siblings: ["hipages", "oneflare"],
    guide: { slug: "customer-feedback-ui", title: "How to Structure User Feedback Components in SaaS" },
  },
  oneflare: {
    displayName: "Oneflare",
    seoTitle: "Oneflare Review Mockup Generator - AU Local Service Quote UI | ReviewCraft",
    seoDescription:
      "Create Oneflare-style verified hire review mockups for Australian local service directories, tradie proposals, and business landing page wireframes.",
    h1: "Oneflare Review Generator for Australian Business Mockups",
    definition:
      "A Oneflare review mockup generator creates simulated service quote review cards with emerald star scores and Verified Quote Hire badges for Australian contractor and agency presentations.",
    anatomyIntro:
      "Oneflare review components highlight quote hire verification cleanly above crisp customer feedback.",
    siblings: ["hipages", "wordofmouth"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  wordofmouth: {
    displayName: "Word of Mouth",
    seoTitle: "Word of Mouth AU Review Mockup Generator - Local Business UI | ReviewCraft",
    seoDescription:
      "Generate Word of Mouth Australia local business review cards for café, clinic, and retail website wireframes and pitch decks.",
    h1: "Word of Mouth Review Generator for AU Directory Mockups",
    definition:
      "A Word of Mouth Australia review mockup generator produces fictional customer review cards styled after Australia's community business directory for local web design mockups.",
    anatomyIntro:
      "Word of Mouth cards combine bold warm-orange branding, city/state attribution, and customer helpfulness counts.",
    siblings: ["google-au", "productreview"],
    guide: { slug: "social-proof-design", title: "Principles of Social Proof Interface Design" },
  },
  // ── China (CN) / English Traveller & Cross-Border UX Review Platforms ─
  dianping: {
    displayName: "Dianping (大众点评)",
    seoTitle: "Dianping Review Mockup Generator - Traveller & Dining UX UI | ReviewCraft",
    seoDescription:
      "Create Meituan Dianping-style restaurant and local review card mockups with Taste, Ambience & Service sub-scores and per-capita RMB spend for international hospitality UX.",
    h1: "Dianping Review Generator for Hospitality & Travel UI Mockups",
    definition:
      "A Dianping (大众点评) review mockup generator builds fictional restaurant and lifestyle review cards featuring VIP reviewer pills, per-capita ¥ spend, Taste / Ambience / Service sub-scores, and photo strips - designed for English-language traveller guides and hospitality UX prototypes.",
    anatomyIntro:
      "Dianping review cards pack rich dining context into a compact card: VIP level badge, Taste/Ambience/Service breakdowns, average spend per person, and dish thumbnails.",
    siblings: ["tripcom", "xiaohongshu"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  tripcom: {
    displayName: "Trip.com",
    seoTitle: "Trip.com Review Mockup Generator - Hotel & Travel UI Card | ReviewCraft",
    seoDescription:
      "Build Trip.com-style verified traveller hotel and attraction review cards with /5.0 score pills and stay sub-ratings for travel booking UX prototypes.",
    h1: "Trip.com Review Generator for Travel & Hotel Mockups",
    definition:
      "A Trip.com review mockup generator creates simulated verified hotel and travel review cards with azure /5.0 rating pills, Cleanliness/Location/Service sub-scores, and English-friendly traveller feedback for OTA & hospitality UI design.",
    anatomyIntro:
      "Trip.com cards pair a prominent azure score badge alongside traveller trip type, verified stay confirmation, and useful vote counts.",
    siblings: ["dianping", "booking"],
    guide: { slug: "using-mockups-in-presentations", title: "How to Present Product Feedback in Client Decks" },
  },
  xiaohongshu: {
    displayName: "Xiaohongshu (RED)",
    seoTitle: "Xiaohongshu RED Review Note Mockup Generator - Social UX UI | ReviewCraft",
    seoDescription:
      "Design Xiaohongshu (Little Red Book) social product review note mockups with photo layout, hashtag pills, heart likes & bookmark saves for cross-border brand UX.",
    h1: "Xiaohongshu (RED) Note Mockup Generator for Brand UX",
    definition:
      "A Xiaohongshu (RED / 小红书) review note mockup generator creates simulated social discovery posts featuring photo tiles, hashtags, likes, and bookmark saves - built for global brand presentations and cross-border social commerce wireframes.",
    anatomyIntro:
      "Xiaohongshu review notes lead with square visual thumbnails, catchy lifestyle titles, keyword hashtags, and bottom heart/bookmark engagement.",
    siblings: ["dianping", "taobao"],
    guide: { slug: "social-proof-design", title: "Principles of Social Proof Interface Design" },
  },
  taobao: {
    displayName: "Taobao (淘宝)",
    seoTitle: "Taobao Review Mockup Generator - Cross-Border E-Commerce UI | ReviewCraft",
    seoDescription:
      "Create Taobao-style product review card mockups with SKU spec tags, verified buyer badges, and thumbnails for bilingual marketplace UX prototypes.",
    h1: "Taobao Review Generator for E-Commerce UI Prototypes",
    definition:
      "A Taobao review mockup generator produces fictional e-commerce product feedback cards featuring verified buyer tags, SKU variant chips, buyer photos, and helpful votes for international seller onboarding decks and marketplace wireframes.",
    anatomyIntro:
      "Taobao buyer cards highlight SKU variation context cleanly under a verified purchase badge and square photo row.",
    siblings: ["jd", "aliexpress"],
    guide: { slug: "designing-review-components", title: "Component Anatomy: Rating Stars, Badges & Containers" },
  },
  jd: {
    displayName: "JD.com (京东)",
    seoTitle: "JD.com Review Mockup Generator - Verified Retail Card UI | ReviewCraft",
    seoDescription:
      "Build JD.com-style product review card mockups with PLUS member tags, crimson 5-star scores, and SKU labels for retail UX prototypes.",
    h1: "JD.com Review Generator for Electronics & Retail Mockups",
    definition:
      "A JD.com (京东) review mockup generator creates fictional electronics and retail review cards featuring JD PLUS badges, verified express delivery indicators, and red star ratings for cross-border e-commerce UI prototypes.",
    anatomyIntro:
      "JD review layouts emphasise flagship authenticity signals, PLUS member status, and exact model SKU tags.",
    siblings: ["taobao", "amazon"],
    guide: { slug: "customer-feedback-ui", title: "How to Structure User Feedback Components in SaaS" },
  },
  // ── Phase 1 & 2 Expansion Platforms ──────────────────────────────────
  pinterest: {
    displayName: "Pinterest",
    seoTitle: "Pinterest Pin Preview Tool – Design and Preview Pins | ReviewCraft",
    seoDescription:
      "Preview vertical Pinterest Pin cards with crimson Save CTA pills, board labels, pinner handles, and crisp aspect ratio framing for design presentations.",
    h1: "Pinterest Pin Preview Tool for Visual Card & Board Design",
    definition:
      "A Pinterest Pin preview tool renders vertical discovery cards featuring rich media framing, board classification pills, crimson #E60023 Save buttons, and concise headline/description wrapping—helping designers audit Pin legibility before publishing.",
    anatomyIntro:
      "Pinterest Pin cards lead visually with a tall image container anchored by top-right Save action pills, concise bold headlines, and a pinner attribution bar.",
    detailedUseCases: [
      { title: "Masonry Grid Headline Auditing", description: "Verify two-line Pin titles and board tags remain readable cleanly below vertical imagery." },
      { title: "Creative Campaign Mockups", description: "Preview social graphic aspect ratios alongside realistic Save counts and creator attribution." },
    ],
    faqs: [
      { q: "What makes Pinterest cards unique compared to Instagram?", a: "Pinterest prioritizes top-level Save CTA buttons, descriptive board tags, and vertical discovery cards over like-only social engagement." },
      { q: "Can I upload my own vertical Pin graphic?", a: "Yes — upload an image in the Media panel or add a URL to preview how it crops inside the Pin container." },
    ],
    siblings: ["instagram", "tiktok"],
    guide: { slug: "pinterest-threads-bluesky-social-card-aspect-ratios", title: "Social UI Dimensions Guide: Pinterest, Threads & Bluesky" },
  },
  threads: {
    displayName: "Threads",
    seoTitle: "Threads Post Mockup – Social Post Preview Tool | ReviewCraft",
    seoDescription:
      "Create clean Meta Threads post mockups with vertical thread rails, verified blue badges, and minimal reply/repost counters for UI prototyping.",
    h1: "Threads Post Mockup & Thread Rail Preview Tool",
    definition:
      "A Threads post mockup generator recreates Meta Threads' minimalist conversational layout featuring left vertical thread connectors, crisp monochrome contrast, verified handle badges, and compact reply/repost/like counters.",
    anatomyIntro:
      "Threads posts connect avatars vertically using a subtle grey thread rail beside concise 500-character body text and minimal monochrome action icons.",
    detailedUseCases: [
      { title: "Conversational Social Thread Testing", description: "Preview how announcement hooks wrap inside light and dark Threads surfaces before scheduling campaigns." },
      { title: "Mobile Typography & Rail Alignment QA", description: "Inspect 36px avatar alignment and vertical connector spacing at 390px phone widths." },
    ],
    faqs: [
      { q: "Does the Threads mockup include the vertical thread line?", a: "Yes — the vertical connector rail extends automatically beneath the avatar alongside the post body." },
      { q: "Can I preview dark mode on Threads?", a: "Yes, toggle Dark theme in the Design panel to inspect #101010 dark card contrast." },
    ],
    siblings: ["twitter", "bluesky"],
    guide: { slug: "pinterest-threads-bluesky-social-card-aspect-ratios", title: "Social UI Dimensions Guide: Pinterest, Threads & Bluesky" },
  },
  twitch: {
    displayName: "Twitch",
    seoTitle: "Twitch Chat Overlay Generator – Customize Stream Chat UI | ReviewCraft",
    seoDescription:
      "Design dark-mode Twitch stream headers and live chat overlays with LIVE badges, MOD/VIP tags, and accessible username colors.",
    h1: "Twitch Chat Overlay & Live Stream Card Generator",
    definition:
      "A Twitch chat overlay generator simulates dark #0E0E10 creator stream panels paired with LIVE crimson tags, category metadata, viewer counts, and high-contrast MOD/VIP chat badge formatting for overlay UI designers.",
    anatomyIntro:
      "Twitch stream UI pairs a compact broadcaster header (`LIVE` indicator, game/category subtitle, viewer count) directly with a dense color-coded chat stream.",
    detailedUseCases: [
      { title: "OBS Overlay & Theme Contrast QA", description: "Check MOD green, VIP purple, and subscriber handle contrast over dark #0E0E10 surfaces." },
      { title: "Creator Tool & Bot Documentation", description: "Illustrate Twitch chat commands and alert flows cleanly using synthetic chatters." },
    ],
    faqs: [
      { q: "Why are Twitch usernames color-coded?", a: "High-contrast colors differentiate moderators, VIPs, and regulars at a glance inside fast-scrolling live streams." },
      { q: "Does it export sharp transparent-ready dark cards?", a: "Yes — export high-DPI PNG or WebP images cleanly from the Export dialog." },
    ],
    siblings: ["discord", "youtube"],
    guide: { slug: "review-interface-accessibility", title: "Accessible Review & Social UI: WCAG Contrast Standards" },
  },
  bluesky: {
    displayName: "Bluesky",
    seoTitle: "Bluesky Post Preview – Decentralized Social Card UI | ReviewCraft",
    seoDescription:
      "Preview Bluesky feed cards with @handle.bsky.social attribution, sky-blue accents, media attachments, and reply/repost bars.",
    h1: "Bluesky Post Preview & Social UI Design Tool",
    definition:
      "A Bluesky post preview generator models bsky.app's open-protocol microblog card with custom `.bsky.social` domain handles, crisp 42px avatars, `#1185FE` sky-blue accents, and uncluttered engagement counters.",
    anatomyIntro:
      "Bluesky post cards highlight custom federated handles alongside generous body line-height and four clean bottom action counters.",
    detailedUseCases: [
      { title: "Developer & Open-Social UI Wireframes", description: "Test how long AT-Protocol domain handles truncate beside relative timestamps on mobile." },
      { title: "Social Launch Visuals", description: "Draft clean announcement cards without touching live federated feeds." },
    ],
    faqs: [
      { q: "Does Bluesky format handles with .bsky.social?", a: "Yes — handles automatically display in the .bsky.social convention used across the feed." },
      { q: "Can I attach sample preview images?", a: "Yes, upload or link sample screenshots inside the Media panel." },
    ],
    siblings: ["threads", "twitter"],
    guide: { slug: "pinterest-threads-bluesky-social-card-aspect-ratios", title: "Social UI Dimensions Guide: Pinterest, Threads & Bluesky" },
  },
  glassdoor: {
    displayName: "Glassdoor",
    seoTitle: "Glassdoor Review UI Mockup – Employer Feedback Layout | ReviewCraft",
    seoDescription:
      "Prototype Glassdoor-style workplace feedback cards with emerald green star ratings, employee status, and structured Pros/Cons blocks.",
    h1: "Glassdoor Review UI Mockup for Employer Branding Design",
    definition:
      "A Glassdoor review UI mockup generator recreates structured workplace review modules featuring #0CAA41 emerald stars, current/former employee role labels, Recommend/Outlook chips, and separate Pros & Cons blocks for careers-page UX prototyping.",
    anatomyIntro:
      "Employer review cards separate sentiment cleanly into overall emerald stars, job tenure metadata, Pros (+), and balanced Cons (-) sections.",
    detailedUseCases: [
      { title: "Careers Page & HR SaaS Wireframing", description: "Prototype how transparent employee feedback embeds inside recruiting portals using clearly labeled sample text." },
      { title: "Long Pros/Cons Scannability Testing", description: "Audit vertical card rhythm when both Pros and Cons hold multi-line copy." },
    ],
    faqs: [
      { q: "Should sample Glassdoor mockups ever be published as real employee testimonials?", a: "No — always use clearly labeled fictional company samples purely inside design mockups and QA environments." },
      { q: "Can I customize the Pros and Cons text?", a: "Yes, edit the headline and content fields in the Content tab to populate balanced workplace UI previews." },
    ],
    siblings: ["indeed", "linkedin"],
    guide: { slug: "workplace-review-ui-glassdoor-indeed-design", title: "Designing Workplace & Salary UI Cards: Glassdoor vs Indeed" },
  },
  indeed: {
    displayName: "Indeed",
    seoTitle: "Indeed Job & Employer Feedback Mockup Tool | ReviewCraft",
    seoDescription:
      "Design Indeed-inspired employer review and salary badge mockups featuring pay-range chips, location labels, and Yes/No helpfulness bars.",
    h1: "Indeed Employer & Job Feedback UI Mockup Tool",
    definition:
      "An Indeed UI mockup generator models employer feedback and job-listing metadata—highlighting salary range chips, location and schedule pills, plum/cobalt rating cues, and crisp helpfulness votes for HR tech prototypes.",
    anatomyIntro:
      "Indeed cards surface compensation and role location upfront in scannable grey chips directly above the workplace feedback narrative.",
    detailedUseCases: [
      { title: "Job Board & ATS Interface Design", description: "Prototype how salary bands and schedule tags stack above employer review summaries on mobile screens." },
      { title: "Contrast Auditing on Compact Badges", description: "Verify salary and location pills remain accessible at 12px caption sizes." },
    ],
    faqs: [
      { q: "Does the Indeed mockup display salary band chips?", a: "Yes — compensation and shift/location chips appear directly beneath the review headline." },
      { q: "Can I switch between desktop and mobile job card widths?", a: "Yes, use the Device panel to preview across 375px–1440px screens." },
    ],
    siblings: ["glassdoor", "linkedin"],
    guide: { slug: "workplace-review-ui-glassdoor-indeed-design", title: "Designing Workplace & Salary UI Cards: Glassdoor vs Indeed" },
  },
  temu: {
    displayName: "Temu",
    seoTitle: "Temu Product Card Mockup – E-Commerce UI Designer | ReviewCraft",
    seoDescription:
      "Build Temu-style marketplace review cards with orange rating stars, deal badges, item variation pills, and photo strips for mobile commerce prototyping.",
    h1: "Temu Product Review Card Mockup for E-Commerce UX",
    definition:
      "A Temu product review card mockup simulates mobile-first marketplace feedback layouts featuring warm `#FB7701` orange stars, verified-purchase pills, deal/variation metadata chips, and user photo thumbnails.",
    anatomyIntro:
      "Temu review cards pack SKU variations and promotional context cleanly beside orange star rows and compact customer media galleries.",
    detailedUseCases: [
      { title: "Mobile Deal Marketplace Prototyping", description: "Test orange badge hierarchy and multi-variation labels on narrow 360px–390px viewports." },
      { title: "Product Thumbnail Wrap QA", description: "Verify attached customer photos align cleanly beneath review copy." },
    ],
    faqs: [
      { q: "Are Temu mockups suitable for live store listings?", a: "No — exported cards are simulated UI prototypes strictly for UX design, decks, and testing." },
      { q: "Can I upload sample product photos?", a: "Yes, attach sample product photos in the Media tab or Image controls." },
    ],
    siblings: ["shein", "aliexpress"],
    guide: { slug: "ecommerce-size-fit-rating-bars-temu-shein-target", title: "E-Commerce Feedback Patterns: Fit Gauges & Verification Badges" },
  },
  shein: {
    displayName: "SHEIN",
    seoTitle: "SHEIN Fashion Review Layout Preview – Fit & Sizing UI | ReviewCraft",
    seoDescription:
      "Design SHEIN-inspired apparel review cards with Overall Fit indicators, buyer measurements, size bought tags, and clean monochrome typography.",
    h1: "SHEIN Fashion Review Layout & Sizing UI Preview",
    definition:
      "A SHEIN fashion review layout mockup recreates apparel feedback components including crisp monochrome typography, `Overall Fit: True to Size` gauge rows, buyer height specs, and size-bought metadata for fashion e-commerce UX.",
    anatomyIntro:
      "Apparel review cards depend heavily on sizing telemetry—pairing fit assessment bars (`Small / True to Size / Large`) with garment specs and outfit photos.",
    detailedUseCases: [
      { title: "Apparel Sizing Widget UX Research", description: "Prototype how fit feedback strips reduce return-rate friction inside mobile PDP drawers." },
      { title: "Minimal Monochrome Card Prototyping", description: "Test light-gray spec callouts against high-contrast black headings." },
    ],
    faqs: [
      { q: "Does the SHEIN card show sizing fit details?", a: "Yes — an Overall Fit bar displaying size bought and sample buyer measurements sits directly above the review copy." },
      { q: "Can I attach outfit gallery thumbnails?", a: "Yes, add sample images to inspect square apparel thumbnails inside the card." },
    ],
    siblings: ["vinted", "temu"],
    guide: { slug: "ecommerce-size-fit-rating-bars-temu-shein-target", title: "E-Commerce Feedback Patterns: Fit Gauges & Verification Badges" },
  },
  target: {
    displayName: "Target",
    seoTitle: "Target Product Card & Guest Review UI Mockup | ReviewCraft",
    seoDescription:
      "Design Target-style verified purchaser review cards with bullseye red styling, Would Recommend checkmarks, and accessible rating controls.",
    h1: "Target Guest Review Card UI Mockup & Rating Designer",
    definition:
      "A Target guest review mockup generator models US big-box retail feedback modules—combining `Verified Purchaser` badges, green `Would recommend` indicators, crisp star rows, and helpfulness counters for retail PDP prototyping.",
    anatomyIntro:
      "Target guest review cards balance trust badges (`Verified Purchaser`) and explicit binary recommendation (`Would recommend`) cleanly above concise buyer commentary.",
    detailedUseCases: [
      { title: "US Retail PDP Redesign Mockups", description: "Compare how Verified Purchaser seals and recommendation checks read alongside product thumbnails." },
      { title: "Accessibility Contrast Checks", description: "Verify crimson badges and amber star rows pass WCAG contrast on white cards." },
    ],
    faqs: [
      { q: "Does Target include a 'Would recommend' state?", a: "Yes — the card renders the emerald Would recommend checkmark indicator cleanly beneath the reviewer header." },
      { q: "Can I preview 1-star to 5-star Target ratings?", a: "Yes, adjust the Rating slider from 1 to 5 stars at any time." },
    ],
    siblings: ["walmart", "costco"],
    guide: { slug: "ecommerce-size-fit-rating-bars-temu-shein-target", title: "E-Commerce Feedback Patterns: Fit Gauges & Verification Badges" },
  },
  costco: {
    displayName: "Costco",
    seoTitle: "Costco Warehouse Member Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Create Costco-inspired warehouse member review cards with blue trust badges, concise copy hierarchy, and Yes/No helpfulness bars.",
    h1: "Costco Member Review UI Mockup for Wholesale E-Commerce",
    definition:
      "A Costco member review mockup recreates wholesale club product evaluation cards—featuring `#005DAA` warehouse-member badges, cobalt rating stars, structured titles, and Yes/No helpfulness controls.",
    anatomyIntro:
      "Warehouse review cards focus on durability and bulk value—highlighting member badges above straightforward Yes/No helpful vote buttons.",
    detailedUseCases: [
      { title: "Wholesale & Appliance PDP Testing", description: "Test how multi-paragraph durability reviews and helpfulness counts wrap across desktop grids." },
    ],
    faqs: [
      { q: "Does Costco include Yes/No helpful vote buttons?", a: "Yes — the footer displays Yes and No vote pill counters matching wholesale review patterns." },
    ],
    siblings: ["target", "walmart"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
  vinted: {
    displayName: "Vinted",
    seoTitle: "Vinted Listing & Feedback UI Mockup – Recommerce Designer | ReviewCraft",
    seoDescription:
      "Design Vinted secondhand marketplace feedback cards featuring Buyer Protection badges, condition/size pills, and teal brand accents.",
    h1: "Vinted Marketplace Listing & Member Feedback UI Mockup",
    definition:
      "A Vinted UI mockup generator models European/UK recommerce item & buyer feedback cards—highlighting `#007782` teal accents, Buyer Protection tags, item condition/size chips, and transaction ratings for circular-fashion UX design.",
    anatomyIntro:
      "Secondhand marketplace cards pair item metadata (size, condition, sample price) and Buyer Protection signals directly with member transaction feedback.",
    detailedUseCases: [
      { title: "UK & EU Recommerce UX Prototyping", description: "Test condition pills (`Very Good`) and Buyer Protection badges in mobile P2P marketplace apps." },
    ],
    faqs: [
      { q: "Does the Vinted card show item condition and Buyer Protection?", a: "Yes — both pills render cleanly in Vinted's signature teal highlight bar." },
    ],
    siblings: ["etsy", "shein"],
    guide: { slug: "ecommerce-size-fit-rating-bars-temu-shein-target", title: "E-Commerce Feedback Patterns: Fit Gauges & Verification Badges" },
  },
  "product-hunt": {
    displayName: "Product Hunt",
    seoTitle: "Product Hunt Launch Preview – Product Page & Upvote Designer | ReviewCraft",
    seoDescription:
      "Preview Product Hunt launch cards and Maker discussion threads with signature vermilion upvote counters, topic pills, and clean SaaS typography.",
    h1: "Product Hunt Launch Card & Maker Thread Preview Tool",
    definition:
      "A Product Hunt launch preview tool lets SaaS founders and product designers prototype launch tiles, test 60-character tagline truncation, preview `#DA552F` upvote counters, and audit Maker intro comments before launch day.",
    anatomyIntro:
      "Product Hunt launch rows center on a punchy tagline, category topic chips, right-aligned vermilion upvote counter, and highlighted Maker discussion card.",
    detailedUseCases: [
      { title: "Launch Day Tagline & Icon Testing", description: "Check how your product name, tagline, and 2 topic tags balance horizontally alongside the upvote tile." },
      { title: "Maker First-Comment Formatting QA", description: "Draft and visually review your Maker introduction post before launch." },
    ],
    faqs: [
      { q: "Does the Product Hunt card include the upvote counter?", a: "Yes — the right-aligned #DA552F upvote tile scales dynamically from your engagement count." },
      { q: "Can I customize the MAKER badge and tagline?", a: "Yes, toggle Verified for the MAKER pill and customize the title and body copy freely." },
    ],
    siblings: ["g2", "capterra"],
    guide: { slug: "launch-and-service-review-cards-product-hunt-houzz", title: "Launch Votes & Project Cost Metadata: Product Hunt & Houzz" },
  },
  houzz: {
    displayName: "Houzz",
    seoTitle: "Houzz Profile & Home Project Review UI Mockup | ReviewCraft",
    seoDescription:
      "Design Houzz pro review cards featuring client relationship labels, project dates, cost range badges, and renovation photo galleries.",
    h1: "Houzz Pro & Home Improvement Review Card Generator",
    definition:
      "A Houzz review mockup generator models residential remodeling and interior-design pro review cards—including `Relationship: Client` metadata, project date, estimated cost bracket pills, and project photo thumbnails.",
    anatomyIntro:
      "Home-service portfolio reviews rely on scope transparency—pairing cost range and location pills with before/after project photography.",
    detailedUseCases: [
      { title: "Interior Design & Contractor Portfolio Mockups", description: "Preview how client review quotes and renovation project costs align on agency landing pages." },
    ],
    faqs: [
      { q: "Can I display project cost and date on the Houzz card?", a: "Yes — Project Date and Project Cost range pills are built right into the header and metadata strip." },
    ],
    siblings: ["angi", "hipages"],
    guide: { slug: "launch-and-service-review-cards-product-hunt-houzz", title: "Launch Votes & Project Cost Metadata: Product Hunt & Houzz" },
  },
  "reviews-io": {
    displayName: "Reviews.io",
    seoTitle: "Reviews.io Verified Feedback Widget UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype Reviews.io customer feedback widgets featuring #00C48C emerald rating squares, Verified Buyer shields, product SKUs, and company replies.",
    h1: "Reviews.io Verified Customer Review Widget UI Mockup",
    definition:
      "A Reviews.io mockup generator reproduces high-converting DTC e-commerce feedback cards with crisp `#00C48C` emerald star tiles, Verified Buyer shield tags, SKU variant labels, and indented company reply blocks.",
    anatomyIntro:
      "Reviews.io cards combine bold emerald star blocks with SKU attribution and structured merchant response threads.",
    detailedUseCases: [
      { title: "DTC Brand Social Proof Prototyping", description: "Evaluate how emerald Reviews.io widgets sit inside Shopify/headless storefront sections before script integration." },
    ],
    faqs: [
      { q: "Can I toggle the Company Response block on Reviews.io?", a: "Yes — toggle the Verified / Response switch to preview indented merchant replies." },
    ],
    siblings: ["trustpilot", "shopify"],
    guide: { slug: "review-mockups", title: "The Complete Guide to Designing Review UI Mockups" },
  },
};

export function getPlatformSeoContent(platform: Platform): PlatformSeoContent {
  const seed = SEEDS[platform];
  const override = RICH_PLATFORM_SEO_OVERRIDES[platform];
  const slug = seed.slug || platform;
  const name = seed.displayName;
  const audienceLabel = seed.audienceLabel || "designers, product managers, and marketers";

  return {
    slug,
    displayName: name,
    seoTitle:
      override?.seoTitle ||
      seed.seoTitle ||
      `${name} Review Mockup Generator - Free ${name}-Style Review Screenshot Tool | ReviewCraft`,
    seoDescription:
      override?.seoDescription ||
      seed.seoDescription ||
      `Create ${name}-style review screenshots for UI mockups, landing pages and design presentations. Customize stars, name, avatar and text - free, no sign-up, in your browser.`,
    h1: override?.h1 || seed.h1 || `${name} Review Generator for Mockups & Screenshots`,
    definition: seed.definition,
    anatomyIntro: seed.anatomyIntro,
    anatomyParts: override?.anatomyParts || seed.anatomyParts || defaultAnatomyParts(name),
    detailedUseCases:
      override?.useCases || seed.detailedUseCases || defaultUseCases(name, audienceLabel),
    howToSteps: override?.howToSteps || defaultHowToSteps(name),
    examples: override?.examples || seed.examples || defaultExamples(name, slug),
    faqs: override?.faqs || seed.faqs || defaultFaqs(name),
    siblings: seed.siblings,
    guide: seed.guide,
  };
}
