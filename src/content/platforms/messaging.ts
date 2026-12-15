import type { ChatPlatform } from "@/types/chat";
import type { SeoPlatformContent } from "@/content/types";

const LAST_REVIEWED = "2026-12-15";

export const MESSAGING_SEO_CONTENT: Record<ChatPlatform, SeoPlatformContent> = {
  discord: {
    name: "Discord Chat Mockup Tool",
    slug: "discord",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/discord",
    seoTitle: "Discord Chat Mockup Tool for UI Design | ReviewCraft",
    metaDescription:
      "Design fictional Discord direct-message and channel UI layouts for bot onboarding flows, UX specs, and dark-mode accessibility testing in your browser.",
    h1: "Discord Chat Mockup Tool for UI Design",
    heroDescription:
      "Create fictional Discord-style conversation layouts for interface prototypes, community onboarding specs, and software testing.",
    primaryTopic: "Community & DM Interface Architecture",
    secondaryTopics: ["Dark Slate Contrast", "Grouped Author Messages", "Synthetic QA Data"],
    platformIntro: [
      "Discord's conversation UI differs sharply from bubble-first consumer messengers: it relies on flat chronological message groups aligned along a single left rail, role-colored usernames, inline markdown, and compact emoji reaction pills.",
      "ReviewCraft lets UI/UX engineers, bot creators, and technical writers test how Discord direct-message flows and onboarding scripts read across mobile and desktop viewports using clearly labeled fictional data - without spinning up staging servers or touching live community workspaces.",
    ],
    howToSteps: [
      {
        name: "Set Participant Profile & Status",
        text: "Enter a fictional handle or bot display name, upload or generate a sample avatar, and configure an online/idle presence subtitle.",
      },
      {
        name: "Compose Grouped Turns & Replies",
        text: "Add alternating incoming and outgoing messages, inline reply quotes, emoji reaction pills, or image attachment URLs.",
      },
      {
        name: "Check Dark & Light Surface Contrast",
        text: "Switch between Discord's signature #313338 dark slate canvas and light mode to audit text legibility across WCAG AA thresholds.",
      },
      {
        name: "Export Logical Canvas Assets",
        text: "Download sharp PNG, WebP, or PDF frames directly for Jira design handoffs, bot documentation, or classroom slides.",
      },
    ],
    features: [
      "Flat left-aligned message stream with compact vertical rhythm",
      "Role-colored sender handles pairing with Blurple (#5865f2) highlights",
      "Inline reply quote previews and compact reaction pills",
      "Dark slate (#313338) and crisp light surface presets",
      "Uniform logical viewport scaling across mobile and desktop widths",
    ],
    useCases: [
      {
        title: "Slash-Command & Bot Onboarding Flows",
        description:
          "Document how interactive embeds, welcome DMs, and support tickets unfold visually before deploying Node.js or Python bot handlers.",
      },
      {
        title: "Moderation Policy & Safety Playbooks",
        description:
          "Train community moderators using risk-free fictional escalation conversations rather than screenshots containing real member usernames.",
      },
      {
        title: "Dark-Mode Typography & Line-Length QA",
        description:
          "Validate how code snippets, mentions, and multi-paragraph replies wrap inside narrow 375px mobile panes.",
      },
    ],
    examples: [
      {
        title: "Support Bot Triage Sample",
        label: "Fictional Sample",
        context: "Bot Onboarding UI",
        lines: [
          "TriageHelper: Please choose an issue category (#design-qa or #api-keys).",
          "Alex Morgan: Selecting #design-qa - testing webhook retry delay.",
        ],
        note: "Illustrates dark-mode message density for developer docs.",
      },
      {
        title: "Design Critique Reply Chain",
        label: "Fictional Sample",
        context: "Reply Preview Layout",
        lines: [
          "Priya Patel: Replying to Token Spec v2 - adjusted body scale to 15px.",
          "Jordan Lee: 👍 3  🚀 2",
        ],
        note: "Tests left-border reply indicator and emoji reaction pill wrapping.",
      },
      {
        title: "Accessibility Stress Sample",
        label: "Fictional Sample",
        context: "Narrow 360px Breakpoint",
        lines: [
          "long_contributor_handle_qa: Testing unbroken URLs and emoji clusters on Android compact screens.",
        ],
        note: "Verifies overflow-wrap prevents horizontal page shifting.",
      },
    ],
    educationalSection: {
      heading: "Designing Scannable Channel & DM Streams on Dark Surfaces",
      paragraphs: [
        "Unlike iMessage or WhatsApp where spatial alignment (left vs. right bubbles) separates speakers, Discord uses persistent left-edge avatars paired with clear baseline timestamps and weight contrast so high-velocity multi-person threads remain effortless to scan.",
        "When designing Discord-inspired interfaces or testing bots, keep line lengths balanced, preserve at least 4.5:1 contrast between primary copy (#dbdee1) and dark slate backgrounds (#313338), and sanitize every user handle in test suites to synthetic fixtures.",
      ],
      table: {
        caption: "Discord DM & Channel UI Token Comparison",
        headers: ["Element", "Recommended Proportion", "Accessibility Note"],
        rows: [
          ["Surface Canvas", "#313338 Dark Slate / #ffffff Light", "Avoid pure #000000 to reduce halation with white type"],
          ["Avatar Container", "38px–40px Circular Crop", "Pair with crisp initials fallback when image is absent"],
          ["Body Copy", "15px–16px Regular, 1.375 line-height", "Supports rapid vertical scanning across long threads"],
          ["Interactive Accent", "#5865f2 Blurple", "Reserve for primary links, mentions, and active indicators"],
        ],
      },
      guidanceTitle: "Synthetic Data & Ethical Usage in Discord Prototypes",
      guidancePoints: [
        "Always use invented usernames and fictional channel IDs in public case studies or documentation.",
        "Never generate fake Discord screenshots to fabricate rule violations or misattribute statements to real users.",
      ],
    },
    relatedPlatforms: [
      { name: "Telegram Chat Mockup Tool", href: "/chat/telegram", summary: "Adaptive bubble groups and voice note waves" },
      { name: "Discord Server UI Template", href: "/platform/discord", summary: "Channel post layout with thread metadata" },
      { name: "iMessage Conversation Mockup", href: "/chat/imessage", summary: "iOS bubble geometry and safe-area testing" },
    ],
    relatedArticles: [
      {
        name: "How to Design a Mobile Chat Interface",
        href: "/guides/how-to-design-a-mobile-chat-interface",
        summary: "Bubble grouping, composer ergonomics, and safe-area hierarchy.",
      },
      {
        name: "How to Test Messaging Interfaces with Sample Data",
        href: "/guides/how-to-test-messaging-interfaces-with-sample-data",
        summary: "Deterministic fixture strategies for chat apps and QA teams.",
      },
    ],
    faqs: [
      {
        q: "Can I preview Discord's dark slate UI alongside light mode?",
        a: "Yes. Toggle between Dark and Light modes directly in the form panel to compare typography contrast and reaction pill styling.",
      },
      {
        q: "Does ReviewCraft store any message text I type into the Discord mockup?",
        a: "No. Everything runs locally inside your browser session and is discarded when you refresh or leave the page.",
      },
      {
        q: "Are generated Discord chat exports safe for developer documentation?",
        a: "Yes, provided you use fictional handles and clearly identify screenshots as simulated UI examples rather than genuine member logs.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },

  messenger: {
    name: "Messenger Chat Mockup & UI Preview Tool",
    slug: "messenger",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/messenger",
    seoTitle: "Messenger Chat Mockup & UI Preview Tool | ReviewCraft",
    metaDescription:
      "Build Messenger-style conversation UI prototypes with grouped pill bubbles, active status rings, and light/dark themes for product specs and UX decks.",
    h1: "Messenger Chat Mockup & UI Preview Tool",
    heroDescription:
      "Design sample messaging conversations with customizable pill bubbles, light/dark themes, and media slots for presentations and interface testing.",
    primaryTopic: "Consumer Messenger Bubble Patterns",
    secondaryTopics: ["Consecutive Turn Radius", "Active Presence Rings", "Export Fidelity"],
    platformIntro: [
      "Facebook Messenger popularized rounded pill bubbles with dynamic corner grouping: consecutive messages from the same sender tighten their inner corner radius from 18px down to 6px so visually related turns cluster together seamlessly.",
      "This interactive prototype helps UX researchers, conversational bot designers, and product teams evaluate reply flows, media attachments, and presence dots without exposing private customer threads.",
    ],
    howToSteps: [
      {
        name: "Configure Contact & Active Indicator",
        text: "Set a sample contact name, avatar image, and active status label in the left editor form.",
      },
      {
        name: "Add Consecutive Message Turns",
        text: "Stack multiple consecutive turns from the same speaker to inspect how bubble corner radius grouping behaves automatically.",
      },
      {
        name: "Test Reactions & Media Cards",
        text: "Attach sample product thumbnails, emoji reaction pills, or audio durations to mirror realistic e-commerce customer support flows.",
      },
      {
        name: "Export Clean Prototype Assets",
        text: "Download high-resolution PNG, JPEG, WebP, or PDF mockups for Figma wireframes or product review slides.",
      },
    ],
    features: [
      "Dynamic grouped corner radii between consecutive same-sender turns",
      "Green online presence dot nested cleanly at the avatar's lower right",
      "High-contrast #0084ff outgoing bubbles paired with neutral incoming surfaces",
      "Dark and light surface support for cross-theme testing",
    ],
    useCases: [
      {
        title: "Automated Customer Support Scripts",
        description:
          "Prototype order-tracking replies and automated FAQ handoffs for Shopify or SaaS support bots.",
      },
      {
        title: "Conversational UX Copy Editing",
        description:
          "Measure line breaks and character budgets when writing transactional onboarding messages.",
      },
      {
        title: "Classroom & Usability Test Scenarios",
        description:
          "Give usability test participants realistic simulated inbox prompts without relying on personal accounts.",
      },
    ],
    examples: [
      {
        title: "Order Status Conversational Bot",
        label: "Fictional Sample",
        context: "Retail Support Prototype",
        lines: [
          "Northwind Support: Your demo shipment #N-204 is scheduled for Thursday.",
          "Chris Taylor: Can I update the drop-off note?",
        ],
        note: "Evaluates concise transactional replies on 390px viewports.",
      },
      {
        title: "Consecutive Turn Grouping",
        label: "Fictional Sample",
        context: "Bubble Radius QA",
        lines: [
          "Jordan: First quick note",
          "Jordan: Second line grouped tightly underneath",
        ],
        note: "Shows 6px inner radius tightening between stacked messages.",
      },
      {
        title: "Reaction Overlay Alignment",
        label: "Fictional Sample",
        context: "Micro-Interaction Check",
        lines: [
          "Maya: Prototype review starts in 10 minutes!",
          "Alex: 👍",
        ],
        note: "Tests bottom-corner reaction badge overlap margin.",
      },
    ],
    educationalSection: {
      heading: "How Consecutive Bubble Grouping Improves Conversation Scannability",
      paragraphs: [
        "When users read fast-paced chat threads, visual noise drops dramatically when adjacent messages from the same participant merge into one cohesive visual block with tighter vertical gap (2px vs. 8px between speakers).",
        "Keep bubble width capped near 75–78% of the screen width so eyes can scan alternating speaker turns effortlessly without losing conversational rhythm.",
      ],
      table: {
        caption: "Messenger UI Spacing & Proportion Reference",
        headers: ["UI Token", "Target Scale", "UX Rationale"],
        rows: [
          ["Header Height", "54px logical", "Accommodates 36px avatar + two-line status text cleanly"],
          ["Bubble Max Width", "78%", "Preserves unmistakable left/right speaker separation"],
          ["Grouped Gap", "2px–3px", "Signals single uninterrupted turn before speaker switch"],
        ],
      },
      guidanceTitle: "Privacy & Ethical Prototype Practice",
      guidancePoints: [
        "Label all exported mockups clearly when included in marketing or instructional slide decks.",
        "Avoid using names or profile photos of private individuals without permission.",
      ],
    },
    relatedPlatforms: [
      { name: "Instagram DM Mockup Tool", href: "/chat/instagram", summary: "Gradient-accent mobile DM interface" },
      { name: "WhatsApp Chat Mockup Tool", href: "/chat/whatsapp", summary: "Tick status indicators and wallpaper canvas" },
      { name: "Facebook Post & Review UI", href: "/platform/facebook", summary: "Feed cards and reaction summaries" },
    ],
    relatedArticles: [
      {
        name: "How to Design a Mobile Chat Interface",
        href: "/guides/how-to-design-a-mobile-chat-interface",
        summary: "Architectural patterns for headers, bubbles, and composers.",
      },
      {
        name: "Mobile UI Dimensions for iOS and Android",
        href: "/guides/mobile-ui-dimensions-for-ios-and-android",
        summary: "Logical viewport sizing and safe-area reference across 13 screens.",
      },
    ],
    faqs: [
      {
        q: "Does this Messenger mockup tool support dark mode?",
        a: "Yes. Switch the theme selector to Dark to preview how white text reads inside high-contrast Messenger bubbles over dark surfaces.",
      },
      {
        q: "Can I group multiple messages from the same person?",
        a: "Yes. Adding consecutive messages from the same sender automatically tightens vertical spacing and bubble corner rounding.",
      },
      {
        q: "Is an account required to export Messenger screenshots?",
        a: "No sign-up or installation is needed; you can export directly in PNG, WebP, JPG, or PDF.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },

  instagram: {
    name: "Instagram DM Mockup for UI Prototyping",
    slug: "instagram",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/instagram",
    seoTitle: "Instagram DM Mockup for UI Prototyping | ReviewCraft",
    metaDescription:
      "Design Instagram direct-message interface prototypes with crisp dark/light themes, audio wave notes, and media previews for creator tools and UX testing.",
    h1: "Instagram DM Mockup for UI Prototyping",
    heroDescription:
      "Design sample direct-message interfaces for mobile application testing, creator workflow specs, and responsive typography audits.",
    primaryTopic: "Creator Inbox & Mobile DM Design",
    secondaryTopics: ["Gradient Accent Bubbles", "Minimal Header Navigation", "Dark Mode Contrast"],
    platformIntro: [
      "Instagram Direct pairs high-contrast dark (#000000) and stark white surfaces with generous pill corner rounding (20px) so visual attachments, story replies, and creator customer inquiries remain clean inside compact mobile viewports.",
      "Teams building creator-economy SaaS dashboards, social inbox aggregators, or mobile messaging SDKs can validate message truncation, media thumbnails, and audio note durations cleanly in minutes.",
    ],
    howToSteps: [
      {
        name: "Choose Light or OLED Dark Surface",
        text: "Toggle dark mode to evaluate Instagram's #000000 canvas paired with vibrant indigo-purple outgoing bubbles.",
      },
      {
        name: "Edit Creator Handle & Message Stack",
        text: "Enter sample handles, delivery timestamps, voice-note durations, and brief replies.",
      },
      {
        name: "Attach Sample Square or Portrait Media",
        text: "Paste or upload sample product photos to confirm caption contrast and aspect-ratio containment.",
      },
      {
        name: "Export Multi-Resolution Assets",
        text: "Download PNG or WebP images ready for Figma mockups, pitch decks, or QA regression folders.",
      },
    ],
    features: [
      "Full-bleed 20px rounded DM bubbles in light and OLED dark themes",
      "Audio message waveform bar and media attachment support",
      "Compact iOS chevron navigation header with video & audio icons",
      "Real-time preview updates without page reloads",
    ],
    useCases: [
      {
        title: "Creator Commerce & Shop Inbox UX",
        description:
          "Design automated DM product-link replies and inventory alerts before wiring webhook automations.",
      },
      {
        title: "Social Media Inbox Aggregators",
        description:
          "Prototype unified multi-channel inbox views showing realistic Instagram DM conversation structures.",
      },
      {
        title: "Brand Safety & Crisis Training",
        description:
          "Demonstrate compliant customer-service response workflows using sanitized fictional buyer messages.",
      },
    ],
    examples: [
      {
        title: "Creator Collab Inquiry",
        label: "Fictional Sample",
        context: "Dark Mode DM Layout",
        lines: [
          "studio.north: Love your recent lighting series - open for a Q1 brief?",
          "maya.renders: Thanks! Send over the timeline doc.",
        ],
        note: "Tests legibility on #000000 OLED surfaces.",
      },
      {
        title: "Voice Note Duration Row",
        label: "Fictional Sample",
        context: "Audio Component Check",
        lines: [
          "Voice Sample (0:18)",
          "maya.renders: Sounds good, let's lock Friday.",
        ],
        note: "Verifies horizontal alignment between waveform bars and timestamp.",
      },
      {
        title: "Support Image Preview",
        label: "Fictional Sample",
        context: "Media Containment",
        lines: [
          "Customer: Checking frame alignment on dark card.",
        ],
        note: "Ensures attached images do not push the composer off-screen.",
      },
    ],
    educationalSection: {
      heading: "Typography and Contrast Considerations on Pure Black Surfaces",
      paragraphs: [
        "Instagram's dark mode sits closer to pure black (#000000) with dark gray secondary bubbles (#262626), creating maximum contrast for attached photography while demanding careful secondary-text contrast for timestamps.",
        "Notice how keeping secondary timestamps at #a8a8a8 preserves readability without competing against white body copy inside message pills.",
      ],
      table: {
        caption: "Instagram DM Theme Contrast Pairs",
        headers: ["Token Role", "Light Mode", "Dark Mode"],
        rows: [
          ["Canvas Background", "#ffffff", "#000000"],
          ["Incoming Bubble", "#efefef", "#262626"],
          ["Outgoing Accent", "#3797f0", "#6d3bff"],
          ["Secondary Timestamp", "#737373", "#a8a8a8"],
        ],
      },
      guidanceTitle: "Design Responsibility & Labeling",
      guidancePoints: [
        "Never use simulated Instagram DMs to impersonate public creators or manufacture fake endorsements.",
        "Keep product media in mockups restricted to licensed or placeholder graphics.",
      ],
    },
    relatedPlatforms: [
      { name: "Instagram Post Mockup Tool", href: "/platform/instagram", summary: "Feed post & comment layout prototype" },
      { name: "Messenger Chat Mockup Tool", href: "/chat/messenger", summary: "Grouped bubbles and presence indicators" },
      { name: "X Direct Message Mockup", href: "/chat/twitter", summary: "Minimal monochrome DM conversation UI" },
    ],
    relatedArticles: [
      {
        name: "How to Create Social Media Mockups for Presentations",
        href: "/guides/how-to-create-social-media-mockups-for-presentations",
        summary: "Slide sizing, aspect ratios, and clean visual disclosure.",
      },
      {
        name: "PNG vs JPEG vs WebP for UI Screenshots",
        href: "/guides/png-vs-jpeg-vs-webp-for-ui-screenshots",
        summary: "Selecting lossless formats for crisp interface typography.",
      },
    ],
    faqs: [
      {
        q: "Can I prototype both Instagram DM and Instagram feed posts here?",
        a: "Yes. This page focuses on direct-message UI conversations, while our companion Instagram Post page covers feed cards and comment threads.",
      },
      {
        q: "Can I export high-DPI screenshots for mobile decks?",
        a: "Yes. Downloads render at clean logical pixel density in PNG, WebP, JPG, or PDF.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },

  whatsapp: {
    name: "WhatsApp Chat Mockup Tool",
    slug: "whatsapp",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/whatsapp",
    seoTitle: "WhatsApp Chat Mockup Tool for Designers | ReviewCraft",
    metaDescription:
      "Design WhatsApp-style conversation UI layouts with read ticks, date separators, reply quotes, and light/dark wallpapers for UX demos and QA.",
    h1: "WhatsApp Chat Mockup Tool for Designers",
    heroDescription:
      "Explore mobile conversation layouts and create fictional messaging examples with reply quotes, read ticks, and light/dark themes for educational and design projects.",
    primaryTopic: "Global Mobile Messaging Layout",
    secondaryTopics: ["Double-Check Read Ticks", "Wallpaper Contrast", "Reply Quotes"],
    platformIntro: [
      "WhatsApp blends warm parchment light backgrounds (#efeae2) and soft mint outgoing bubbles (#d9fdd3) with deep teal dark surfaces (#0b141a / #005c4b), paired with compact timestamps and double-check delivery ticks inside each bubble.",
      "UI designers, conversational commerce teams, and educators use this workspace to prototype WhatsApp Business greeting flows and validate text wrapping across multilingual scripts cleanly.",
    ],
    howToSteps: [
      {
        name: "Edit Contact Header & Presence",
        text: "Set a fictional display name, avatar portrait, and 'online' or 'last seen' header status.",
      },
      {
        name: "Configure Read Ticks & Dates",
        text: "Assign sent, delivered, or blue read checkmarks per outgoing bubble alongside clean date dividers.",
      },
      {
        name: "Preview Reply Quotes & Audio Notes",
        text: "Inspect accented left-bar reply previews and voice-note wave bars across mobile screen presets.",
      },
      {
        name: "Save Mockup Screenshot",
        text: "Export PNG or WebP images locally without server uploads or signup walls.",
      },
    ],
    features: [
      "Authentic #efeae2 / #0b141a wallpapers paired with mint and forest green outgoing bubbles",
      "Single and double vector delivery/read checkmarks",
      "Accented reply quote blocks and voice-note duration rows",
      "Clean disclosure banner distinguishing prototype visuals from real logs",
    ],
    useCases: [
      {
        title: "WhatsApp Business Notification UX",
        description:
          "Preview appointment reminders, two-factor OTP copy, and shipping updates cleanly.",
      },
      {
        title: "Multilingual Line-Break Stress Testing",
        description:
          "Test long German, Spanish, or South Asian product titles alongside inline bubble timestamps.",
      },
      {
        title: "UX Research Storyboards",
        description:
          "Illustrate mobile user journeys in design sprints with readable fictional dialogue.",
      },
    ],
    examples: [
      {
        title: "Clinic Appointment Reminder",
        label: "Fictional Sample",
        context: "Utility Message Copy",
        lines: [
          "Harbour Dental: Reminder - sample slot tomorrow at 10:30 AM.",
          "Sam: Confirmed, thanks!",
        ],
        note: "Tests inline timestamp clearance beside short confirmations.",
      },
      {
        title: "Dark Mode Contrast Check",
        label: "Fictional Sample",
        context: "#005c4b Bubble Pair",
        lines: [
          "Support Demo: Can you share the order ID?",
          "Alex: SAMPLE-4821",
        ],
        note: "Verifies high legibility of #e9edef copy on dark emerald bubbles.",
      },
      {
        title: "Reply Quote Wrapping",
        label: "Fictional Sample",
        context: "Quoted Header Clip",
        lines: [
          "Quoting Maya: 'Let's verify safe-area padding on 360px screens.'",
          "Chris: Updated and exported!",
        ],
        note: "Checks quote border alignment with 11px sender labels.",
      },
    ],
    educationalSection: {
      heading: "Inline Timestamps & Text-Wrap Engineering in WhatsApp-Style UI",
      paragraphs: [
        "One subtle engineering challenge in WhatsApp-style bubbles is keeping the timestamp and double-checkmarks tucked cleanly in the bottom-right corner without colliding with the final word of multi-line text.",
        "Testing short, medium, and long paragraphs in a dedicated preview ensures bubble padding stays balanced across 360px Android Compact and 430px iPhone Pro Max screens.",
      ],
      guidanceTitle: "Safe & Ethical Messaging Prototypes",
      guidancePoints: [
        "Do not use messaging mockups to fabricate chat evidence, impersonate contacts, or create deceptive customer reviews.",
        "Always disclose simulated screenshots in published educational materials.",
      ],
    },
    relatedPlatforms: [
      { name: "iMessage Conversation Mockup", href: "/chat/imessage", summary: "Apple iOS blue/gray bubble comparison" },
      { name: "Telegram Chat Mockup Tool", href: "/chat/telegram", summary: "Adaptive themes and channel messages" },
      { name: "Messenger Chat Mockup Tool", href: "/chat/messenger", summary: "Pill bubbles and presence indicators" },
    ],
    relatedArticles: [
      {
        name: "How to Design a Mobile Chat Interface",
        href: "/guides/how-to-design-a-mobile-chat-interface",
        summary: "Comparison of Android Material and iOS messaging primitives.",
      },
      {
        name: "How to Test Messaging Interfaces with Sample Data",
        href: "/guides/how-to-test-messaging-interfaces-with-sample-data",
        summary: "Avoiding flaky timestamps and missing avatars in UI QA.",
      },
    ],
    faqs: [
      {
        q: "Can I toggle between single, double, and blue read checkmarks?",
        a: "Yes. Every outgoing message allows selecting Sent, Delivered, or Read check states.",
      },
      {
        q: "Does the WhatsApp preview work on both mobile and desktop screens?",
        a: "Yes. Our Device Engine scales the logical mobile frame uniformly without shrinking text or breaking bubble layout.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },

  telegram: {
    name: "Telegram Chat UI Mockup & Preview Tool",
    slug: "telegram",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/telegram",
    seoTitle: "Telegram Chat UI Mockup & Preview Tool | ReviewCraft",
    metaDescription:
      "Prototype Telegram-style conversations, reply previews, adaptive wallpapers, and delivery checkmarks cleanly for UI specs and testing.",
    h1: "Telegram Chat UI Mockup & Preview Tool",
    heroDescription:
      "Prototype conversation interfaces, message groups, and adaptive bubble layouts using customizable sample content.",
    primaryTopic: "Dense Adaptive Messenger UI",
    secondaryTopics: ["Reply Preview Bars", "Dual Theme Support", "Bot Command UX"],
    platformIntro: [
      "Telegram balances high information density with fluid adaptive themes (#effdde pale green outgoing bubbles in light mode, #2b5278 navy outgoing bubbles in dark mode) and crisp reply bars.",
      "ReviewCraft enables product teams and bot developers to validate message grouping, reply preview truncation, and desktop/mobile responsiveness cleanly in the browser.",
    ],
    howToSteps: [
      {
        name: "Customize Contact or Bot Name",
        text: "Set a contact display title, profile image, and status string such as 'bot' or 'last seen recently'.",
      },
      {
        name: "Build Alternating Message Turns",
        text: "Create incoming and outgoing messages with read checkmarks, emojis, or image attachments.",
      },
      {
        name: "Compare Light & Night Blue Themes",
        text: "Toggle dark mode to switch seamlessly from sky canvas to Telegram's night-blue palette.",
      },
      {
        name: "Export Crisp PNG / WebP Mockups",
        text: "Download unwatermarked screenshots sized for UX documentation or bug reports.",
      },
    ],
    features: [
      "Light sky-slate and Night Blue dark color themes",
      "Inline checkmark status indicators tuned to theme accent colors",
      "Compact 38px header avatars preserving vertical message real estate",
      "Fast client-side export with zero account requirements",
    ],
    useCases: [
      {
        title: "Telegram Mini-App & Bot Flows",
        description:
          "Document conversational commands and confirmation states before writing webhook code.",
      },
      {
        title: "Dense Mobile Feed Accessibility Checks",
        description:
          "Test contrast between status timestamps (#4fae4e / #9cc3e8) and adaptive bubble fills.",
      },
    ],
    examples: [
      {
        title: "Webhook Deploy Alert Sample",
        label: "Fictional Sample",
        context: "DevOps Bot Mockup",
        lines: [
          "BuildWatcher: Preview deployment #104 ready for visual QA.",
          "Elena: Running breakpoint check at 390px now.",
        ],
        note: "Shows concise technical alerts inside Telegram bubbles.",
      },
      {
        title: "Night Mode Palette Check",
        label: "Fictional Sample",
        context: "#182533 / #2b5278",
        lines: [
          "Client: Confirmed header height at 54px.",
          "Designer: Exported PNG at 2x DPR.",
        ],
        note: "Verifies crisp contrast across Telegram night mode blues.",
      },
      {
        title: "Date Separator Grouping",
        label: "Fictional Sample",
        context: "Chronological Order",
        lines: [
          "December 15 - Sprint retrospective notes pinned cleanly.",
        ],
        note: "Validates centered pill date badges over textured backgrounds.",
      },
    ],
    educationalSection: {
      heading: "Balancing Compact Density with Legible Hierarchy in Telegram-Style Threads",
      paragraphs: [
        "Telegram keeps avatar sizes restrained (38px in headers) and trims internal composer height to 50px so more conversation history fits above the fold on smaller Android and iOS screens.",
        "When testing adaptive color themes, avoid letting outgoing timestamp greens or light-blues drop below readable contrast against bubble backgrounds.",
      ],
      guidanceTitle: "Responsible Mockup Standards",
      guidancePoints: [
        "Always mark fictional Telegram mockups as UI prototypes when sharing externally.",
        "Never forge channel announcements or impersonate financial/crypto moderators.",
      ],
    },
    relatedPlatforms: [
      { name: "Discord Chat Mockup Tool", href: "/chat/discord", summary: "Left-aligned community threads and roles" },
      { name: "WhatsApp Chat Mockup Tool", href: "/chat/whatsapp", summary: "Double ticks and light/dark wallpapers" },
      { name: "X Direct Message Mockup", href: "/chat/twitter", summary: "Clean high-contrast DM thread" },
    ],
    relatedArticles: [
      {
        name: "How to Test Messaging Interfaces with Sample Data",
        href: "/guides/how-to-test-messaging-interfaces-with-sample-data",
        summary: "Using synthetic names and dates in automated chat UI tests.",
      },
      {
        name: "PNG vs JPEG vs WebP for UI Screenshots",
        href: "/guides/png-vs-jpeg-vs-webp-for-ui-screenshots",
        summary: "Keeping thin hairline borders and small timestamps sharp.",
      },
    ],
    faqs: [
      {
        q: "Does Telegram mockup export include transparent status bars or phone bezels?",
        a: "Exports capture crisp logical phone screen frames cleanly without blurry CSS stretching.",
      },
      {
        q: "Can I use Telegram mockups in mobile UI coursework?",
        a: "Yes - ReviewCraft mockups are built for UI/UX classes, Figma decks, and software documentation.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },

  twitter: {
    name: "X Direct Message UI Mockup Tool",
    slug: "twitter",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/twitter",
    seoTitle: "X Direct Message UI Mockup Tool | ReviewCraft",
    metaDescription:
      "Design clean X / Twitter Direct Message conversation UI prototypes with monochrome headers, rounded pill composer, and crisp dark/light Contrast.",
    h1: "X Direct Message UI Mockup Tool",
    heroDescription:
      "Explore direct-message layouts, conversation hierarchy, and responsive messaging interface design for X prototypes.",
    primaryTopic: "Monochrome Social DM Architecture",
    secondaryTopics: ["Minimalist Header", "Hairline Borders", "Dark Lights-Out Mode"],
    platformIntro: [
      "X Direct Messages strip away decorative chat wallpapers in favor of pure monochrome clarity: subtle #eff3f4 incoming pills in light mode, pure #000000 canvas in dark mode, and bold #1d9bf0 action blue for outgoing turns.",
      "Use this workspace to prototype social customer-care responses, creator outreach flows, and responsive text wrapping across mobile and desktop viewports.",
    ],
    howToSteps: [
      {
        name: "Enter Display Name & Handle",
        text: "Set a fictional display name and `@handle` status line in the conversation header.",
      },
      {
        name: "Add Dialogue & Reactions",
        text: "Compose short or multi-paragraph messages and apply optional emoji reactions.",
      },
      {
        name: "Toggle Light vs Lights-Out Dark Mode",
        text: "Evaluate typography contrast against crisp white or pure #000000 backgrounds.",
      },
      {
        name: "Export Clean Screen Assets",
        text: "Copy directly to your clipboard or download high-resolution PNG, WebP, or PDF captures.",
      },
    ],
    features: [
      "Pure #000000 OLED dark canvas and clean white light-mode toggle",
      "X action blue (#1d9bf0) outgoing message bubbles paired with 20px pill geometry",
      "Clean hairline divider header with subtle avatar sizing",
      "Local client rendering with zero external persistence",
    ],
    useCases: [
      {
        title: "Social Customer Care Playbooks",
        description:
          "Document escalation workflows moving from public @mentions to private support DMs.",
      },
      {
        title: "Typography Contrast Audits",
        description:
          "Test hairline borders (#2f3336) and secondary handles (#71767b) on mobile OLED screens.",
      },
    ],
    examples: [
      {
        title: "Support Escalation Handoff",
        label: "Fictional Sample",
        context: "Customer Care Flow",
        lines: [
          "@support_demo: Thanks for reaching out - share your fictional ticket ID here.",
          "Taylor: Ticket #QA-901",
        ],
        note: "Tests compact ticket ID formatting in outgoing blue bubbles.",
      },
      {
        title: "Lights-Out Contrast Validation",
        label: "Fictional Sample",
        context: "Dark Mode QA",
        lines: [
          "@design_qa: Checking #e7e9ea copy inside #2f3336 bubbles.",
        ],
        note: "Confirms high legibility across X's dark palette.",
      },
      {
        title: "Rounded Composer Baseline",
        label: "Fictional Sample",
        context: "Footer Spacing",
        lines: [
          "Composer placeholder: 'Start a new message'",
        ],
        note: "Validates 50px bottom bar alignment with 18px vector icons.",
      },
    ],
    educationalSection: {
      heading: "Minimalist Divider Hierarchy in X-Style Direct Messages",
      paragraphs: [
        "Because X Direct Messages avoid heavy shadows or patterned backgrounds, visual structure relies entirely on subtle 1px hairline borders (#eff3f4 / #2f3336) and generous internal bubble padding.",
        "Pairing this page with our public X Post UI mockup tool lets teams demonstrate the full journey from public timeline reply to private support resolution.",
      ],
      guidanceTitle: "Ethical & Authentic Presentation Rules",
      guidancePoints: [
        "Clearly disclose that sample X DMs are visual prototypes when used in articles or client decks.",
        "Do not generate fabricated DMs attributed to real public figures or private individuals.",
      ],
    },
    relatedPlatforms: [
      { name: "X / Twitter Post UI Mockup", href: "/platform/twitter", summary: "Timeline post & thread engagement mockup" },
      { name: "Instagram DM Mockup Tool", href: "/chat/instagram", summary: "Creator direct messages and audio waves" },
      { name: "Messenger Chat Mockup Tool", href: "/chat/messenger", summary: "Grouped pill bubbles and reactions" },
    ],
    relatedArticles: [
      {
        name: "How to Create Social Media Mockups for Presentations",
        href: "/guides/how-to-create-social-media-mockups-for-presentations",
        summary: "Best practices for combining timeline posts and DM flows in decks.",
      },
      {
        name: "How to Design a Mobile Chat Interface",
        href: "/guides/how-to-design-a-mobile-chat-interface",
        summary: "Core ergonomics across mobile chat views.",
      },
    ],
    faqs: [
      {
        q: "Does this support both the latest X styling and dark mode?",
        a: "Yes. Both light and pure-black OLED dark modes are built in with accurate pill radii and monochrome dividers.",
      },
      {
        q: "Can I link public X post mockups with DM mockups?",
        a: "Yes - build a matching timeline post using our X Post generator and combine both exports inside your design presentation.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },

  imessage: {
    name: "iMessage Conversation Mockup for iOS Design",
    slug: "imessage",
    kind: "messaging",
    categoryLabel: "Chat Generators",
    categoryRoute: "/chat",
    canonicalPath: "/chat/imessage",
    seoTitle: "iMessage Conversation Mockup for iOS Design | ReviewCraft",
    metaDescription:
      "Prototype iOS iMessage-style conversations following Apple Human Interface Guidelines with 18pt bubble radii, Dynamic Island safe areas, and dark mode.",
    h1: "iMessage Conversation Mockup for iOS Design",
    heroDescription:
      "Prototype iOS-inspired messaging layouts and test conversation typography, media attachments, and Human Interface safe areas.",
    primaryTopic: "Apple HIG Messaging Proportions",
    secondaryTopics: ["Safe Area Geometry", "Dynamic Island Top Inset", "iOS System Stack"],
    platformIntro: [
      "iOS Messages centers around Apple Human Interface Guidelines proportions: centered contact headers, crisp SF Pro-style typography (-apple-system), #007AFF / #0A84FF outgoing blue pills, and dedicated Dynamic Island & home-indicator safe areas.",
      "iOS app developers, product designers, and instructors use this mockup tool to demonstrate SMS verification flows, notification previews, and conversational UI patterns across multiple iPhone logical viewports.",
    ],
    howToSteps: [
      {
        name: "Configure Contact Name & Avatar",
        text: "Set a centered contact display name and circular photo or monogram avatar in the translucent header.",
      },
      {
        name: "Compose Bubbles & Delivered Receipts",
        text: "Add incoming neutral gray (#e9e9eb) and outgoing iOS blue (#007aff) messages with optional image attachments.",
      },
      {
        name: "Test iOS Light vs Dark Appearance",
        text: "Toggle Dark Mode to verify #0a84ff outgoing bubbles over pure #000000 backgrounds.",
      },
      {
        name: "Verify Proportions & Export",
        text: "Download high-DPI PNGs or open in ReviewCraft Studio to switch between iPhone SE, iPhone 13, and iPhone 16 Pro Max.",
      },
    ],
    features: [
      "Centered contact header aligned under Dynamic Island / notch safe areas",
      "iOS system font stack (-apple-system) at 16px body / 1.3 line-height",
      "Home indicator safe-area bar separated strictly from the composer input",
      "Light (#ffffff) and Dark (#000000) native Apple color tokens",
    ],
    useCases: [
      {
        title: "OTP & Transactional SMS Wireframes",
        description:
          "Show stakeholders how iOS auto-fill authentication messages look inside a mobile device viewport.",
      },
      {
        title: "Cross-iPhone Logical Viewport Testing",
        description:
          "Compare how longer paragraphs wrap on 375pt iPhone SE versus 440pt iPhone 16 Pro Max in ReviewCraft Studio.",
      },
    ],
    examples: [
      {
        title: "Two-Factor Demo Flow",
        label: "Fictional Sample",
        context: "Auth SMS Prototype",
        lines: [
          "ReviewCraft Auth: Sample verification code 000-000 for testing only.",
        ],
        note: "Tests multi-line code legibility at 16px body size.",
      },
      {
        title: "iOS Dark Mode Thread",
        label: "Fictional Sample",
        context: "#0a84ff Blue Check",
        lines: [
          "Jordan: Can we verify Dynamic Island clearance at 59pt?",
          "Sam: Confirmed inside SafeArea wrapper!",
        ],
        note: "Checks top header alignment against status bar time.",
      },
      {
        title: "Image Attachment Spacing",
        label: "Fictional Sample",
        context: "Media Card Bubble",
        lines: [
          "Attachment preview: 16:9 UI slide card",
        ],
        note: "Validates rounded media bubble corners without horizontal clip.",
      },
    ],
    educationalSection: {
      heading: "Respecting iOS Safe Areas & 11pt Floor in Mobile Messaging Prototypes",
      paragraphs: [
        "Apple Human Interface Guidelines establish clear minimum readable typography floors (11pt / 11px for auxiliary captions, 17pt standard body or 15–16px dense conversation text) alongside generous safe-area insets at the top status bar (47–62pt on modern iPhones) and bottom home indicator (34pt).",
        "By keeping the device frame cleanly outside the inner logical viewport, ReviewCraft prevents status indicators from overlapping your header navigation bar.",
      ],
      table: {
        caption: "iPhone Logical Viewport Presets Available in Studio",
        headers: ["Device Preset", "Logical Size", "Top Safe Area", "Bottom Inset"],
        rows: [
          ["iPhone SE", "375 × 667", "20pt", "0pt"],
          ["iPhone 13", "390 × 844", "47pt", "34pt"],
          ["iPhone 16 Pro", "402 × 874", "62pt", "34pt"],
          ["iPhone 16 Pro Max", "440 × 956", "62pt", "34pt"],
        ],
      },
      guidanceTitle: "Apple Trademark & Simulation Best Practices",
      guidancePoints: [
        "Disclose clearly when iPhone UI mockups contain simulated SMS/iMessage copy.",
        "Never use simulated iOS screenshots as purported legal evidence or deceptive impersonation.",
      ],
    },
    relatedPlatforms: [
      { name: "WhatsApp Chat Mockup Tool", href: "/chat/whatsapp", summary: "Compare iOS Messages against WhatsApp bubbles" },
      { name: "Apple App Store Review UI", href: "/platform/appstore", summary: "Pair iOS app reviews with iMessage prototypes" },
      { name: "ReviewCraft Multi-Device Studio", href: "/studio", summary: "Switch live across all 6 iPhone presets" },
    ],
    relatedArticles: [
      {
        name: "Mobile UI Dimensions for iOS and Android",
        href: "/guides/mobile-ui-dimensions-for-ios-and-android",
        summary: "Safe-area insets, DPR, and notch clearance metrics.",
      },
      {
        name: "How to Design a Mobile Chat Interface",
        href: "/guides/how-to-design-a-mobile-chat-interface",
        summary: "Cross-platform mobile composer and bubble anatomy.",
      },
    ],
    faqs: [
      {
        q: "Can I test my iMessage mockup across different iPhone screen sizes?",
        a: "Yes. Open the Studio workspace at /studio to preview across iPhone SE, iPhone 13, iPhone 14 Pro, iPhone 15 Pro Max, and iPhone 16 Pro Max.",
      },
      {
        q: "Are the iOS status bar icons baked cleanly into exported screenshots?",
        a: "Yes - sharp vector signal, Wi-Fi, and battery indicators scale crisply at 1x to 4x DPR.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
};
