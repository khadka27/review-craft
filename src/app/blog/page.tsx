import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/blog-data";
import { EditorialDirectoryHub } from "@/components/editorial/hub/EditorialDirectoryHub";
import type { EditorialHubItem } from "@/components/editorial/hub/ArticleSearch";
import { getSiteOrigin, safeJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "ReviewCraft Journal – UI Design, Social Proof & Platform Insights",
  description:
    "Explore actionable articles on customer review card UX, messaging anatomy, e-commerce sizing gauges, accessibility standards, and FTC/UK/AU review compliance.",
  openGraph: {
    title: "ReviewCraft Journal – UI Design, Social Proof & Platform Insights | ReviewCraft",
    description:
      "Explore actionable articles on customer review card UX, messaging anatomy, e-commerce sizing gauges, accessibility standards, and FTC/UK/AU review compliance.",
    url: "/blog",
    type: "website",
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const canonicalBase = getSiteOrigin();

  const hubItems: EditorialHubItem[] = BLOG_POSTS.map((post) => ({
    slug: post.slug,
    href: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    category: post.category,
    publishedAt: post.publishedAt,
    lastUpdated: post.publishedAt,
    readTime: post.readTime,
    featured: post.featured,
    tags: post.tags,
    coverImage: post.coverImage,
    author: {
      name: post.author.name,
      role: post.author.role,
    },
    relatedTools: post.relatedTools.map((t) => ({
      name: t.name,
      href: t.href,
    })),
  }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${canonicalBase}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${canonicalBase}/blog` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "The ReviewCraft Journal",
      url: `${canonicalBase}/blog`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <EditorialDirectoryHub
        breadcrumbLabel="Blog"
        eyebrow="THE REVIEWCRAFT JOURNAL"
        heading="Ideas, guides & interface breakdowns."
        description="Editorial analysis on social feeds, messaging UI patterns, e-commerce verification badges, accessibility, and review compliance."
        items={hubItems}
        pageSize={9}
        searchSuggestions={["FTC Compliance", "Messaging UI", "Pinterest", "Glassdoor", "SHEIN", "AODA"]}
      />
    </>
  );
}
