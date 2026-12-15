export type ChatPlatform =
  | "whatsapp"
  | "messenger"
  | "instagram"
  | "telegram"
  | "discord"
  | "twitter"
  | "imessage"
  | "signal"
  | "slack"
  | "microsoft-teams"
  | "snapchat";

export interface ChatMessageReply {
  senderName: string;
  text: string;
}

export interface ChatMessage {
  id: string;
  text?: string;
  sender: "me" | "them";
  senderName?: string;
  timestamp: string;
  status?: "sent" | "delivered" | "read";
  image?: string;
  reaction?: string;
  replyTo?: ChatMessageReply;
  audioDuration?: string;
  dateGroup?: string;
}

export interface ChatData {
  id: string;
  platform: ChatPlatform;
  contactName: string;
  contactAvatar: string;
  contactStatus: string;
  messages: ChatMessage[];
  deviceMode: "mobile" | "desktop";
  theme: "light" | "dark";
}
