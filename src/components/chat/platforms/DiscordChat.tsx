import React from "react";
import type { ChatData } from "@/types/chat";
import { getPlatformTokens, resolvePalette } from "@/design-tokens/platforms";
import {
  ContactAvatar,
  ConversationBody,
  ConversationHeader,
  DateSeparator,
  MediaMessage,
  MessageComposer,
  ReactionGroup,
} from "@/components/chat/primitives/MessagingPrimitives";

export const DiscordChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme !== "light";
  const tokens = getPlatformTokens("chat-discord");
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
      <ConversationHeader
        contactName={`@ ${data.contactName}`}
        contactAvatar={data.contactAvatar}
        contactStatus={data.contactStatus || "Online"}
        backgroundColor={palette.surface}
        textColor={palette.text}
        subtextColor={palette.secondaryText}
        accentColor={palette.secondaryText}
        borderColor={palette.border}
        online
        avatarSize={32}
        showVideoCall
        showVoiceCall
      />

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="Direct Message History"
          backgroundColor="transparent"
          textColor={palette.secondaryText}
        />

        <div className="space-y-3">
          {data.messages.map((msg) => {
            const author = msg.sender === "me" ? "You" : msg.senderName || data.contactName;
            return (
              <div key={msg.id} className="flex items-start gap-3">
                <ContactAvatar
                  name={author}
                  src={msg.sender === "them" ? data.contactAvatar : undefined}
                  size={tokens.dimensions.avatar}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: msg.sender === "me" ? palette.primary : palette.text,
                      }}
                    >
                      {author}
                    </span>
                    <span style={{ fontSize: "11px", color: palette.secondaryText }}>
                      {msg.timestamp}
                    </span>
                  </div>
                  {msg.replyTo && (
                    <div
                      className="text-xs mb-1 pl-2 border-l-2 opacity-80"
                      style={{ borderColor: palette.primary, color: palette.secondaryText }}
                    >
                      Replying to {msg.replyTo.senderName}: {msg.replyTo.text}
                    </div>
                  )}
                  {msg.image && <MediaMessage src={msg.image} radius={8} />}
                  {msg.text && (
                    <p
                      className="whitespace-pre-wrap break-words"
                      style={{ fontSize: "14.5px", lineHeight: 1.375, color: palette.text }}
                    >
                      {msg.text}
                    </p>
                  )}
                  {msg.reaction && (
                    <div className="mt-1">
                      <ReactionGroup
                        reaction={msg.reaction}
                        backgroundColor={palette.surface}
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

      <MessageComposer
        placeholder={`Message @${data.contactName}`}
        backgroundColor={palette.background}
        inputBackground={palette.secondarySurface!}
        textColor={palette.text}
        iconColor={palette.secondaryText}
        accentColor={palette.primary}
        borderColor={palette.border}
        mode="send"
      />
    </div>
  );
};
