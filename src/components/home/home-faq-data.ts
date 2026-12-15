import { PLATFORM_REGISTRY } from "@/config/platforms";

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQ_DATA: HomeFaqItem[] = [
  {
    question: "What is ReviewCraft?",
    answer:
      "ReviewCraft is an independent, browser-based visual prototyping platform for creating customizable review cards, messaging conversations, social media posts, marketplace layouts, and educational UI mockups.",
  },
  {
    question: "What types of interface mockups can I create?",
    answer:
      "You can build review and rating cards, chat conversations (WhatsApp, Discord, Slack, iMessage, Teams, Telegram), social media posts, e-commerce product reviews, travel and job reviews, plus clearly labeled payment and sample invoice sandboxes.",
  },
  {
    question: "Is ReviewCraft free to use?",
    answer:
      "Yes. Core mockup creation, platform templates, responsive viewport frames, and PNG/JPEG/WebP exports run free in your browser without mandatory sign-up.",
  },
  {
    question: "Which platforms are supported?",
    answer: `ReviewCraft supports ${PLATFORM_REGISTRY.length} platform templates across Google Reviews, Amazon, Trustpilot, Yelp, Airbnb, Shopify, G2, Instagram, X, TikTok, Discord, WhatsApp, Apple App Store, Google Play, and regional platforms.`,
  },
  {
    question: "Do I need to install software?",
    answer:
      "No software, browser extension, or design plugin installation is required to create or export mockups—the entire studio runs inside modern web browsers.",
  },
  {
    question: "Can I customize text, colors and images?",
    answer:
      "Yes. Depending on the selected template, you can edit reviewer names, handles, avatars, star ratings, dates, review headings, body text, attachments, and light or dark appearance themes.",
  },
  {
    question: "Does ReviewCraft support mobile previews?",
    answer:
      "Yes. You can toggle between narrow mobile frames (such as 390px iPhone layouts), tablet frames, and desktop viewports to test responsive wrapping and alignment.",
  },
  {
    question: "What image export formats are available?",
    answer:
      "You can export visual prototypes directly in PNG, JPEG, or WebP formats with clearly marked simulation indicators and optional metadata handling.",
  },
  {
    question: "Can I use ReviewCraft for educational projects?",
    answer:
      "Yes. Educators, students, UI/UX designers, developers, and QA engineers use ReviewCraft for coursework demonstrations, usability testing, wireframe critiques, and design documentation.",
  },
  {
    question: "Can generated examples be published as genuine reviews?",
    answer:
      "No. Generated samples are fictional design assets and must never be posted to live listings or presented as real customer endorsements. Publishing fake reviews is prohibited by platform rules and consumer laws including the US FTC Rule.",
  },
  {
    question: "Are payment and invoice demonstrations valid financial records?",
    answer:
      "No. Payment and invoice templates are UI sandboxes strictly for software testing, fintech design exploration, and education. They include visible simulation banners and hold zero validity as transaction receipts or financial records.",
  },
  {
    question: "Is ReviewCraft affiliated with the supported platforms?",
    answer:
      "No. ReviewCraft is an independent visual prototyping tool and is not affiliated with, endorsed by, sponsored by, or connected to Google, Amazon, Meta, Apple, Trustpilot, or any third-party brand depicted.",
  },
  {
    question: "How does ReviewCraft handle uploaded content?",
    answer:
      "Standard mockup editing, avatars uploaded for preview, and image exports execute client-side inside your browser without uploading your review inputs to our servers. Optional workspace drafts are stored locally in browser storage.",
  },
  {
    question: "How can I request a new platform?",
    answer:
      "Visit our Contact & Support Center, select the Request a Platform topic, and tell us the platform name, category, and intended design or educational workflow.",
  },
  {
    question: "How can I report a technical issue?",
    answer:
      "Go to the Contact page, choose Technical Support or Bug Report, select the affected platform, and share steps to reproduce along with an optional PNG/JPEG/WebP screenshot.",
  },
];
