import { notFound } from "next/navigation";
import {
  renderPlatformPage,
  platformMeta,
  getPlatformMetadata,
} from "../platformPageFactory";
import { Platform } from "@/types/review";
import type { Metadata } from "next";

interface PlatformPageProps {
  params: Promise<{
    platform: string;
  }>;
}

export function generateStaticParams() {
  return Object.keys(platformMeta).map((platform) => ({
    platform,
  }));
}

export async function generateMetadata({
  params,
}: PlatformPageProps): Promise<Metadata> {
  const { platform: platformStr } = await params;
  const platform = platformStr as Platform;

  if (!platformMeta[platform]) {
    return {
      title: "Platform Not Found",
      robots: { index: false, follow: false },
    };
  }

  return getPlatformMetadata(platform);
}

export default async function DynamicPlatformPage({
  params,
}: PlatformPageProps) {
  const { platform: platformStr } = await params;
  const platform = platformStr as Platform;

  // Check if platform exists in metadata
  if (!platformMeta[platform]) {
    notFound();
  }

  return renderPlatformPage(platform);
}
