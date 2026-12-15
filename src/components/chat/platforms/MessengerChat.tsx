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

export const MessengerChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-messenger");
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
        contactStatus={data.contactStatus || "Active now"}
        backgroundColor={palette.surface}
        textColor={palette.text}
        subtextColor={palette.secondaryText}
        accentColor={palette.primary}
        borderColor={palette.border}
        iosChevron
        online
        avatarSize={tokens.dimensions.avatar}
        showVideoCall
        showVoiceCall
      />

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="Messenger Mockup"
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
                metaColor="rgba(255,255,255,0.75)"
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
        placeholder="Message"
        backgroundColor={palette.surface}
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
