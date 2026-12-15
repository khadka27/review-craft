import React from "react";
import { Lock } from "lucide-react";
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

export const SignalChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-signal");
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
        contactStatus={data.contactStatus || "Disappearing · 1 week"}
        backgroundColor={palette.surface}
        textColor={palette.text}
        subtextColor={palette.secondaryText}
        accentColor={palette.primary}
        borderColor={palette.border}
        avatarSize={tokens.dimensions.avatar}
        showVideoCall
        showVoiceCall
        showMore
      />

      <ConversationBody backgroundColor={palette.background}>
        <div className="flex items-center justify-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium"
            style={{
              backgroundColor: isDark ? "#1f232b" : "#edf2ff",
              color: isDark ? "#93c5fd" : "#1d4ed8",
            }}
          >
            <Lock className="w-3 h-3" />
            <span>Private UI layout · Disappearing messages sample</span>
          </span>
        </div>

        <ConversationDisclosure
          text="Simulated Signal-style conversation mockup for interface testing only."
          backgroundColor={isDark ? "#1e2025" : "#f1f5f9"}
          textColor={palette.secondaryText}
        />

        <MessageGroup>
          {data.messages.map((msg, idx) => {
            const nextSame = data.messages[idx + 1]?.sender === msg.sender;
            return (
              <React.Fragment key={msg.id}>
                {msg.dateGroup && idx > 0 && (
                  <DateSeparator
                    label={msg.dateGroup}
                    backgroundColor="transparent"
                    textColor={palette.secondaryText}
                  />
                )}
                {msg.sender === "me" ? (
                  <OutgoingMessage
                    text={msg.text}
                    timestamp={msg.timestamp}
                    status={msg.status}
                    image={msg.image}
                    reaction={msg.reaction}
                    replyTo={msg.replyTo}
                    backgroundColor={palette.outgoingBubble || "#2c6bed"}
                    textColor={palette.outgoingText || "#ffffff"}
                    metaColor="rgba(255,255,255,0.78)"
                    accentColor={palette.primary}
                    tickColor="#ffffff"
                    bubbleRadius={tokens.radius.bubble || 18}
                    groupedWithNext={nextSame}
                  />
                ) : (
                  <IncomingMessage
                    text={msg.text}
                    timestamp={msg.timestamp}
                    image={msg.image}
                    reaction={msg.reaction}
                    replyTo={msg.replyTo}
                    backgroundColor={palette.incomingBubble || "#e9eaee"}
                    textColor={palette.incomingText || "#1b1c1f"}
                    metaColor={palette.secondaryText}
                    accentColor={palette.primary}
                    bubbleRadius={tokens.radius.bubble || 18}
                    groupedWithNext={nextSame}
                  />
                )}
              </React.Fragment>
            );
          })}
        </MessageGroup>
      </ConversationBody>

      <MessageComposer
        placeholder="Signal message"
        backgroundColor={palette.surface}
        inputBackground={palette.secondarySurface || "#e9eaee"}
        textColor={palette.text}
        iconColor={palette.secondaryText}
        accentColor={palette.primary}
        borderColor={palette.border}
        mode="send"
      />
    </div>
  );
};
