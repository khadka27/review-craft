import React from "react";
import { SendHorizontal, Smile, Video, Phone } from "lucide-react";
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

export const TeamsChat: React.FC<{ data: ChatData }> = ({ data }) => {
  const isDark = data.theme === "dark";
  const tokens = getPlatformTokens("chat-microsoft-teams");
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
      {/* Fluent Teams Header */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5 border-b shrink-0"
        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <ContactAvatar
            name={data.contactName}
            src={data.contactAvatar}
            size={tokens.dimensions.avatar}
            online
            ringColor={palette.surface}
          />
          <div className="min-w-0">
            <div className="font-semibold text-[14.5px] truncate">{data.contactName}</div>
            <div className="flex items-center gap-2 text-[11px]" style={{ color: palette.primary }}>
              <span className="font-semibold border-b-2 pb-0.5" style={{ borderColor: palette.primary }}>
                Chat
              </span>
              <span style={{ color: palette.secondaryText }}>Files</span>
              <span style={{ color: palette.secondaryText }}>Organization</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0" style={{ color: palette.primary }}>
          <Video className="w-4 h-4" />
          <Phone className="w-4 h-4" />
        </div>
      </div>

      <ConversationBody backgroundColor={palette.background}>
        <DateSeparator
          label="Today"
          backgroundColor="transparent"
          textColor={palette.secondaryText}
        />

        <ConversationDisclosure
          text="Simulated Microsoft Teams conversation UI for UX prototyping."
          backgroundColor={isDark ? "#252529" : "#edeff9"}
          textColor={palette.secondaryText}
        />

        <div className="space-y-3">
          {data.messages.map((msg) => {
            const isMe = msg.sender === "me";
            const author = isMe ? "You" : msg.senderName || data.contactName;
            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${isMe ? "justify-end" : "justify-start"}`}
              >
                {!isMe && (
                  <ContactAvatar
                    name={author}
                    src={data.contactAvatar}
                    size={28}
                  />
                )}
                <div className={`max-w-[78%] ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                  <div className="flex items-center gap-1.5 px-1 mb-0.5 text-[11px]" style={{ color: palette.secondaryText }}>
                    {!isMe && <span className="font-semibold">{author}</span>}
                    <span>{msg.timestamp}</span>
                  </div>
                  <div
                    className="px-3 py-2 text-[13.5px] leading-snug shadow-xs"
                    style={{
                      backgroundColor: isMe ? palette.outgoingBubble : palette.incomingBubble,
                      color: isMe ? palette.outgoingText : palette.incomingText,
                      borderRadius: `${tokens.radius.bubble || 8}px`,
                      border: `1px solid ${isMe ? "transparent" : palette.border}`,
                    }}
                  >
                    {msg.replyTo && (
                      <div
                        className="mb-1.5 px-2 py-1 rounded text-[11.5px] border-l-2"
                        style={{
                          backgroundColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                          borderColor: palette.primary,
                        }}
                      >
                        <div className="font-semibold">{msg.replyTo.senderName}</div>
                        <div className="truncate opacity-80">{msg.replyTo.text}</div>
                      </div>
                    )}
                    {msg.image && (
                      <div className="mb-1.5">
                        <MediaMessage src={msg.image} radius={6} />
                      </div>
                    )}
                    {msg.text && <p className="whitespace-pre-wrap break-words">{msg.text}</p>}
                  </div>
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

      {/* Fluent Teams Composer */}
      <div
        className="px-3 py-2.5 border-t shrink-0"
        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
      >
        <div
          className="rounded-md border px-3 py-2 flex items-center justify-between gap-2"
          style={{ backgroundColor: palette.background, borderColor: palette.border }}
        >
          <span className="text-[13px]" style={{ color: palette.secondaryText }}>
            Type a message
          </span>
          <div className="flex items-center gap-2" style={{ color: palette.primary }}>
            <Smile className="w-4 h-4" />
            <SendHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
