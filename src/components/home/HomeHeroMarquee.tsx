"use client";

import React from "react";
import Link from "next/link";
import MarqueeAlongSvgPath from "@/components/ui/marquee-along-svg-path";

const HERO_MARQUEE_PLATFORMS = [
  {
    name: "Google Reviews",
    src: "/brands/reviews/google.svg",
    href: "/platform/google",
    kind: "Review",
  },
  {
    name: "WhatsApp",
    src: "/brands/messaging/whatsapp.svg",
    href: "/chat/whatsapp",
    kind: "Chat",
  },
  {
    name: "Trustpilot",
    src: "/brands/reviews/trustpilot.svg",
    href: "/platform/trustpilot",
    kind: "Review",
  },
  {
    name: "Discord",
    src: "/brands/messaging/discord.svg",
    href: "/chat/discord",
    kind: "Chat",
  },
  {
    name: "Amazon",
    src: "/brands/ecommerce/amazon.svg",
    href: "/platform/amazon",
    kind: "Review",
  },
  {
    name: "Messenger",
    src: "/brands/messaging/messenger.svg",
    href: "/chat/messenger",
    kind: "Chat",
  },
  {
    name: "Yelp",
    src: "/brands/reviews/yelp.svg",
    href: "/platform/yelp",
    kind: "Review",
  },
  {
    name: "Telegram",
    src: "/brands/messaging/telegram.svg",
    href: "/chat/telegram",
    kind: "Chat",
  },
  {
    name: "Shopify",
    src: "/brands/ecommerce/shopify.svg",
    href: "/platform/shopify",
    kind: "Review",
  },
  {
    name: "Slack",
    src: "/brands/messaging/slack.svg",
    href: "/chat/slack",
    kind: "Chat",
  },
  {
    name: "Instagram",
    src: "/brands/messaging/instagram.svg",
    href: "/platform/instagram",
    kind: "Chat",
  },
  {
    name: "iMessage",
    src: "/brands/messaging/imessage.svg",
    href: "/chat/imessage",
    kind: "Chat",
  },
];

// Seamless closed infinity curve inside 560x320 with generous inset padding
const INFINITY_PATH =
  "M 280 160 C 350 46, 496 46, 496 160 C 496 274, 350 274, 280 160 C 210 46, 64 46, 64 160 C 64 274, 210 274, 280 160 Z";

export const HomeHeroMarquee: React.FC = () => {
  return (
    <div
      aria-label="Popular chat and review platform icons"
      className="relative w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/75 p-3 sm:p-4"
    >
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          Popular Chat &amp; Review Interfaces
        </span>
        <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
          Drag or hover
        </span>
      </div>

      <div className="h-[200px] sm:h-[250px] lg:h-[270px] w-full">
        <MarqueeAlongSvgPath
          path={INFINITY_PATH}
          viewBox="0 0 560 320"
          baseVelocity={4.5}
          slowdownOnHover
          slowDownFactor={0.25}
          draggable
          dragSensitivity={0.14}
          repeat={1}
          offsetRotate="0deg"
          enableRollingZIndex={false}
          showPath
          pathClassName="text-zinc-200 stroke-[2]"
          responsive
          grabCursor
          className="h-full w-full"
        >
          {HERO_MARQUEE_PLATFORMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              draggable={false}
              title={`${item.name} (${item.kind} mockup)`}
              className="group -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200/90 bg-white p-2.5 shadow-xs transition-transform duration-200 hover:scale-125 hover:border-violet-400 hover:shadow-md"
            >
              <img
                src={item.src}
                alt={item.name}
                width={28}
                height={28}
                draggable={false}
                className="h-full w-full object-contain select-none"
              />
            </Link>
          ))}
        </MarqueeAlongSvgPath>
      </div>
    </div>
  );
};
