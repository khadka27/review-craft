"use client";

import type { BlogPost } from "@/lib/blog-data";
import { EditorialDirectoryHub } from "@/components/editorial/hub/EditorialDirectoryHub";
import type { EditorialHubItem } from "@/components/editorial/hub/ArticleSearch";

interface Props {
  posts: BlogPost[];
}

export default function BlogClientList({ posts }: Props) {
  const hubItems: EditorialHubItem[] = posts.map((post) => ({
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
    relatedTools: post.relatedTools,
  }));

  return (
    <EditorialDirectoryHub
      breadcrumbLabel="Blog"
      eyebrow="THE REVIEWCRAFT JOURNAL"
      heading="Ideas, guides & interface breakdowns."
      description="Editorial analysis on social feeds, messaging UI patterns, e-commerce verification badges, accessibility, and review compliance."
      items={hubItems}
    />
  );
}
