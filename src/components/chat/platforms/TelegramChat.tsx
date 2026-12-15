import React from "react";
import type { ChatData } from "@/types/chat";
import { getPlatformTokens, resolvePalette } from "@/design-tokens/platforms";
import {
  ConversationBody,
  ConversationHeader,
  DateSeparator,
  IncomingMessage,
  MessageComposer,
  MessageGroup,
  OutgoingMessage,
} from "@/components/chat/primitives/MessagingPrimitives";

export const TelegramChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-telegram");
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
        contactName={data.contactName}
        contactAvatar={data.contactAvatar}
        contactStatus={data.contactStatus || "last seen recently"}
        backgroundColor={palette.surface}
        textColor={palette.text}
        subtextColor={palette.secondaryText}
        accentColor={palette.primary}
        borderColor={palette.border}
        avatarSize={tokens.dimensions.avatar}
        showVideoCall={false}
        showVoiceCall
        showMore
      />

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="December 15"
          backgroundColor={isDark ? "rgba(15,23,42,0.55)" : "rgba(0,0,0,0.12)"}
          textColor="#ffffff"
        />

        <MessageGroup>
          {data.messages.map((msg, idx) => {
            const nextSame = data.messages[idx + 1]?.sender === msg.sender;
            return msg.sender === "me" ? (
              <OutgoingMessage
                key={msg.id}
                text={msg.text}
                timestamp={msg.timestamp}
                status={msg.status}
                image={msg.image}
                replyTo={msg.replyTo}
                audioDuration={msg.audioDuration}
                reaction={msg.reaction}
                backgroundColor={palette.outgoingBubble!}
                textColor={palette.outgoingText!}
                metaColor={isDark ? "#9cc3e8" : "#4fae4e"}
                accentColor={palette.primary}
                tickColor={isDark ? "#9cc3e8" : "#4fae4e"}
                bubbleRadius={tokens.radius.bubble}
                groupedWithNext={nextSame}
              />
            ) : (
              <IncomingMessage
                key={msg.id}
                text={msg.text}
                timestamp={msg.timestamp}
                image={msg.image}
                replyTo={msg.replyTo}
                audioDuration={msg.audioDuration}
                reaction={msg.reaction}
                backgroundColor={palette.incomingBubble!}
                textColor={palette.incomingText!}
                metaColor={palette.secondaryText}
                accentColor={palette.primary}
                bubbleRadius={tokens.radius.bubble}
                groupedWithNext={nextSame}
              />
            );
          })}
        </MessageGroup>
      </ConversationBody>

      <MessageComposer
        placeholder="Message"
        backgroundColor={palette.surface}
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
