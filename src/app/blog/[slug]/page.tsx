import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blog-data";
import {
  EditorialArticleView,
  type EditorialArticleItem,
} from "@/components/editorial/EditorialArticleView";
import { safeJsonLd } from "@/lib/seo/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags.join(", "),
    openGraph: {
      title: `${post.title} | ReviewCraft`,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.coverImage ? [post.coverImage] : [],
    },
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

function toEditorialItem(post: (typeof BLOG_POSTS)[number]): EditorialArticleItem {
  return {
    slug: post.slug,
    href: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    category: post.category,
    readTime: post.readTime,
    publishedAt: post.publishedAt,
    lastUpdated: "2026-11-29",
    coverImage: post.coverImage,
    author: {
      name: post.author.name,
      role: post.author.role,
    },
    reviewer: "ReviewCraft Editorial Team",
    tags: post.tags,
    keyTakeaways: post.keyTakeaways,
    relatedTools: post.relatedTools,
    content: post.content,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const post = BLOG_POSTS[currentIndex];
  const currentTags = new Set(post.tags.map((t) => t.toLowerCase()));

  // Rank related articles by shared category + shared tags rather than arbitrary slice
  const recommendedItems = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .map((candidate) => {
      const sameCategory = candidate.category === post.category ? 3 : 0;
      const sharedTags = candidate.tags.filter((t) => currentTags.has(t.toLowerCase())).length;
      return { candidate, score: sameCategory + sharedTags };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ candidate }) => toEditorialItem(candidate));

  const prevArticle =
    currentIndex > 0 ? toEditorialItem(BLOG_POSTS[currentIndex - 1]) : undefined;
  const nextArticle =
    currentIndex < BLOG_POSTS.length - 1
      ? toEditorialItem(BLOG_POSTS[currentIndex + 1])
      : undefined;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.coverImage
      ? `https://www.fakereviewgenerator.com${post.coverImage}`
      : undefined,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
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
      "@id": `https://www.fakereviewgenerator.com/blog/${post.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.fakereviewgenerator.com" },
      { "@type": "ListItem", position: 2, name: "Blog & Guides", item: "https://www.fakereviewgenerator.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://www.fakereviewgenerator.com/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <EditorialArticleView
        article={toEditorialItem(post)}
        sectionLabel="Journal"
        sectionHref="/blog"
        backLabel="All Articles"
        trackerPrefix="blog"
        recommendedItems={recommendedItems}
        prevArticle={prevArticle}
        nextArticle={nextArticle}
      />
    </>
  );
}
