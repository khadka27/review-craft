import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIDES } from "@/lib/guides-data";
import {
  EditorialArticleView,
  type EditorialArticleItem,
} from "@/components/editorial/EditorialArticleView";
import { safeJsonLd } from "@/lib/seo/site";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const metaTitle = guide.seoTitle || `${guide.title} | ReviewCraft`;
  const metaDesc = guide.seoDescription || guide.description;

  return {
    title: guide.seoTitle ? { absolute: guide.seoTitle } : guide.title,
    description: metaDesc,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      type: "article",
      publishedTime: guide.date,
      modifiedTime: guide.lastUpdated || guide.date,
      authors: [guide.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
    },
  };
}

function toEditorialItem(guide: (typeof GUIDES)[number]): EditorialArticleItem {
  const toolLinks = guide.relatedTools || [
    { name: "Google Review Mockup Generator", href: "/platform/google", slug: "google" },
    { name: "Amazon Review Mockup Generator", href: "/platform/amazon", slug: "amazon" },
    { name: "Testimonial Mockup Generator", href: "/platform/testimonial", slug: "testimonial" },
  ];

  return {
    slug: guide.slug,
    href: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    category: guide.category,
    readTime: guide.readTime,
    publishedAt: guide.date,
    lastUpdated: guide.lastUpdated || "2026-11-29",
    author: {
      name: guide.author.name,
      role: guide.author.role,
    },
    reviewer: guide.reviewer || "ReviewCraft Editorial & Design Standards Team",
    relatedTools: toolLinks,
    content: guide.content,
  };
}

export default async function GuideSinglePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const currentIndex = GUIDES.findIndex((g) => g.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const guide = GUIDES[currentIndex];
  const currentToolSlugs = new Set((guide.relatedTools || []).map((t) => t.slug));

  // Rank related guides by shared category or overlapping tools
  const recommendedItems = GUIDES.filter((g) => g.slug !== slug)
    .map((candidate) => {
      const sameCategory = candidate.category === guide.category ? 3 : 0;
      const sharedTools = (candidate.relatedTools || []).filter((t) =>
        currentToolSlugs.has(t.slug)
      ).length;
      return { candidate, score: sameCategory + sharedTools };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ candidate }) => toEditorialItem(candidate));

  const prevArticle =
    currentIndex > 0 ? toEditorialItem(GUIDES[currentIndex - 1]) : undefined;
  const nextArticle =
    currentIndex < GUIDES.length - 1
      ? toEditorialItem(GUIDES[currentIndex + 1])
      : undefined;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    dateModified: guide.lastUpdated || guide.date,
    author: {
      "@type": "Person",
      name: guide.author.name,
      jobTitle: guide.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "ReviewCraft",
      logo: {
        "@type": "ImageObject",
        url: "https://www.fakereviewgenerator.com/logo/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.fakereviewgenerator.com/guides/${guide.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.fakereviewgenerator.com/" },
      { "@type": "ListItem", position: 2, name: "Design Guides", item: "https://www.fakereviewgenerator.com/guides" },
      { "@type": "ListItem", position: 3, name: guide.title, item: `https://www.fakereviewgenerator.com/guides/${guide.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <EditorialArticleView
        article={toEditorialItem(guide)}
        sectionLabel="Design Guides"
        sectionHref="/guides"
        backLabel="All Design Guides"
        trackerPrefix="guide"
        recommendedItems={recommendedItems}
        prevArticle={prevArticle}
        nextArticle={nextArticle}
      />
    </>
  );
}
