export interface SeoFaqItem {
  q: string;
  a: string;
}

export interface SeoHowToStep {
  name: string;
  text: string;
}

export interface SeoUseCaseItem {
  title: string;
  description: string;
}

export interface SeoExampleItem {
  title: string;
  label: string;
  context: string;
  lines: string[];
  note: string;
}

export interface SeoComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SeoRelatedLink {
  name: string;
  href: string;
  badge?: string;
  summary?: string;
}

export interface SeoPlatformContent {
  name: string;
  slug: string;
  kind: "messaging" | "social" | "review" | "ecommerce" | "software" | "travel" | "entertainment" | "financial-education" | "invoice" | "generic";
  categoryLabel: string;
  categoryRoute: string;
  canonicalPath: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroDescription: string;
  platformIntro: string[];
  primaryTopic: string;
  secondaryTopics: string[];
  howToSteps: SeoHowToStep[];
  features: string[];
  useCases: SeoUseCaseItem[];
  examples: SeoExampleItem[];
  educationalSection: {
    heading: string;
    paragraphs: string[];
    guidanceTitle: string;
    guidancePoints: string[];
    table?: SeoComparisonTable;
  };
  relatedPlatforms: SeoRelatedLink[];
  relatedArticles: SeoRelatedLink[];
  faqs: SeoFaqItem[];
  lastReviewed: string;
}
