import React from "react";
import type { ChatMessageReply } from "@/types/chat";
import {
  BackArrowAndroidIcon,
  BackChevronIcon,
  CameraVectorIcon,
  DoubleTickVectorIcon,
  MicVectorIcon,
  MoreDotsVectorIcon,
  PhoneCallVectorIcon,
  PlusCircleVectorIcon,
  SendArrowVectorIcon,
  SmileyVectorIcon,
  VideoCallVectorIcon,
} from "@/components/platforms/primitives/PlatformVectors";

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const ContactAvatar: React.FC<{
  name: string;
  src?: string;
  size?: number;
  online?: boolean;
  ringColor?: string;
}> = ({ name, src, size = 36, online = false, ringColor = "#ffffff" }) => {
  return (
    <div
      className="relative shrink-0 rounded-full overflow-hidden flex items-center justify-center font-semibold"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: "#e2e8f0",
        color: "#334155",
        fontSize: `${Math.round(size * 0.36)}px`,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <span>{initialsFromName(name)}</span>
      )}
      {online && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "0px",
            right: "0px",
            width: "10px",
            height: "10px",
            borderRadius: "9999px",
            backgroundColor: "#22c55e",
            border: `2px solid ${ringColor}`,
          }}
        />
      )}
    </div>
  );
};

