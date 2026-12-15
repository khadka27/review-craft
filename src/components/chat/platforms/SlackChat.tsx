import React from "react";
import { Hash, Send } from "lucide-react";
import type { ChatData } from "@/types/chat";
import { getPlatformTokens, resolvePalette } from "@/design-tokens/platforms";
import {
  ContactAvatar,
  ConversationBody,
  ConversationDisclosure,
  DateSeparator,
  MediaMessage,
  ReactionGroup,
} from "@/components/chat/primitives/MessagingPrimitives";

export const SlackChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-slack");
  const palette = resolvePalette(tokens, isDark ? "dark" : "light");
  const channelSlug = (data.contactName || "design-critique")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: palette.background,
        color: palette.text,
      }}
    >
      {/* Slack Channel Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 shrink-0 border-b"
        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <Hash className="w-4 h-4 shrink-0" style={{ color: palette.primary }} />
            <span className="font-bold text-[15px] truncate">{channelSlug || "product-ui"}</span>
          </div>
          <p className="text-[11px] truncate mt-0.5" style={{ color: palette.secondaryText }}>
            {data.contactStatus || "Workspace design channel · Fictional UI prototype"}
          </p>
        </div>
        <span
          className="text-[11px] font-semibold px-2 py-0.5 rounded border shrink-0"
          style={{ borderColor: palette.border, color: palette.secondaryText }}
        >
          18 members
        </span>
      </div>

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="Today"
          backgroundColor={palette.surface}
          textColor={palette.secondaryText}
        />

        <ConversationDisclosure
          text="Simulated Slack channel layout for UI prototyping and documentation."
          backgroundColor={palette.secondarySurface || "#f0f0f2"}
          textColor={palette.secondaryText}
        />

        <div className="space-y-3.5">
          {data.messages.map((msg) => {
            const author = msg.sender === "me" ? "You" : msg.senderName || data.contactName;
            return (
              <div key={msg.id} className="flex items-start gap-2.5">
                <div className="rounded-md overflow-hidden shrink-0">
                  <ContactAvatar
                    name={author}
                    src={msg.sender === "them" ? data.contactAvatar : undefined}
                    size={36}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-[14px]" style={{ color: palette.text }}>
                      {author}
                    </span>
                    {msg.sender === "them" && (
                      <span
                        className="text-[9.5px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide"
                        style={{
                          backgroundColor: isDark ? "#2c2f34" : "#f0f0f2",
                          color: palette.secondaryText,
                        }}
                      >
                        TEAM
                      </span>
                    )}
                    <span className="text-[11px]" style={{ color: palette.secondaryText }}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.replyTo && (
                    <div
                      className="mt-1 pl-2.5 border-l-2 text-xs py-0.5"
                      style={{ borderColor: palette.accent || "#1264a3", color: palette.secondaryText }}
                    >
                      <span className="font-semibold">{msg.replyTo.senderName}: </span>
                      {msg.replyTo.text}
                    </div>
                  )}

                  {msg.image && (
                    <div className="mt-1.5 max-w-[260px]">
                      <MediaMessage src={msg.image} radius={8} />
                    </div>
                  )}

                  {msg.text && (
                    <p
                      className="mt-0.5 text-[14px] leading-snug whitespace-pre-wrap break-words"
                      style={{ color: palette.text }}
                    >
                      {msg.text}
                    </p>
                  )}

                  {msg.reaction && (
                    <div className="mt-1.5">
                      <ReactionGroup
                        reaction={msg.reaction}
                        backgroundColor={palette.secondarySurface || "#f0f0f2"}
                        borderColor={palette.border}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </ConversationBody>

      {/* Slack Rich Input Box */}
      <div
        className="px-3 py-2.5 border-t shrink-0"
        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
      >
        <div
          className="rounded-lg border px-3 py-2 flex items-center justify-between gap-2"
          style={{ backgroundColor: palette.background, borderColor: palette.border }}
        >
          <span className="text-[13px] truncate" style={{ color: palette.secondaryText }}>
            Message #{channelSlug || "product-ui"}
          </span>
          <span
            className="inline-flex items-center justify-center rounded px-2 py-1 text-white shrink-0"
            style={{ backgroundColor: "#007a5a" }}
          >
            <Send className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
