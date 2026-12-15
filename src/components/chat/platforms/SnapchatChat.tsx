import React from "react";
import { Camera, Phone, Smile, Video } from "lucide-react";
import type { ChatData } from "@/types/chat";
import { getPlatformTokens, resolvePalette } from "@/design-tokens/platforms";
import {
  ContactAvatar,
  ConversationBody,
  ConversationDisclosure,
  DateSeparator,
  MediaMessage,
} from "@/components/chat/primitives/MessagingPrimitives";

export const SnapchatChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-snapchat");
  const palette = resolvePalette(tokens, isDark ? "dark" : "light");

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: palette.background,
        color: palette.text,
      }}
    >
      {/* Snapchat Chat Header */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5 border-b shrink-0"
        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <ContactAvatar
            name={data.contactName}
            src={data.contactAvatar}
            size={tokens.dimensions.avatar}
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[15px] truncate">{data.contactName}</span>
              <span className="text-xs font-semibold text-amber-500 shrink-0">🔥 42</span>
            </div>
            <div className="text-[11px] truncate" style={{ color: palette.secondaryText }}>
              {data.contactStatus || "Besties · Simulated Chat UI"}
            </div>
          </div>
        </div>
        <div
          className="flex items-center gap-2 rounded-full px-2.5 py-1 border shrink-0"
          style={{ borderColor: palette.border, color: palette.text }}
        >
          <Phone className="w-3.5 h-3.5" />
          <Video className="w-3.5 h-3.5" />
        </div>
      </div>

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="TODAY"
          backgroundColor="transparent"
          textColor={palette.secondaryText}
        />

        <ConversationDisclosure
          text="Simulated Snapchat vertical-rail chat layout for UX testing."
          backgroundColor={palette.secondarySurface || "#f7f7f7"}
          textColor={palette.secondaryText}
        />

        {/* Signature vertical left-rail Snapchat messages (no speech bubbles) */}
        <div className="space-y-3">
          {data.messages.map((msg) => {
            const isMe = msg.sender === "me";
            const railColor = isMe ? "#f23c57" : "#0fadff";
            const senderLabel = isMe
              ? "ME"
              : (msg.senderName || data.contactName).toUpperCase();

            return (
              <div key={msg.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-extrabold tracking-wide"
                    style={{ color: railColor }}
                  >
                    {senderLabel}
                  </span>
                  <span className="text-[10px]" style={{ color: palette.secondaryText }}>
                    {msg.timestamp}
                  </span>
                </div>

                <div
                  className="pl-2.5 py-0.5 space-y-1.5"
                  style={{ borderLeft: `2.5px solid ${railColor}` }}
                >
                  {msg.replyTo && (
                    <div
                      className="text-[11.5px] pl-2 border-l opacity-80"
                      style={{ borderColor: palette.secondaryText, color: palette.secondaryText }}
                    >
                      {msg.replyTo.senderName}: {msg.replyTo.text}
                    </div>
                  )}
                  {msg.image && (
                    <div className="max-w-[240px]">
                      <MediaMessage src={msg.image} radius={10} />
                    </div>
                  )}
                  {msg.text && (
                    <p
                      className="text-[14.5px] font-medium leading-snug whitespace-pre-wrap break-words"
                      style={{ color: palette.text }}
                    >
                      {msg.text}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </ConversationBody>

      {/* Snapchat Pill Composer */}
      <div
        className="px-3 py-2.5 border-t flex items-center gap-2 shrink-0"
        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: palette.secondarySurface || "#f7f7f7", color: palette.text }}
        >
          <Camera className="w-4 h-4" />
        </div>
        <div
          className="flex-1 rounded-full px-3.5 py-2 text-[13px] font-medium"
          style={{
            backgroundColor: palette.secondarySurface || "#f7f7f7",
            color: palette.secondaryText,
          }}
        >
          Send a chat
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: "#fffc00", color: "#111111" }}
        >
          <Smile className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