export const ConversationHeader: React.FC<{
  contactName: string;
  contactAvatar?: string;
  contactStatus?: string;
  backgroundColor: string;
  textColor: string;
  subtextColor: string;
  accentColor: string;
  borderColor?: string;
  iosChevron?: boolean;
  centered?: boolean;
  avatarSize?: number;
  showVideoCall?: boolean;
  showVoiceCall?: boolean;
  showMore?: boolean;
  online?: boolean;
}> = ({
  contactName,
  contactAvatar,
  contactStatus,
  backgroundColor,
  textColor,
  subtextColor,
  accentColor,
  borderColor = "transparent",
  iosChevron = false,
  centered = false,
  avatarSize = 36,
  showVideoCall = true,
  showVoiceCall = true,
  showMore = false,
  online = false,
}) => {
  return (
    <header
      className="shrink-0 w-full flex items-center justify-between px-3 select-none"
      style={{
        minHeight: centered ? "60px" : "54px",
        paddingTop: "6px",
        paddingBottom: "6px",
        backgroundColor,
        color: textColor,
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <div className="flex items-center gap-2 min-w-0">
        {iosChevron ? (
          <BackChevronIcon color={accentColor} size={22} />
        ) : (
          <BackArrowAndroidIcon color={textColor} size={20} />
        )}
        {!centered && (
          <ContactAvatar
            name={contactName}
            src={contactAvatar}
            size={avatarSize}
            online={online}
            ringColor={backgroundColor}
          />
        )}
        {!centered && (
          <div className="min-w-0 flex flex-col">
            <span
              className="truncate"
              style={{ fontSize: "15px", fontWeight: 600, lineHeight: 1.2 }}
            >
              {contactName}
            </span>
            {contactStatus && (
              <span
                className="truncate"
                style={{ fontSize: "11px", color: subtextColor, lineHeight: 1.2, marginTop: "2px" }}
              >
                {contactStatus}
              </span>
            )}
          </div>
        )}
      </div>

      {centered && (
        <div className="flex flex-col items-center justify-center min-w-0">
          <ContactAvatar
            name={contactName}
            src={contactAvatar}
            size={32}
            online={online}
            ringColor={backgroundColor}
          />
          <span
            className="truncate max-w-[160px]"
            style={{ fontSize: "11px", fontWeight: 600, marginTop: "2px", lineHeight: 1.15 }}
          >
            {contactName}
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 shrink-0" style={{ color: accentColor }}>
        {showVideoCall && <VideoCallVectorIcon color={accentColor} size={20} />}
        {showVoiceCall && <PhoneCallVectorIcon color={accentColor} size={18} />}
        {showMore && <MoreDotsVectorIcon color={textColor} size={18} />}
      </div>
    </header>
  );
};

export const ConversationDisclosure: React.FC<{
  text: string;
  backgroundColor: string;
  textColor: string;
}> = ({ text, backgroundColor, textColor }) => (
  <div className="w-full flex justify-center my-2 px-3">
    <div
      className="text-center rounded-lg px-3 py-1.5 max-w-[88%]"
      style={{
        backgroundColor,
        color: textColor,
        fontSize: "11px",
        lineHeight: 1.35,
      }}
    >
      {text}
    </div>
  </div>
);

export const DateSeparator: React.FC<{
  label: string;
  backgroundColor?: string;
  textColor?: string;
}> = ({ label, backgroundColor = "rgba(15, 23, 42, 0.08)", textColor = "#475569" }) => (
  <div className="w-full flex justify-center my-2">
    <span
      className="px-2.5 py-0.5 rounded-full font-medium"
      style={{
        backgroundColor,
        color: textColor,
        fontSize: "11px",
        lineHeight: 1.3,
      }}
    >
      {label}
    </span>
  </div>
);

export const ReplyPreview: React.FC<{
  reply: ChatMessageReply;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
}> = ({ reply, accentColor, backgroundColor, textColor }) => (
  <div
    className="mb-1.5 rounded-md px-2 py-1 border-l-[3px]"
    style={{
      borderLeftColor: accentColor,
      backgroundColor,
    }}
  >
    <div style={{ fontSize: "11px", fontWeight: 600, color: accentColor, lineHeight: 1.2 }}>
      {reply.senderName}
    </div>
    <div
      className="truncate"
      style={{ fontSize: "11px", color: textColor, opacity: 0.85, lineHeight: 1.25 }}
    >
      {reply.text}
    </div>
  </div>
);

export const MediaMessage: React.FC<{
  src: string;
  alt?: string;
  radius?: number;
}> = ({ src, alt = "Sample chat media", radius = 10 }) => (
  <div className="mb-1.5 overflow-hidden" style={{ borderRadius: `${radius}px` }}>
    <img src={src} alt={alt} className="w-full max-h-[210px] object-cover" />
  </div>
);

export const AudioMessage: React.FC<{
  duration?: string;
  accentColor: string;
  textColor: string;
}> = ({ duration = "0:18", accentColor, textColor }) => (
  <div className="flex items-center gap-2.5 py-0.5 min-w-[165px]">
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
      style={{ backgroundColor: accentColor }}
    >
      <svg width="11" height="11" viewBox="0 0 12 12" fill="#ffffff" aria-hidden="true">
        <path d="M3 2l7 4-7 4V2Z" />
      </svg>
    </div>
    <div className="flex-1 flex items-center gap-[2px] h-4">
      {[4, 8, 12, 6, 14, 10, 5, 13, 9, 7, 12, 8, 5, 10].map((h, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full"
          style={{
            height: `${h}px`,
            backgroundColor: i < 7 ? accentColor : textColor,
            opacity: i < 7 ? 0.95 : 0.35,
          }}
        />
      ))}
    </div>
    <span style={{ fontSize: "11px", color: textColor, opacity: 0.8 }}>{duration}</span>
  </div>
);

export const ReactionGroup: React.FC<{
  reaction: string;
  backgroundColor: string;
  borderColor: string;
}> = ({ reaction, backgroundColor, borderColor }) => (
  <span
    className="inline-flex items-center px-1.5 py-0.5 rounded-full shadow-xs"
    style={{
      backgroundColor,
      border: `1px solid ${borderColor}`,
      fontSize: "11px",
      lineHeight: 1.1,
    }}
  >
    {reaction}
  </span>
);

export const IncomingMessage: React.FC<{
  text?: string;
  timestamp: string;
  image?: string;
  replyTo?: ChatMessageReply;
  audioDuration?: string;
  reaction?: string;
  backgroundColor: string;
  textColor: string;
  metaColor: string;
  accentColor: string;
  bubbleRadius?: number;
  groupedWithNext?: boolean;
}> = ({
  text,
  timestamp,
  image,
  replyTo,
  audioDuration,
  reaction,
  backgroundColor,
  textColor,
  metaColor,
  accentColor,
  bubbleRadius = 16,
  groupedWithNext = false,
}) => (
  <div className="flex justify-start" style={{ marginBottom: groupedWithNext ? "2px" : "8px" }}>
    <div
      className="relative max-w-[78%] px-3 py-2 shadow-xs"
      style={{
        backgroundColor,
        color: textColor,
        borderRadius: `${bubbleRadius}px`,
        borderBottomLeftRadius: groupedWithNext ? "6px" : `${bubbleRadius}px`,
      }}
    >
      {replyTo && (
        <ReplyPreview
          reply={replyTo}
          accentColor={accentColor}
          backgroundColor="rgba(0,0,0,0.06)"
          textColor={textColor}
        />
      )}
      {image && <MediaMessage src={image} />}
      {audioDuration && (
        <AudioMessage duration={audioDuration} accentColor={accentColor} textColor={textColor} />
      )}
      {text && (
        <p className="whitespace-pre-wrap break-words" style={{ fontSize: "14.5px", lineHeight: 1.35 }}>
          {text}
        </p>
      )}
      <div className="flex items-center justify-end gap-1 mt-0.5">
        <span style={{ fontSize: "10.5px", color: metaColor, lineHeight: 1 }}>{timestamp}</span>
      </div>
      {reaction && (
        <div className="mt-1">
          <ReactionGroup
            reaction={reaction}
            backgroundColor={backgroundColor}
            borderColor="rgba(0,0,0,0.1)"
          />
        </div>
      )}
    </div>
  </div>
);

export const OutgoingMessage: React.FC<{
  text?: string;
  timestamp: string;
  status?: "sent" | "delivered" | "read";
  image?: string;
  replyTo?: ChatMessageReply;
  audioDuration?: string;
  reaction?: string;
  backgroundColor: string;
  textColor: string;
  metaColor: string;
  accentColor: string;
  tickColor?: string;
  showTicks?: boolean;
  bubbleRadius?: number;
  groupedWithNext?: boolean;
}> = ({
  text,
  timestamp,
  status = "read",
  image,
  replyTo,
  audioDuration,
  reaction,
  backgroundColor,
  textColor,
  metaColor,
  accentColor,
  tickColor = "#53bdeb",
  showTicks = true,
  bubbleRadius = 16,
  groupedWithNext = false,
}) => (
  <div className="flex justify-end" style={{ marginBottom: groupedWithNext ? "2px" : "8px" }}>
    <div
      className="relative max-w-[78%] px-3 py-2 shadow-xs"
      style={{
        backgroundColor,
        color: textColor,
        borderRadius: `${bubbleRadius}px`,
        borderBottomRightRadius: groupedWithNext ? "6px" : `${bubbleRadius}px`,
      }}
    >
      {replyTo && (
        <ReplyPreview
          reply={replyTo}
          accentColor={accentColor}
          backgroundColor="rgba(0,0,0,0.08)"
          textColor={textColor}
        />
      )}
      {image && <MediaMessage src={image} />}
      {audioDuration && (
        <AudioMessage duration={audioDuration} accentColor="#ffffff" textColor={textColor} />
      )}
      {text && (
        <p className="whitespace-pre-wrap break-words" style={{ fontSize: "14.5px", lineHeight: 1.35 }}>
          {text}
        </p>
      )}
      <div className="flex items-center justify-end gap-1 mt-0.5">
        <span style={{ fontSize: "10.5px", color: metaColor, lineHeight: 1 }}>{timestamp}</span>
        {showTicks && (
          <DoubleTickVectorIcon
            single={status === "sent"}
            color={status === "read" ? tickColor : metaColor}
          />
        )}
      </div>
      {reaction && (
        <div className="mt-1 flex justify-end">
          <ReactionGroup
            reaction={reaction}
            backgroundColor="#ffffff"
            borderColor="rgba(0,0,0,0.12)"
          />
        </div>
      )}
    </div>
  </div>
);

export const ConversationBody: React.FC<{
  backgroundColor: string;
  backgroundPattern?: string;
  children: React.ReactNode;
}> = ({ backgroundColor, backgroundPattern, children }) => (
  <div
    className="flex-1 min-h-0 overflow-y-auto px-3 py-2.5 flex flex-col"
    style={{
      backgroundColor,
      backgroundImage: backgroundPattern,
    }}
  >
    {children}
  </div>
);

export const MessageGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col">{children}</div>
);

export const MessageComposer: React.FC<{
  placeholder?: string;
  backgroundColor: string;
  inputBackground: string;
  textColor: string;
  iconColor: string;
  accentColor: string;
  borderColor?: string;
  mode?: "send" | "mic";
}> = ({
  placeholder = "Message",
  backgroundColor,
  inputBackground,
  textColor,
  iconColor,
  accentColor,
  borderColor = "transparent",
  mode = "mic",
}) => (
  <footer
    className="shrink-0 w-full px-2.5 py-2 flex items-center gap-2 select-none"
    style={{
      minHeight: "52px",
      backgroundColor,
      borderTop: `1px solid ${borderColor}`,
    }}
  >
    <PlusCircleVectorIcon color={iconColor} size={22} />
    <div
      className="flex-1 flex items-center justify-between px-3 py-1.5 rounded-full"
      style={{
        backgroundColor: inputBackground,
        color: textColor,
        fontSize: "14px",
        lineHeight: 1.25,
        minHeight: "36px",
      }}
    >
      <div className="flex items-center gap-2 opacity-65">
        <SmileyVectorIcon color={iconColor} size={18} />
        <span>{placeholder}</span>
      </div>
      <CameraVectorIcon color={iconColor} size={18} />
    </div>
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
      style={{ backgroundColor: accentColor }}
    >
      {mode === "send" ? (
        <SendArrowVectorIcon color="#ffffff" size={16} />
      ) : (
        <MicVectorIcon color="#ffffff" size={17} />
      )}
    </div>
  </footer>
);
