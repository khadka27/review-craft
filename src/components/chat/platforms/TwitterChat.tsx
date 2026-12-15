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

export const TwitterChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-twitter");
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
        contactStatus={data.contactStatus}
        backgroundColor={palette.surface}
        textColor={palette.text}
        subtextColor={palette.secondaryText}
        accentColor={palette.text}
        borderColor={palette.border}
        avatarSize={tokens.dimensions.avatar}
        showVideoCall={false}
        showVoiceCall={false}
        showMore
      />

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="X Direct Messages"
          backgroundColor="transparent"
          textColor={palette.secondaryText}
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
                metaColor="rgba(255,255,255,0.78)"
                accentColor="#ffffff"
                showTicks={false}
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
        placeholder="Start a new message"
        backgroundColor={palette.background}
        inputBackground={palette.secondarySurface!}
        textColor={palette.text}
        iconColor={palette.primary}
        accentColor={palette.primary}
        borderColor={palette.border}
        mode="send"
      />
    </div>
  );
};
