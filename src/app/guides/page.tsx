import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides-data";
import { EditorialDirectoryHub } from "@/components/editorial/hub/EditorialDirectoryHub";
import type { EditorialHubItem } from "@/components/editorial/hub/ArticleSearch";
import { getSiteOrigin, safeJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "UI Design Guides – Review Mockups, Chat UI & Accessibility | ReviewCraft",
  description:
    "Explore practical UI engineering guides covering review card hierarchy, messaging layouts, star rating accessibility (WCAG), and ethical prototyping standards.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "UI Design Guides – Review Mockups, Chat UI & Accessibility | ReviewCraft",
    description:
      "Explore practical UI engineering guides covering review card hierarchy, messaging layouts, star rating accessibility (WCAG), and ethical prototyping standards.",
    url: "/guides",
    type: "website",
  },
};

export default function GuidesHubPage() {
  const canonicalBase = getSiteOrigin();

  const hubItems: EditorialHubItem[] = GUIDES.map((g, idx) => ({
    slug: g.slug,
    href: `/guides/${g.slug}`,
    title: g.title,
    description: g.description,
    category: g.category,
    publishedAt: g.date,
    lastUpdated: g.lastUpdated || g.date,
    readTime: g.readTime,
    featured: idx === 0 || g.slug === "review-mockups",
    tags: [g.category, ...(g.relatedTools || []).map((t) => t.name)],
    author: {
      name: g.author.name,
      role: g.author.role,
    },
    relatedTools: (g.relatedTools || []).map((t) => ({
      name: t.name,
      href: t.href,
      slug: t.slug,
    })),
  }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${canonicalBase}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${canonicalBase}/guides` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ReviewCraft UI Design Guides",
      url: `${canonicalBase}/guides`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: hubItems.length,
        itemListElement: hubItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: `${canonicalBase}${item.href}`,
        })),
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <EditorialDirectoryHub
        breadcrumbLabel="Guides"
        eyebrow="THE REVIEWCRAFT JOURNAL"
        heading="Design better interfaces."
        description="Practical UI/UX prototyping breakdowns, messaging component anatomy, WCAG accessibility standards, and ethical social proof guides."
        items={hubItems}
        pageSize={9}
        searchSuggestions={["Mobile Chat", "WCAG", "Review Mockups", "DPR", "Ethics", "Slack"]}
      />
    </>
  );
}
