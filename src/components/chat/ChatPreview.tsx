"use client";

import React from "react";
import type { ChatData } from "@/types/chat";
import { getDeviceConfig } from "@/config/devices";
import { getPlatformTokens } from "@/design-tokens/platforms";
import { PreviewCanvas } from "@/components/preview/PreviewCanvas";
import { WhatsAppChat } from "./platforms/WhatsAppChat";
import { MessengerChat } from "./platforms/MessengerChat";
import { InstagramChat } from "./platforms/InstagramChat";
import { TelegramChat } from "./platforms/TelegramChat";
import { TwitterChat } from "./platforms/TwitterChat";
import { DiscordChat } from "./platforms/DiscordChat";
import { IMessageChat } from "./platforms/IMessageChat";
import { SignalChat } from "./platforms/SignalChat";
import { SlackChat } from "./platforms/SlackChat";
import { TeamsChat } from "./platforms/TeamsChat";
import { SnapchatChat } from "./platforms/SnapchatChat";

interface ChatPreviewProps {
  chatData: ChatData;
  deviceId?: string;
}

export const ChatPreview = ({ chatData, deviceId }: ChatPreviewProps) => {
  const isDark = chatData.theme === "dark" || chatData.platform === "discord";
  const resolvedDeviceId =
    deviceId || (chatData.deviceMode === "desktop" ? "laptop" : "iphone-13");
  const device = getDeviceConfig(resolvedDeviceId);
  const tokens = getPlatformTokens(`chat-${chatData.platform}`);

  const renderPlatform = () => {
    switch (chatData.platform) {
      case "whatsapp":
        return <WhatsAppChat data={chatData} />;
      case "messenger":
        return <MessengerChat data={chatData} />;
      case "instagram":
        return <InstagramChat data={chatData} />;
      case "telegram":
        return <TelegramChat data={chatData} />;
      case "twitter":
        return <TwitterChat data={chatData} />;
      case "discord":
        return <DiscordChat data={chatData} />;
      case "imessage":
        return <IMessageChat data={chatData} />;
      case "signal":
        return <SignalChat data={chatData} />;
      case "slack":
        return <SlackChat data={chatData} />;
      case "microsoft-teams":
        return <TeamsChat data={chatData} />;
      case "snapchat":
        return <SnapchatChat data={chatData} />;
      default:
        return (
          <div className="flex items-center justify-center h-[500px] bg-slate-100 rounded-xl border-2 border-dashed border-slate-300">
            <p className="text-slate-500 text-sm">Preview Unavailable</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      <PreviewCanvas
        device={device}
        tokens={tokens}
        theme={isDark ? "dark" : "light"}
        presentationMode="device-framed"
        canvasBackground="paper"
        exportId="chat-screen-capture"
        showStatusBar={device.category !== "desktop"}
        showHomeIndicator={device.category !== "desktop"}
      >
        {renderPlatform()}
      </PreviewCanvas>
    </div>
  );
};
