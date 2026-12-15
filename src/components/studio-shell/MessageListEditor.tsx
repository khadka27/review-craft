"use client";

import React, { useState } from "react";
import {
  GripVertical,
  Plus,
  Trash2,
  Copy,
  ChevronDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type { ChatMessage } from "@/types/chat";

interface MessageListEditorProps {
  messages: ChatMessage[];
  focusedMessageId?: string | null;
  onChange: (nextMessages: ChatMessage[]) => void;
}

export const MessageListEditor: React.FC<MessageListEditorProps> = ({
  messages,
  focusedMessageId,
  onChange,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(
    focusedMessageId || messages[0]?.id || null
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  React.useEffect(() => {
    if (focusedMessageId) {
      setExpandedId(focusedMessageId);
    }
  }, [focusedMessageId]);

  const updateMsg = (id: string, patch: Partial<ChatMessage>) => {
    onChange(messages.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const addMessage = () => {
    const lastSender = messages[messages.length - 1]?.sender;
    const nextSender: "me" | "them" = lastSender === "me" ? "them" : "me";
    const id = `msg-${Date.now()}`;
    const newMsg: ChatMessage = {
      id,
      sender: nextSender,
      text: "New sample message",
      timestamp: "10:45 AM",
      status: "read",
    };
    onChange([...messages, newMsg]);
    setExpandedId(id);
  };

  const duplicateMessage = (msg: ChatMessage) => {
    const id = `msg-${Date.now()}-${Math.floor(Math.random() * 100)}`;
    const idx = messages.findIndex((m) => m.id === msg.id);
    const copy = { ...msg, id };
    const next = [...messages];
    next.splice(idx + 1, 0, copy);
    onChange(next);
    setExpandedId(id);
  };

  const deleteMessage = (id: string) => {
    if (messages.length <= 1) return;
    onChange(messages.filter((m) => m.id !== id));
  };

  const moveMessage = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= messages.length) return;
    const next = [...messages];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#111827]">
          Messages ({messages.length})
        </span>
        <button
          type="button"
          onClick={addMessage}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] text-[#059669] hover:bg-[#059669] hover:text-white text-xs font-semibold transition-colors min-h-[34px]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add message</span>
        </button>
      </div>

      <div className="space-y-2">
        {messages.map((msg, index) => {
          const isOpen = expandedId === msg.id;
          return (
            <div
              key={msg.id}
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null && dragIndex !== index) {
                  const next = [...messages];
                  const [moved] = next.splice(dragIndex, 1);
                  next.splice(index, 0, moved);
                  onChange(next);
                }
                setDragIndex(null);
              }}
              className={`rounded-lg border transition-colors ${
                isOpen ? "border-[#059669]/50 bg-[#F8FAFC]" : "border-[#E2E8F0] bg-white"
              }`}
            >
              {/* Compact Row Header */}
              <div className="flex items-center gap-2 px-2.5 py-2">
                <span
                  className="cursor-grab text-[#64748B] shrink-0"
                  title="Drag to reorder"
                  aria-hidden="true"
                >
                  <GripVertical className="w-4 h-4" />
                </span>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : msg.id)}
                  className="flex-1 min-w-0 text-left flex items-center gap-2"
                >
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                      msg.sender === "me"
                        ? "bg-[#ECFDF5] text-[#059669]"
                        : "bg-slate-100 text-[#64748B]"
                    }`}
                  >
                    {msg.sender === "me" ? "You" : "Them"}
                  </span>
                  <span className="text-xs text-[#111827] truncate flex-1">
                    {msg.text || "(Media message)"}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#64748B] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Expanded Message Editor */}
              {isOpen && (
                <div className="px-3 pb-3 pt-1.5 border-t border-[#E2E8F0] space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateMsg(msg.id, { sender: "them" })}
                      className={`h-9 rounded-lg text-xs font-medium border ${
                        msg.sender === "them"
                          ? "bg-[#111827] text-white border-[#111827]"
                          : "bg-white text-[#64748B] border-[#E2E8F0]"
                      }`}
                    >
                      Incoming (Them)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateMsg(msg.id, { sender: "me" })}
                      className={`h-9 rounded-lg text-xs font-medium border ${
                        msg.sender === "me"
                          ? "bg-[#059669] text-white border-[#059669]"
                          : "bg-white text-[#64748B] border-[#E2E8F0]"
                      }`}
                    >
                      Outgoing (You)
                    </button>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-[#64748B] mb-1">
                      Message text
                    </label>
                    <textarea
                      rows={2}
                      value={msg.text || ""}
                      onChange={(e) => updateMsg(msg.id, { text: e.target.value })}
                      className="w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#059669]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[12px] font-medium text-[#64748B] mb-1">
                        Timestamp
                      </label>
                      <input
                        type="text"
                        value={msg.timestamp}
                        onChange={(e) => updateMsg(msg.id, { timestamp: e.target.value })}
                        className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#111827]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#64748B] mb-1">
                        Reaction emoji
                      </label>
                      <input
                        type="text"
                        value={msg.reaction || ""}
                        placeholder="e.g. 👍"
                        onChange={(e) => updateMsg(msg.id, { reaction: e.target.value })}
                        className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#111827]"
                      />
                    </div>
                  </div>

                  {/* Keyboard Reorder + Duplicate + Delete */}
                  <div className="flex items-center justify-between pt-1 border-t border-[#E2E8F0]/70">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveMessage(index, -1)}
                        disabled={index === 0}
                        aria-label="Move message up"
                        className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-200/70 disabled:opacity-35"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveMessage(index, 1)}
                        disabled={index === messages.length - 1}
                        aria-label="Move message down"
                        className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-200/70 disabled:opacity-35"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => duplicateMessage(msg)}
                        aria-label="Duplicate message"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs text-[#64748B] hover:bg-slate-200/70"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Duplicate</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMessage(msg.id)}
                        disabled={messages.length <= 1}
                        aria-label="Delete message"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs text-rose-600 hover:bg-rose-50 disabled:opacity-35"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
