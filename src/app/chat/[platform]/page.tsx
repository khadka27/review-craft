import { renderChatPlatformPage } from "../chatPageFactory";
import { ChatPlatform } from "@/types/chat";
import { MESSAGING_SEO_CONTENT } from "@/content/platforms/messaging";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const platforms: ChatPlatform[] = [
    "whatsapp",
    "messenger",
    "instagram",
    "telegram",
    "twitter",
    "discord",
    "imessage",
  ];

  return platforms.map((platform) => ({
    platform,
  }));
}

const chatMetadata: Record<
  ChatPlatform,
  { title: string; description: string }
> = {
  whatsapp: {
    title: "WhatsApp Chat Generator - Fake Chat Screenshot Mockups | ReviewCraft",
    description:
      "Create WhatsApp-style conversation screenshots for design, demos and content prototypes. Custom names, timestamps and bubbles - free.",
  },
  messenger: {
    title: "Facebook Messenger Chat Generator - DM & Conversation Mockups | ReviewCraft",
    description:
      "Create realistic Facebook Messenger chat screenshots with customized gradient chat bubbles, active now indicators, and profile avatars for UI mockups.",
  },
  instagram: {
    title: "Instagram DM Generator - Direct Message & Story Reply Mockups | ReviewCraft",
    description:
      "Design realistic Instagram direct message screenshots with heart reactions, verified checkmarks, audio wave bubbles, and dark/light themes for design demos.",
  },
  telegram: {
    title: "Telegram Chat Generator - Channel & Message Mockups | ReviewCraft",
    description:
      "Build realistic Telegram messenger screenshots featuring custom usernames, reply previews, channel admin badges, and timestamp headers for UI prototypes.",
  },
  twitter: {
    title: "Twitter / X DM Generator - Direct Message Mockups | ReviewCraft",
    description:
      "Create X and Twitter DM screenshots with verified badges, avatars and timestamps for mockups and demos. Free, no sign-up.",
  },
  discord: {
    title: "Discord Chat Generator - Server Channel & Bot Message Mockups | ReviewCraft",
    description:
      "Create realistic Discord chat screenshots with custom server roles, channel tags, BOT labels, reaction emojis, and dark theme formatting for UI demos.",
  },
  imessage: {
    title: "iMessage Generator - iPhone Text Mockup Maker | ReviewCraft",
    description:
      "Generate iOS iMessage mockups with blue bubbles, read receipts and iPhone status bars for design and presentations. Free tool.",
  },
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { platform } = await params;
  const content = MESSAGING_SEO_CONTENT[platform as ChatPlatform];

  if (!content) {
    return {
      title: "Chat Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: { absolute: content.seoTitle },
    description: content.metaDescription,
    alternates: {
      canonical: `/chat/${platform}`,
    },
    openGraph: {
      title: content.seoTitle,
      description: content.metaDescription,
      url: `/chat/${platform}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: content.seoTitle,
      description: content.metaDescription,
    },
  };
}

interface PageProps {
  params: Promise<{ platform: string }>;
}

export default async function Page({ params }: PageProps) {
  const { platform } = await params;

  const validPlatforms: string[] = [
    "whatsapp",
    "messenger",
    "instagram",
    "telegram",
    "twitter",
    "discord",
    "imessage",
  ];

  if (!validPlatforms.includes(platform)) {
    return notFound();
  }

  return renderChatPlatformPage(platform as ChatPlatform);
}
