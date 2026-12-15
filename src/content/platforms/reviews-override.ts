import type { Platform } from "@/types/review";
import type { SeoFaqItem, SeoUseCaseItem } from "@/content/types";
import type { PlatformExampleItem, PlatformHowToStep, PlatformAnatomyPart } from "@/lib/platform-seo-data";

/**
 * Unique, non-templated overrides for ALL Review, Social, E-Commerce, Software,
 * Travel, Entertainment, and Generic platform pages so no two platforms share
 * identical titles, descriptions, useCases, or FAQs (SEO Content Architecture §4-§12).
 */
export interface RichPlatformSeoOverride {
  seoTitle?: string;
  seoDescription?: string;
  h1?: string;
  useCases?: SeoUseCaseItem[];
  howToSteps?: PlatformHowToStep[];
  examples?: PlatformExampleItem[];
  faqs?: SeoFaqItem[];
  anatomyParts?: PlatformAnatomyPart[];
}

export const RICH_PLATFORM_SEO_OVERRIDES: Partial<Record<Platform, RichPlatformSeoOverride>> = {
  // === TOP PRIORITY REVIEW & E-COMMERCE FROM GSC DATA ===
  google: {
    seoTitle: "Google Review UI Mockup & Rating Design Tool | ReviewCraft",
    seoDescription:
      "Design realistic Google Business review card mockups with Local Guide labels, category sub-scores, and owner replies for UI prototypes, decks, and accessibility QA.",
    h1: "Google Review UI Mockup & Rating Design Tool",
    useCases: [
      {
        title: "Local Maps & Search Snippet UI Prototyping",
        description:
          "Test how Google Maps review cards, Local Guide contributor counts, and business owner replies wrap inside 390px mobile drawers and desktop knowledge panels.",
      },
      {
        title: "Accessibility & Star-Contrast Auditing",
        description:
          "Verify contrast ratios of #fbbc04 gold stars paired with dark #202124 and light #ffffff surfaces before shipping custom review widgets.",
      },
      {
        title: "Owner Response Training Workshops",
        description:
          "Demonstrate empathetic customer-support reply formatting alongside 1-star to 5-star scenarios without altering live Google Business Profiles.",
      },
    ],
    faqs: [
      {
        q: "Are Google review mockups safe for UX portfolios and agency decks?",
        a: "Yes, provided every exported card uses fictional reviewer profiles, clearly indicates it is a UI prototype, and is never submitted to live listings.",
      },
      {
        q: "Can I preview Service and Atmosphere sub-ratings?",
        a: "Yes - toggle Single Card or Summary view and adjust the rating slider to inspect how hospitality sub-scores align cleanly.",
      },
      {
        q: "Can I toggle a sample business owner reply?",
        a: "Yes, enabling Verified / Response state previews the indented owner response block directly below the review text.",
      },
    ],
  },

  "google-au": {
    seoTitle: "Australian Business Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype Google Australia localized business review cards with suburb formatting, Australian English copy, and ACCC-compliant mockup disclosures.",
    h1: "Australian Business Review UI Mockup Tool",
    useCases: [
      {
        title: "Australian Hospitality & Trades UI Wireframes",
        description:
          "Test Sydney, Melbourne, and Brisbane suburb strings alongside Local Guide attribution lines cleanly across mobile cards.",
      },
      {
        title: "ACCC-Compliant Prototype Presentations",
        description:
          "Include visible sample disclosures in pitch decks while planning genuine customer feedback collection workflows.",
      },
    ],
    faqs: [
      {
        q: "How does Google Australia differ from the global Google mockup?",
        a: "It localizes default suburb formats, date phrasing, and Australian compliance guidance around ACCC review integrity rules.",
      },
      {
        q: "Can I export desktop and mobile Google AU review layouts?",
        a: "Yes. Switch Screen Mode or open /studio to test across iPhone SE, iPhone 16 Pro, and 1440px desktop viewports.",
      },
    ],
  },

  shopify: {
    seoTitle: "Shopify Product Review & Testimonial UI Design | ReviewCraft",
    seoDescription:
      "Design sample Shopify storefront review cards, variant pills, and media galleries to test Dawn/OS 2.0 theme typography and mobile contrast.",
    h1: "Shopify Product Review & Testimonial UI Design",
    useCases: [
      {
        title: "OS 2.0 Storefront Theme Prototyping",
        description:
          "Preview how product review blocks harmonize with custom Shopify Dawn or Horizon fonts, accent colors, and mobile grid spacing.",
      },
      {
        title: "Photo Review Carousel Wrapping Checks",
        description:
          "Verify uploaded buyer-photo thumbnails stay aligned inside narrow product-page drawers without pushing Add-to-Cart buttons down.",
      },
      {
        title: "DTC Conversion Audit Mockups",
        description:
          "Explore star rating placement near price headers before installing live merchant review apps.",
      },
    ],
    faqs: [
      {
        q: "Can Shopify merchants test dark vs. light review blocks?",
        a: "Yes. You can test storefront review typography, variant badges, and photo grids across desktop and mobile screen widths.",
      },
      {
        q: "Should fictional mockups ever be published on a live Shopify store?",
        a: "No. Live storefronts must only display genuine customer feedback compliant with FTC and ACCC consumer review laws.",
      },
    ],
  },

  fiverr: {
    seoTitle: "Fiverr Service Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype freelance marketplace service evaluation cards with country tags, 5-star ratings, and seller feedback blocks for SaaS and gig-platform UI testing.",
    h1: "Fiverr Service Review UI Mockup Tool",
    useCases: [
      {
        title: "Two-Sided Marketplace UX Design",
        description:
          "Study how freelance marketplaces pair buyer country flags, verified order tags, and seller replies cleanly in one card.",
      },
      {
        title: "Freelance Portfolio Layout Exploration",
        description:
          "Experiment with multi-line client feedback formatting in interface wireframes and case-study prototypes.",
      },
    ],
    faqs: [
      {
        q: "What marketplace elements are editable in the Fiverr template?",
        a: "You can customize client name, country context, star rating, review body, seller response visibility, and helpful counters.",
      },
      {
        q: "Is this connected to any live Fiverr seller profile?",
        a: "No. All data is fictional and processed strictly in your local browser session for design and educational use.",
      },
    ],
  },

  amazon: {
    seoTitle: "Amazon Product Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Design Amazon-style product review layouts featuring orange rating stars, SKU variation lines, buyer photos, and helpful votes for retail UX testing.",
    h1: "Amazon Product Review UI Mockup Tool",
    useCases: [
      {
        title: "Marketplace PDP Review Section Wireframing",
        description:
          "Test how headline summaries, orange star vectors, variation strings (e.g., Color / Size), and photo galleries stack vertically on mobile.",
      },
      {
        title: "Long-Form Feedback Readability QA",
        description:
          "Verify comfortable 1.43 line-height on 14px body text when shoppers write detailed multi-paragraph electronics evaluations.",
      },
    ],
    faqs: [
      {
        q: "Can I attach sample product photos to the Amazon review mockup?",
        a: "Yes. Use the optional Image Upload panel in the form to test square 64px buyer thumbnails directly in the preview.",
      },
      {
        q: "Can I test non-5-star negative or mixed review layouts?",
        a: "Yes - adjust the 1-to-5 star selector to inspect how critical 1-star or 3-star product reviews read visually.",
      },
    ],
  },

  trustpilot: {
    seoTitle: "Trustpilot Review Layout & UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Study Trustpilot emerald star-tile rating components, review titles, and company reply layouts in clearly labeled educational UI prototypes.",
    h1: "Trustpilot Review Layout & UI Mockup Tool",
    useCases: [
      {
        title: "Color-Coded Rating Tile Visualization",
        description:
          "Inspect how 5-tile emerald (#00b67a), amber, and red rating tiles change tone dynamically from 1 star through 5 stars.",
      },
      {
        title: "Customer Success Escalation Mockups",
        description:
          "Show how thoughtful brand responses appear cleanly underneath structured headline and body copy in training decks.",
      },
    ],
    faqs: [
      {
        q: "Do the square rating tiles change color with the star count?",
        a: "Yes - ratings dynamically shift across emerald (4–5), lime (3), orange (2), and red (1) just like modern rating tile systems.",
      },
      {
        q: "Can I display a company response below the review?",
        a: "Yes, incrementing Shares or adding a company note renders an aligned Company Reply card below the review.",
      },
    ],
  },

  yelp: {
    seoTitle: "Yelp Review UI Mockup for Designers | ReviewCraft",
    seoDescription:
      "Explore local business feedback layouts, city/state attribution, rounded red star badges, and photo strip proportions for mobile review apps.",
    h1: "Yelp Review UI Mockup for Designers",
    useCases: [
      {
        title: "Hyperlocal Dining & Services UI Design",
        description:
          "Validate how city/state location subtitles paired with 40px reviewer avatars read on narrow mobile screens.",
      },
      {
        title: "Photo-Rich Neighborhood Feedback Flows",
        description:
          "Test multi-image attachment grids below restaurant or contractor review copy.",
      },
    ],
    faqs: [
      {
        q: "Does the Yelp template support city and state metadata?",
        a: "Yes. Enter any sample city and state label to test location truncation alongside reviewer contribution counts.",
      },
    ],
  },

  // === SOCIAL PLATFORMS (SECTION 5 & 9) ===
  facebook: {
    seoTitle: "Facebook Post & Comment UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype Facebook timeline posts, Page recommendations, and nested comment layouts with crisp reaction pills for social UX design and decks.",
    h1: "Facebook Post & Comment UI Mockup Tool",
    useCases: [
      {
        title: "Social Ad & Organic Feed Creative Previews",
        description:
          "Preview ad copy length, multi-line truncation, and reaction counters before exporting creative assets into client presentations.",
      },
      {
        title: "Switch Between Post Mode and Recommendation Mode",
        description:
          "Test full-width Page posts alongside compact grey pill comments and reaction stacks.",
      },
    ],
    faqs: [
      {
        q: "Can I switch between Facebook feed posts and comment/review style?",
        a: "Yes. Toggle Facebook Content Type between Post and Review mode in the editor panel.",
      },
    ],
  },

  instagram: {
    seoTitle: "Instagram Post Mockup & Feed Design Tool | ReviewCraft",
    seoDescription:
      "Explore image-first social layouts, captions, carousels, and Instagram comment threads for creative reviews, agency decks, and UI prototyping.",
    h1: "Instagram Post Mockup & Feed Design Tool",
    useCases: [
      {
        title: "Creator Caption & Hashtag Spacing QA",
        description:
          "Measure how multi-line captions and hashtags fold cleanly beneath square/portrait photography frames.",
      },
      {
        title: "Comment Thread Typography Audits",
        description:
          "Switch to comment view when no media photo is attached to inspect crisp handle-plus-reply alignment.",
      },
    ],
    faqs: [
      {
        q: "What happens if I don't attach a photo in Instagram Post mode?",
        a: "It cleanly presents Instagram's native Comment Thread mode, or you can upload any sample image to switch into full Feed Post view.",
      },
    ],
  },

  twitter: {
    seoTitle: "X Post Mockup & Social UI Design Tool | ReviewCraft",
    seoDescription:
      "Design clean X / Twitter post layouts with 15px body typography, verified badges, media embeds, and dark OLED surfaces for social UI prototyping.",
    h1: "X Post Mockup & Social UI Design Tool",
    useCases: [
      {
        title: "Microblogging Typography & Character Budget QA",
        description:
          "Audit 280-character post wrapping, @handle truncation, and timestamp separators across 375px and desktop frames.",
      },
      {
        title: "Dark-Surface Contrast Verification",
        description:
          "Inspect hairline #2f3336 borders and secondary metrics (#71767b) cleanly inside pure #000000 post cards.",
      },
    ],
    faqs: [
      {
        q: "Does this X mockup follow current 15px feed proportions?",
        a: "Yes. Typography tokens match realistic X mobile and web post hierarchy (15px body copy, 40px avatar, compact action row).",
      },
    ],
  },

  tiktok: {
    seoTitle: "TikTok UI Mockup for Vertical Video Design | ReviewCraft",
    seoDescription:
      "Prototype vertical creator UI overlays, bottom caption safe-zones, and interactive comment drawers for short-form video interfaces.",
    h1: "TikTok UI Mockup for Vertical Video Design",
    useCases: [
      {
        title: "Vertical Safe-Zone Overlay Planning",
        description:
          "Prevent key subtitles or CTA graphics from colliding with right-side engagement rails and bottom music tickers.",
      },
      {
        title: "Comment Drawer Copy Testing",
        description:
          "Test concise conversational comment hierarchy over 9:16 mobile viewports.",
      },
    ],
    faqs: [
      {
        q: "Why are right-rail safe zones important in TikTok mockups?",
        a: "Placing crucial UI elements too close to the right or bottom edges causes overlap with like, comment, share, and audio icons on real phones.",
      },
    ],
  },

  youtube: {
    seoTitle: "YouTube Comment & Video UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Design sample YouTube comment threads featuring creator heart indicators, @handle tags, and pinned reply spacing for video app UI tests.",
    h1: "YouTube Comment & Video UI Mockup Tool",
    useCases: [
      {
        title: "Creator Heart & Pinned Comment Hierarchy",
        description:
          "Prototype how pinned creator endorsements and nested reply counts read below desktop and mobile video players.",
      },
    ],
    faqs: [
      {
        q: "Does it support YouTube's newer @handle format?",
        a: "Yes, handles display cleanly alongside relative dates and upvote counters.",
      },
    ],
  },

  reddit: {
    seoTitle: "Reddit Post & Discussion UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype community post cards, subreddit headers, upvote pills, and nested discussion metadata cleanly across desktop and mobile breakpoints.",
    h1: "Reddit Post & Discussion UI Mockup Tool",
    useCases: [
      {
        title: "Forum & Community Card Anatomy",
        description:
          "Evaluate subreddit attribution, compact `u/` author lines, and pill-shaped upvote/comment footers.",
      },
      {
        title: "Long-Title Line-Wrap Testing",
        description:
          "Inspect 17px bold post titles across 360px phones and desktop widths without awkward orphan lines.",
      },
    ],
    faqs: [
      {
        q: "Are Reddit karma/upvote numbers customizable?",
        a: "Yes - adjust the Likes input to test automatic 1.2k compact number formatting inside the pill footer.",
      },
    ],
  },

  discord: {
    seoTitle: "Discord Community UI Design Tool | ReviewCraft",
    seoDescription:
      "Explore Discord channel header navigation, dark slate (#313338) typography, APP/BOT pills, and emoji reaction bars in live UI prototypes.",
    h1: "Discord Community UI Design Tool",
    useCases: [
      {
        title: "Channel Feedback & Announcement Card Design",
        description:
          "Preview how `#channel-name` headers paired with role badges and emoji counters read in Discord communities.",
      },
    ],
    faqs: [
      {
        q: "Need a multi-turn DM conversation instead of a single channel card?",
        a: "Visit our dedicated Discord Chat Mockup Tool at /chat/discord for full back-and-forth messaging threads.",
      },
    ],
  },

  linkedin: {
    seoTitle: "LinkedIn Post Mockup for Professional Design | ReviewCraft",
    seoDescription:
      "Prototype B2B LinkedIn feed posts, executive thought-leadership cards, and professional recommendation mockups cleanly for decks and UI testing.",
    h1: "LinkedIn Post Mockup for Professional Design",
    useCases: [
      {
        title: "Executive Thought-Leadership Draft Previews",
        description:
          "Test where 'see more' folds occur on long B2B posts before publishing company announcements.",
      },
      {
        title: "Enterprise Social Card Prototyping",
        description:
          "Validate role headlines paired with corporate avatars in SaaS marketing wireframes.",
      },
    ],
    faqs: [
      {
        q: "Can I preview long multi-paragraph LinkedIn updates?",
        a: "Yes - paste sample B2B copy up to 500 characters or select Long Text QA to check line density.",
      },
    ],
  },

  // === BUSINESS, SOFTWARE, TRAVEL, ENTERTAINMENT ===
  bbb: {
    seoTitle: "BBB Business Feedback UI Design Tool | ReviewCraft",
    seoDescription:
      "Prototype structured Better Business Bureau letter-grade headers and customer feedback rows cleanly for consumer trust UI education.",
    h1: "BBB Business Feedback UI Design Tool",
  },
  consumerreports: {
    seoTitle: "Product Evaluation UI & Comparison Mockup | ReviewCraft",
    seoDescription:
      "Design illustrative product scoring tables and research-style consumer evaluation cards cleanly in your browser.",
    h1: "Product Evaluation UI & Comparison Mockup",
  },
  angi: {
    seoTitle: "Home Services Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Explore service-provider evaluation cards showing project grades, service categories, and cost transparency layouts.",
    h1: "Home Services Review UI Mockup Tool",
  },
  productreview: {
    seoTitle: "Australian Product Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype ProductReview.com.au-inspired consumer evaluation layouts with Australian English copy and clear simulation disclosures.",
    h1: "Australian Product Review UI Mockup Tool",
  },
  g2: {
    seoTitle: "G2 Software Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Design structured B2B SaaS evaluation cards with Likes/Dislikes blocks, company-size tags, and leader badges cleanly.",
    h1: "G2 Software Review UI Mockup Tool",
  },
  capterra: {
    seoTitle: "Capterra Software Evaluation UI Mockup | ReviewCraft",
    seoDescription:
      "Prototype software comparison and feature-rating layouts (Ease of Use, Customer Service) for SaaS UI engineering.",
    h1: "Capterra Software Evaluation UI Mockup",
  },
  clutch: {
    seoTitle: "Clutch Agency Review UI Design Tool | ReviewCraft",
    seoDescription:
      "Explore structured B2B agency evaluation cards showing budget size, hourly rates, and project outcomes cleanly.",
    h1: "Clutch Agency Review UI Design Tool",
  },
  airbnb: {
    seoTitle: "Airbnb Guest Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Design clean hospitality guest review cards featuring tenure subtitles, 5-star icons, and collapsible Read More truncation.",
    h1: "Airbnb Guest Review UI Mockup Tool",
    useCases: [
      {
        title: "Collapsible 'Show More' Review Truncation QA",
        description:
          "Test 3-line CSS clamping and expandable toggle buttons directly inside responsive 390px mobile guest cards.",
      },
      {
        title: "Travel & Marketplace Design Systems",
        description:
          "Compare circular guest avatar pairing, compact star bars, and clean whitespace proportions.",
      },
    ],
    faqs: [
      {
        q: "Does the Airbnb review mockup include collapsible text truncation?",
        a: "Yes - long sample reviews fold gracefully at 3 lines with a functional 'Show more / Show less' toggle.",
      },
    ],
  },
  booking: {
    seoTitle: "Hotel Review UI Mockup & Rating Design | ReviewCraft",
    seoDescription:
      "Explore Booking.com-inspired /10 score badges, Positive/Negative comparison rows, and guest stay metadata cleanly.",
    h1: "Hotel Review UI Mockup & Rating Design",
  },
  tripadvisor: {
    seoTitle: "Travel Review UI Mockup & Design Tool | ReviewCraft",
    seoDescription:
      "Prototype TripAdvisor-inspired emerald bubble ratings, trip-month metadata, and traveler photo galleries cleanly.",
    h1: "Travel Review UI Mockup & Design Tool",
    faqs: [
      {
        q: "Why does TripAdvisor use circles instead of stars?",
        a: "Its distinct 5-bubble emerald glyph makes travel rating bars immediately recognizable at compact thumbnail sizes.",
      },
    ],
  },
  imdb: {
    seoTitle: "IMDb Movie Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Design /10 entertainment critique cards, spoiler warning tags, and film review typography cleanly for media UI specs.",
    h1: "IMDb Movie Review UI Mockup Tool",
    faqs: [
      {
        q: "Does IMDb scale support /10 ratings from the 1–5 slider?",
        a: "Yes, our IMDb card renders a clean out-of-10 gold star score header aligned with crisp serif/sans review typography.",
      },
    ],
  },
  steam: {
    seoTitle: "Steam Game Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype Steam store Recommended / Not Recommended review blocks with hours-on-record lines and responsive mobile stacking.",
    h1: "Steam Game Review UI Mockup Tool",
    useCases: [
      {
        title: "Binary Recommendation UX Patterns",
        description:
          "Compare binary Recommended vs. Not Recommended thumbs indicators against traditional 5-star systems in UX research.",
      },
      {
        title: "Playtime Metadata Wrapping",
        description:
          "Inspect how 'hrs on record' and 'hrs at review time' wrap cleanly on mobile viewports.",
      },
    ],
    faqs: [
      {
        q: "How do I toggle Recommended vs Not Recommended on Steam?",
        a: "Ratings 3 stars and above display Steam's blue Recommended thumb; 1–2 stars switch to Not Recommended.",
      },
    ],
  },
  appstore: {
    seoTitle: "App Store Review UI Mockup for iOS Design | ReviewCraft",
    seoDescription:
      "Prototype iOS App Store editorial and classic review cards with developer response blocks adhering to Apple HIG proportions.",
    h1: "App Store Review UI Mockup for iOS Design",
  },
  playstore: {
    seoTitle: "Google Play Review UI Mockup for Android | ReviewCraft",
    seoDescription:
      "Explore Material 3 Google Play review cards featuring helpful vote pills and compact mobile typography.",
    h1: "Google Play Review UI Mockup for Android",
  },
  ebay: {
    seoTitle: "eBay Seller Feedback UI Design Tool | ReviewCraft",
    seoDescription:
      "Prototype structured eBay positive/neutral buyer feedback rows with item summary tags for marketplace design testing.",
    h1: "eBay Seller Feedback UI Design Tool",
  },
  walmart: {
    seoTitle: "Walmart Product Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Explore omnichannel retail product review cards and rating summary bars cleanly inside browser mockups.",
    h1: "Walmart Product Review UI Mockup Tool",
  },
  etsy: {
    seoTitle: "Etsy Shop Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Prototype warm handmade-marketplace shop review cards with photo thumbnails and maker reply sections.",
    h1: "Etsy Shop Review UI Mockup Tool",
  },
  bestbuy: {
    seoTitle: "Electronics Product Review UI Mockup | ReviewCraft",
    seoDescription:
      "Prototype Best Buy-style electronics customer evaluations featuring pros/cons tags and crisp rating summaries.",
    h1: "Electronics Product Review UI Mockup",
  },
  aliexpress: {
    seoTitle: "AliExpress Product Review UI Design Tool | ReviewCraft",
    seoDescription:
      "Explore cross-border SKU variation chips and buyer photo gallery wrapping in compact marketplace review cards.",
    h1: "AliExpress Product Review UI Design Tool",
  },
  alibaba: {
    seoTitle: "Alibaba Supplier Feedback UI Mockup | ReviewCraft",
    seoDescription:
      "Prototype B2B wholesale supplier evaluation cards cleanly with country attribution and order metadata.",
    h1: "Alibaba Supplier Feedback UI Mockup",
  },
  flipkart: {
    seoTitle: "Flipkart Product Review UI Mockup Tool | ReviewCraft",
    seoDescription:
      "Design mobile-first Indian e-commerce review pills with green rating badges and upvote counters.",
    h1: "Flipkart Product Review UI Mockup Tool",
  },
  daraz: {
    seoTitle: "Daraz Marketplace Review UI Mockup | ReviewCraft",
    seoDescription:
      "Prototype responsive marketplace feedback cards with orange stars and SKU spec labels cleanly.",
    h1: "Daraz Marketplace Review UI Mockup",
  },
  taobao: {
    seoTitle: "Taobao Marketplace UI Design Mockup | ReviewCraft",
    seoDescription:
      "Explore multilingual and CJK marketplace buyer feedback card proportions cleanly in your browser.",
    h1: "Taobao Marketplace UI Design Mockup",
  },
  jd: {
    seoTitle: "JD Marketplace Review UI Design Tool | ReviewCraft",
    seoDescription:
      "Design electronics and retail buyer feedback layouts featuring crimson stars and model specification tags.",
    h1: "JD Marketplace Review UI Design Tool",
  },
  testimonial: {
    seoTitle: "Testimonial UI Mockup & Component Designer | ReviewCraft",
    seoDescription:
      "Design clean SaaS customer quote cards and social-proof grids for landing page wireframes and design systems.",
    h1: "Testimonial UI Mockup & Component Designer",
  },
  ecommerce: {
    seoTitle: "E-commerce Review UI Design Tool | ReviewCraft",
    seoDescription:
      "Prototype neutral e-commerce product review components for React and Tailwind UI design systems cleanly.",
    h1: "E-commerce Review UI Design Tool",
  },
  generic5star: {
    seoTitle: "Five-Star Rating UI Testing Template | ReviewCraft",
    seoDescription:
      "Minimalist 5-star positive review UI template designed for design system QA, Figma specs, and landing page testing.",
    h1: "Five-Star Rating UI Testing Template",
  },
  generic1star: {
    seoTitle: "One-Star Rating UI Testing Template | ReviewCraft",
    seoDescription:
      "Edge-case 1-star negative feedback UI template for testing contrast, empathetic response blocks, and truncation in product QA.",
    h1: "One-Star Rating UI Testing Template",
  },
};
