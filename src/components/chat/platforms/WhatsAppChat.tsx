import React from "react";
import type { ChatData } from "@/types/chat";
import { getPlatformTokens, resolvePalette } from "@/design-tokens/platforms";
import {
  ConversationBody,
  ConversationDisclosure,
  ConversationHeader,
  DateSeparator,
  IncomingMessage,
  MessageComposer,
  MessageGroup,
  OutgoingMessage,
} from "@/components/chat/primitives/MessagingPrimitives";

export const WhatsAppChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-whatsapp");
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
        backgroundColor={isDark ? "#202c33" : "#008069"}
        textColor="#ffffff"
        subtextColor={isDark ? "#8696a0" : "rgba(255,255,255,0.82)"}
        accentColor="#ffffff"
        avatarSize={tokens.dimensions.avatar}
        showVideoCall
        showVoiceCall
        showMore
      />

      <ConversationBody
        backgroundColor={palette.background}
        backgroundPattern={
          isDark
            ? "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)"
            : "radial-gradient(rgba(17,27,33,0.045) 1px, transparent 1px)"
        }
      >
        <DateSeparator
          label="Today"
          backgroundColor={isDark ? "#182229" : "#e1f3fb"}
          textColor={isDark ? "#8696a0" : "#54656f"}
        />

        <ConversationDisclosure
          text="Simulated mockup conversation for UI design & preview purposes."
          backgroundColor={isDark ? "#182229" : "#ffeecd"}
          textColor={isDark ? "#ffd279" : "#54656f"}
        />

        <MessageGroup>
          {data.messages.map((msg, idx) => {
            const nextSame = data.messages[idx + 1]?.sender === msg.sender;
            return (
              <React.Fragment key={msg.id}>
                {msg.dateGroup && idx > 0 && (
                  <DateSeparator
                    label={msg.dateGroup}
                    backgroundColor={isDark ? "#182229" : "#e1f3fb"}
                    textColor={isDark ? "#8696a0" : "#54656f"}
                  />
                )}
                {msg.sender === "me" ? (
                  <OutgoingMessage
                    text={msg.text}
                    timestamp={msg.timestamp}
                    status={msg.status}
                    image={msg.image}
                    replyTo={msg.replyTo}
                    audioDuration={msg.audioDuration}
                    reaction={msg.reaction}
                    backgroundColor={palette.outgoingBubble!}
                    textColor={palette.outgoingText!}
                    metaColor={isDark ? "#8696a0" : "#667781"}
                    accentColor={palette.primary}
                    tickColor="#53bdeb"
                    bubbleRadius={tokens.radius.bubble}
                    groupedWithNext={nextSame}
                  />
                ) : (
                  <IncomingMessage
                    text={msg.text}
                    timestamp={msg.timestamp}
                    image={msg.image}
                    replyTo={msg.replyTo}
                    audioDuration={msg.audioDuration}
                    reaction={msg.reaction}
                    backgroundColor={palette.incomingBubble!}
                    textColor={palette.incomingText!}
                    metaColor={isDark ? "#8696a0" : "#667781"}
                    accentColor={palette.primary}
                    bubbleRadius={tokens.radius.bubble}
                    groupedWithNext={nextSame}
                  />
                )}
              </React.Fragment>
            );
          })}
        </MessageGroup>
      </ConversationBody>

      <MessageComposer
        placeholder="Message"
        backgroundColor={isDark ? "#0b141a" : "#efeae2"}
        inputBackground={isDark ? "#202c33" : "#ffffff"}
        textColor={palette.text}
        iconColor={palette.secondaryText}
        accentColor="#00a884"
        mode="mic"
      />
    </div>
  );
};
