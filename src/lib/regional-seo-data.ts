export type RegionCode = "us" | "gb" | "ca" | "au";

export interface RegionalHubConfig {
  code: RegionCode;
  hreflang: "en-US" | "en-GB" | "en-CA" | "en-AU";
  countryName: string;
  flagLabel: string;
  currencyLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  regulatorName: string;
  regulatorSummary: string;
  regulatorLink: { label: string; href: string };
  accessibilityStandard: string;
  accessibilityNote: string;
  localExamples: { city: string; sector: string; sampleQuote: string }[];
  recommendedTemplates: {
    name: string;
    subtitle: string;
    href: string;
    category: "Review" | "Payment" | "Intent";
  }[];
  faqs: { q: string; a: string }[];
}

export const HREFLANG_ALTERNATES = {
  "en-US": "https://www.fakereviewgenerator.com/us",
  "en-GB": "https://www.fakereviewgenerator.com/gb",
  "en-CA": "https://www.fakereviewgenerator.com/ca",
  "en-AU": "https://www.fakereviewgenerator.com/au",
  "x-default": "https://www.fakereviewgenerator.com/",
};

export const REGIONAL_HUBS: Record<RegionCode, RegionalHubConfig> = {
  us: {
    code: "us",
    hreflang: "en-US",
    countryName: "United States",
    flagLabel: "United States (en-US)",
    currencyLabel: "USD ($)",
    seoTitle: "Review UI Mockup Generator USA — FTC-Safe Prototyping & UX Hub | ReviewCraft",
    seoDescription:
      "United States hub for review UI card generators, Google and Amazon mockup tools, FTC Consumer Reviews Rule compliance guidance, and ADA/WCAG component QA.",
    h1: "United States Review UI Mockup & Prototyping Hub",
    intro:
      "Built for US product teams, SaaS agencies, and frontend engineers prototyping social proof cards, ADA/Section 508 accessible star ratings, and pitch deck wireframes aligned with the FTC Consumer Reviews and Testimonials Rule.",
    regulatorName: "FTC Consumer Reviews & Testimonials Rule (Effective Oct 21, 2024)",
    regulatorSummary:
      "The Federal Trade Commission prohibits purchasing, selling, or disseminating fake consumer reviews on live storefronts and listings. Keep ReviewCraft cards strictly inside design mockups, staging QA, and internal client presentations.",
    regulatorLink: {
      label: "Read Our US FTC Rule Guide for Designers",
      href: "/blog/are-fake-reviews-illegal-us-ftc-rule",
    },
    accessibilityStandard: "ADA Title III & Section 508 (WCAG 2.1 Level AA)",
    accessibilityNote:
      "Verify minimum 3:1 star fill contrast, programmatic ARIA rating announcements, and 4.5:1 metadata contrast before pushing customer feedback grids to US production storefronts.",
    localExamples: [
      {
        city: "Austin, TX",
        sector: "B2B SaaS Onboarding",
        sampleQuote: "Structured G2 / Capterra style card testing 3-line executive praise above an annual pricing toggle.",
      },
      {
        city: "Chicago, IL",
        sector: "Dental & Local Service Web",
        sampleQuote: "Google Business Profile card wireframe checking Local Guide metadata and mobile photo spacing at 390px.",
      },
      {
        city: "Seattle, WA",
        sector: "Ecommerce PDP Redesign",
        sampleQuote: "Amazon-style headline + verified purchase badge test validating long technical review truncation.",
      },
    ],
    recommendedTemplates: [
      { name: "Google Review Mockup", subtitle: "US Local & Maps UI", href: "/google-review-mockup", category: "Intent" },
      { name: "Amazon Review Mockup", subtitle: "PDP Headline & Star Card", href: "/platform/amazon", category: "Review" },
      { name: "Yelp Review Mockup", subtitle: "City Service & Dining Card", href: "/platform/yelp", category: "Review" },
      { name: "BBB Profile Card", subtitle: "Accredited A+ Letter Grade", href: "/platform/bbb", category: "Review" },
      { name: "Angi Contractor Card", subtitle: "Home Service Grade UI", href: "/platform/angi", category: "Review" },
      { name: "G2 SaaS Review Card", subtitle: "B2B Pros/Cons Wireframe", href: "/platform/g2", category: "Review" },
      { name: "Venmo Receipt UI", subtitle: "US Social Payment Feed", href: "/payment/venmo", category: "Payment" },
      { name: "Zelle Transfer UI", subtitle: "US Bank Transfer Prototype", href: "/payment/zelle", category: "Payment" },
    ],
    faqs: [
      {
        q: "Does the US FTC rule allow fictional review mockups in design prototypes?",
        a: "Yes. Internal wireframing, staging QA testing, and clearly labelled client presentation slides are standard design practice. The prohibition applies to deceptive commercial publishing on live listings or storefronts.",
      },
      {
        q: "Which ReviewCraft templates best fit US agencies and SaaS teams?",
        a: "Google Review Mockup, Amazon, Yelp, BBB, Angi, G2, and Custom Testimonial Card Generator cover the primary US consumer and B2B patterns.",
      },
    ],
  },
  gb: {
    code: "gb",
    hreflang: "en-GB",
    countryName: "United Kingdom",
    flagLabel: "United Kingdom (en-GB)",
    currencyLabel: "GBP (£)",
    seoTitle: "Review Mockup Generator UK — Ethical UI Prototyping & CMA Guide | ReviewCraft",
    seoDescription:
      "United Kingdom UI prototyping hub for Trustpilot and Google review card mockups, British English UX guides, DMCC Act & CMA April 2025 compliance, and WCAG testing.",
    h1: "United Kingdom Review UI Mockup & Compliance Hub",
    intro:
      "Tailored for British agencies, product designers, and front-end developers building accessible customer review components, Trustpilot-style trust blocks, and pitch deck wireframes aligned with the DMCC Act and CMA guidance.",
    regulatorName: "DMCC Act & CMA Fake Reviews Guidance (Updated April 2025)",
    regulatorSummary:
      "Under UK consumer law enforced by the Competition and Markets Authority (CMA), commissioning or publishing fake consumer reviews is a banned unfair commercial practice. All generated UI cards must remain fictional design assets only.",
    regulatorLink: {
      label: "Read the UK DMCC Act & CMA Designer Guide",
      href: "/blog/uk-fake-reviews-law-cma-guide-for-designers",
    },
    accessibilityStandard: "UK Equality Act & Public Sector Bodies WCAG 2.1 AA",
    accessibilityNote:
      "Ensure interactive rating filters, focus outlines, and secondary timestamp colour tokens maintain accessible contrast across desktop and mobile journeys.",
    localExamples: [
      {
        city: "Manchester, UK",
        sector: "Fintech Checkout Trust Strip",
        sampleQuote: "Trustpilot-style five-star card testing concise buyer assurance copy above GBP (£) checkout buttons.",
      },
      {
        city: "Bristol, UK",
        sector: "Trades & Local Services",
        sampleQuote: "Google Maps review mockup testing UK postcode service attribution and mobile card height.",
      },
      {
        city: "Edinburgh, UK",
        sector: "Hospitality & Boutique Stay",
        sampleQuote: "Booking and TripAdvisor style review hierarchy evaluating sub-score readability.",
      },
    ],
    recommendedTemplates: [
      { name: "Trustpilot Card Mockup", subtitle: "Popular UK Social Proof UI", href: "/platform/trustpilot", category: "Review" },
      { name: "Google Review Mockup", subtitle: "Local UK Business Card", href: "/google-review-mockup", category: "Intent" },
      { name: "Review Card Generator", subtitle: "Customisable Card Builder", href: "/review-card-generator", category: "Intent" },
      { name: "TripAdvisor Mockup", subtitle: "Hospitality & Stay Reviews", href: "/platform/tripadvisor", category: "Review" },
      { name: "Booking Rating Card", subtitle: "Verified Stay Score UI", href: "/platform/booking", category: "Review" },
      { name: "Apple Pay Receipt UI", subtitle: "iOS Wallet Sheet in GBP", href: "/payment/applepay", category: "Payment" },
      { name: "PayPal Receipt UI", subtitle: "UK Ecommerce Confirmation", href: "/payment/paypal", category: "Payment" },
      { name: "Stripe Payment UI", subtitle: "SaaS Billing Confirmation", href: "/payment/stripe", category: "Payment" },
    ],
    faqs: [
      {
        q: "Why does the UK hub use en-GB instead of en-UK?",
        a: "Google Search hreflang requires ISO 3166-1 alpha-2 country codes, making GB (en-GB) the valid standard code for the United Kingdom.",
      },
      {
        q: "Can UK agencies include ReviewCraft cards in client pitch decks?",
        a: "Yes, provided wireframes are clearly marked as sample UI layouts and replaced with verified customer reviews prior to live launch under CMA rules.",
      },
    ],
  },
  ca: {
    code: "ca",
    hreflang: "en-CA",
    countryName: "Canada",
    flagLabel: "Canada (en-CA)",
    currencyLabel: "CAD (C$)",
    seoTitle: "Review Mockup Generator Canada — AODA Accessibility & UX Hub | ReviewCraft",
    seoDescription:
      "Canadian UI prototyping hub featuring accessible review card builders, CAD Interac payment mockups, AODA/ACA WCAG AA guidance, and Competition Bureau integrity rules.",
    h1: "Canada Review UI Mockup & Accessibility Prototyping Hub",
    intro:
      "Designed for Canadian SaaS teams, digital studios, and UX researchers testing AODA/WCAG-compliant star ratings, bilingual text expansion, and Canadian payment confirmation screens in CAD.",
    regulatorName: "Competition Bureau Canada & AODA / ACA Accessibility Standards",
    regulatorSummary:
      "Canadian consumer rules prohibit deceptive endorsements and hidden material connections, while Ontario AODA and federal ACA mandates require WCAG 2.1 Level AA accessible interfaces.",
    regulatorLink: {
      label: "Read the Canada AODA & WCAG Review Checklist",
      href: "/blog/canada-review-ui-accessibility-aoda-wcag",
    },
    accessibilityStandard: "Ontario AODA & Accessible Canada Act (WCAG 2.1 AA)",
    accessibilityNote:
      "Always pair star ratings with screen-reader ARIA labels and test 25–30% longer French/English translated strings inside card titles so bilingual layouts remain intact.",
    localExamples: [
      {
        city: "Toronto, ON",
        sector: "Enterprise SaaS Design System",
        sampleQuote: "G2 & Custom Testimonial layout testing bilingual role labels and verified badge wrapping.",
      },
      {
        city: "Vancouver, BC",
        sector: "Local Dental & Clinic Site",
        sampleQuote: "Google review mockup checking mobile width containment and photo gallery aspect ratios.",
      },
      {
        city: "Ottawa, ON",
        sector: "Canadian Fintech Prototype",
        sampleQuote: "Interac e-Transfer CAD confirmation mockup used for user onboarding usability studies.",
      },
    ],
    recommendedTemplates: [
      { name: "Interac e-Transfer UI", subtitle: "Canadian Bank Receipt (CAD)", href: "/payment/interac", category: "Payment" },
      { name: "Star Rating Generator", subtitle: "WCAG Contrast Sandbox", href: "/star-rating-component-generator", category: "Intent" },
      { name: "Testimonial Card Builder", subtitle: "Bilingual Quote Testing", href: "/testimonial-card-generator", category: "Intent" },
      { name: "Review UI Testing", subtitle: "Overflow & 390px QA Tool", href: "/review-ui-testing", category: "Intent" },
      { name: "Google Review Mockup", subtitle: "Local Canadian Maps Card", href: "/google-review-mockup", category: "Intent" },
      { name: "Shopify Review Card", subtitle: "DTC Storefront Social Proof", href: "/platform/shopify", category: "Review" },
      { name: "Airbnb Guest Card", subtitle: "Rental Host Review UI", href: "/platform/airbnb", category: "Review" },
      { name: "App Store Mockup", subtitle: "iOS App Feedback Card", href: "/platform/appstore", category: "Review" },
    ],
    faqs: [
      {
        q: "Does ReviewCraft include Canadian CAD payment screens?",
        a: "Yes. Our Interac e-Transfer mockup tool defaults seamlessly to CAD formatting and standard Canadian banking confirmation fields for design prototypes.",
      },
      {
        q: "How can I test bilingual EN/FR string length expansion?",
        a: "Open Review UI Testing and toggle Large Text QA alongside longer custom headlines and body copy to catch wrapping defects before handoff.",
      },
    ],
  },
  au: {
    code: "au",
    hreflang: "en-AU",
    countryName: "Australia",
    flagLabel: "Australia (en-AU)",
    currencyLabel: "AUD (A$)",
    seoTitle: "Review & Payment UI Mockups Australia — Google AU, PayID & Afterpay | ReviewCraft",
    seoDescription:
      "Australian UI prototyping hub featuring Google AU, ProductReview.com.au, hipages, Airtasker, PayID, Afterpay & Zip mockups, plus ACCC integrity and scam-awareness guidance.",
    h1: "Australia Review & Fintech UI Prototyping Hub",
    intro:
      "Dedicated to Australian agencies, tradie directories, ecommerce designers, and fintech teams building AUD mockups for Google AU, ProductReview.com.au, hipages, Afterpay, Zip, and PayID—paired with strict ACCC compliance and Australian PayID anti-scam warnings.",
    regulatorName: "ACCC Consumer Law Rules & PayID Anti-Scam Warning",
    regulatorSummary:
      "The ACCC strictly prohibits fake or misleading reviews, including AI-generated testimonials. Furthermore, fake PayID transfer screenshots are a widespread scam pattern in Australia—every Australian bank rail page carries prominent fraud-prevention warnings.",
    regulatorLink: {
      label: "Read the Australia ACCC Prototyping Guide",
      href: "/blog/australia-accc-fake-review-rules-designers",
    },
    accessibilityStandard: "Australian DDA & Government Digital Service Standard (WCAG 2.1 AA)",
    accessibilityNote:
      "Australian mobile traffic exceeds desktop search on local tradie and marketplace queries; test 390px card wrapping and star contrast before launch.",
    localExamples: [
      {
        city: "Sydney, NSW",
        sector: "Clinic & Tradie Local SEO",
        sampleQuote: "Google AU & hipages cards tailored for Eastern Suburbs dental clinics and licensed sparkies.",
      },
      {
        city: "Melbourne, VIC",
        sector: "Retail Checkout & BNPL UX",
        sampleQuote: "ProductReview.com.au & Afterpay 4-instalment AUD UI mockups for consumer store wireframes.",
      },
      {
        city: "Brisbane, QLD",
        sector: "Marketplace & Hospitality",
        sampleQuote: "Word of Mouth AU and Airtasker cards testing local suburb attribution and task completion badges.",
      },
    ],
    recommendedTemplates: [
      { name: "Google AU Reviews", subtitle: "Localised Sydney/Melbourne Card", href: "/platform/google-au", category: "Review" },
      { name: "ProductReview.com.au", subtitle: "AU Consumer Buyer Card", href: "/platform/productreview", category: "Review" },
      { name: "hipages Tradie Review", subtitle: "Verified Hire & Suburb Card", href: "/platform/hipages", category: "Review" },
      { name: "Airtasker Review Card", subtitle: "Task Completion Rate UI", href: "/platform/airtasker", category: "Review" },
      { name: "PayID Mockup (AU)", subtitle: "NPP Transfer · Anti-Scam Alert", href: "/payment/payid", category: "Payment" },
      { name: "Afterpay Mockup (AU)", subtitle: "4 Interest-Free AUD Payments", href: "/payment/afterpay", category: "Payment" },
      { name: "Zip Pay Mockup (AU)", subtitle: "AU BNPL Order Confirmation", href: "/payment/zip", category: "Payment" },
      { name: "Osko & BPAY (AU)", subtitle: "Faster Bank & Bill Prototypes", href: "/payment/osko", category: "Payment" },
    ],
    faqs: [
      {
        q: "How is the Australia hub different from global English pages?",
        a: "It pairs localised Australian review UIs (Google AU, ProductReview.com.au, hipages, Airtasker, Oneflare, Word of Mouth) and AUD fintech rails (PayID, Afterpay, Zip, Osko, BPAY, Beem) with ACCC regulatory guidance.",
      },
      {
        q: "Why are there prominent warnings on PayID and bank transfer pages?",
        a: "Fake PayID confirmation screenshots are actively abused in Australian marketplace scams. ReviewCraft strictly limits tools to legitimate UX prototyping and anti-scam training.",
      },
    ],
  },
};
