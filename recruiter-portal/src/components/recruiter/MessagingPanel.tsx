"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import { useAuth } from "@/hooks/useAuth";
import {
  API_BASE_URL,
  recruiterApi,
  type ConversationSummary,
  type DeveloperCandidate,
  type MessageItem,
} from "@/services/api";
import { acquireMessagingSocket, releaseMessagingSocket } from "@/services/messaging-socket";

type ReceiveMessagePayload = {
  messageId: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
};

type MessageSentPayload = {
  messageId: string;
  createdAt: string;
};

function getSocketOrigin() {
  return API_BASE_URL.replace(/\/api$/, "");
}

export function MessagingPanel() {
  const { token, user } = useAuth();
  const [developers, setDevelopers] = useState<DeveloperCandidate[]>([]);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [selectedDeveloperId, setSelectedDeveloperId] = useState("");
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const selectedConversationIdRef = useRef<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [isCreatingConversation, setIsCreatingConversation] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const selectedConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === selectedConversationId) ?? null,
    [conversations, selectedConversationId],
  );

  useEffect(() => {
    selectedConversationIdRef.current = selectedConversationId;
  }, [selectedConversationId]);

  const loadConversations = useCallback(async () => {
    const response = await recruiterApi.listConversations();
    setConversations(response.items);
    return response.items;
  }, []);

  const loadMessages = useCallback(async (conversationId: string) => {
    const response = await recruiterApi.listMessages(conversationId);
    setMessages(response.items);
  }, []);

  useEffect(() => {
    if (!token || !user) {
      setIsConnected(false);
      return;
    }

    const socket: Socket = acquireMessagingSocket(getSocketOrigin(), token);
    socketRef.current = socket;

    const handleConnect = () => {
      setIsConnected(true);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleError = (payload: { message?: string }) => {
      if (payload?.message) {
        setError(payload.message);
      }
    };

    const handleReceiveMessage = (payload: ReceiveMessagePayload) => {
      const incomingMessage: MessageItem = {
        id: payload.messageId,
        conversationId: payload.conversationId,
        senderId: payload.senderId,
        senderRole: payload.senderId === user.id ? user.role : "developer",
        body: payload.body,
        createdAt: payload.createdAt,
      };

      setConversations((current) =>
        [...current]
          .map((conversation) =>
            conversation.id === payload.conversationId
              ? {
                  ...conversation,
                  lastMessagePreview: payload.body,
                  lastMessageAt: payload.createdAt,
                }
              : conversation,
          )
          .sort((left, right) => {
            const leftTime = new Date(left.lastMessageAt ?? left.updatedAt).getTime();
            const rightTime = new Date(right.lastMessageAt ?? right.updatedAt).getTime();
            return rightTime - leftTime;
          }),
      );

      if (payload.conversationId === selectedConversationIdRef.current) {
        setMessages((current) => [...current, incomingMessage]);
      }
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("error", handleError);
    socket.on("receiveMessage", handleReceiveMessage);

    setIsConnected(socket.connected);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("error", handleError);
      socket.off("receiveMessage", handleReceiveMessage);
      releaseMessagingSocket();
    };
  }, [token, user]);

  useEffect(() => {
    async function bootstrap() {
      setIsBootstrapping(true);
      setError(null);

      try {
        const [developerResponse, conversationItems] = await Promise.all([
          recruiterApi.searchDevelopers({ limit: 100, offset: 0, sortBy: "name", sortOrder: "asc" }),
          loadConversations(),
        ]);

        setDevelopers(developerResponse.items);
        if (conversationItems.length > 0) {
          const firstConversationId = conversationItems[0].id;
          setSelectedConversationId(firstConversationId);
          await loadMessages(firstConversationId);
        }
      } catch (bootstrapError) {
        const message =
          bootstrapError instanceof Error
            ? bootstrapError.message
            : "Failed to load messaging state.";
        setError(message);
      } finally {
        setIsBootstrapping(false);
      }
    }

    void bootstrap();
  }, [loadConversations, loadMessages]);

  async function handleCreateConversation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedDeveloperId) {
      setError("Select a developer to start a conversation.");
      return;
    }

    setIsCreatingConversation(true);
    setError(null);

    try {
      const conversation = await recruiterApi.createConversation({
        developerId: selectedDeveloperId,
      });

      const refreshed = await loadConversations();
      setSelectedConversationId(conversation.id);
      await loadMessages(conversation.id);

      if (!refreshed.find((item) => item.id === conversation.id)) {
        setConversations((current) => [conversation, ...current]);
      }
    } catch (conversationError) {
      const message =
        conversationError instanceof Error
          ? conversationError.message
          : "Failed to create conversation.";
      setError(message);
    } finally {
      setIsCreatingConversation(false);
    }
  }

  async function handleSendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedConversationId) {
      setError("Select a conversation first.");
      return;
    }

    if (!newMessage.trim()) {
      setError("Message cannot be empty.");
      return;
    }

    const recipientId = selectedConversation?.developer?.id;
    const currentUser = user;

    if (!recipientId) {
      setError("Conversation participant is unavailable.");
      return;
    }

    if (!currentUser) {
      setError("You need to be signed in to send messages.");
      return;
    }

    const socket = socketRef.current;
    if (!socket || !isConnected) {
      setError("Live messaging is reconnecting. Please try again.");
      return;
    }

    setIsSending(true);
    setError(null);

    try {
      const trimmedBody = newMessage.trim();
      const created = await new Promise<MessageSentPayload>((resolve, reject) => {
        const timeout = setTimeout(() => {
          socket.off("messageSent", onMessageSent);
          socket.off("error", onSocketError);
          reject(new Error("Timed out while sending live message."));
        }, 8000);

        const onMessageSent = (payload: MessageSentPayload) => {
          clearTimeout(timeout);
          socket.off("error", onSocketError);
          resolve(payload);
        };

        const onSocketError = (payload: { message?: string }) => {
          clearTimeout(timeout);
          socket.off("messageSent", onMessageSent);
          reject(new Error(payload?.message ?? "Failed to send message."));
        };

        socket.once("messageSent", onMessageSent);
        socket.once("error", onSocketError);
        socket.emit("sendMessage", {
          recipientId,
          conversationId: selectedConversationId,
          body: trimmedBody,
        });
      });

      const localMessage: MessageItem = {
        id: created.messageId,
        conversationId: selectedConversationId,
        senderId: currentUser.id,
        senderRole: currentUser.role,
        body: trimmedBody,
        createdAt: created.createdAt,
      };

      setMessages((current) => [...current, localMessage]);
      setNewMessage("");
      setConversations((current) =>
        [...current]
          .map((conversation) =>
            conversation.id === selectedConversationId
              ? {
                  ...conversation,
                  lastMessagePreview: trimmedBody,
                  lastMessageAt: created.createdAt,
                }
              : conversation,
          )
          .sort((left, right) => {
            const leftTime = new Date(left.lastMessageAt ?? left.updatedAt).getTime();
            const rightTime = new Date(right.lastMessageAt ?? right.updatedAt).getTime();
            return rightTime - leftTime;
          }),
      );
    } catch (sendError) {
      const message =
        sendError instanceof Error ? sendError.message : "Failed to send message.";
      setError(message);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Messaging</h2>
        <div
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            isConnected
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-amber-200 bg-amber-50 text-amber-700"
          }`}
        >
          {isConnected ? "Connected live" : "Connecting"}
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-600">
        Start conversations with developers and exchange live socket-based messages.
      </p>

      <form onSubmit={handleCreateConversation} className="mt-5 flex flex-wrap gap-3">
        <select
          value={selectedDeveloperId}
          onChange={(event) => setSelectedDeveloperId(event.target.value)}
          className="min-w-64 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
        >
          <option value="">Select developer</option>
          {developers.map((developer) => (
            <option key={developer.id} value={developer.id}>
              {developer.name} ({developer.email})
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={isCreatingConversation || isBootstrapping}
          className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)] disabled:pointer-events-none disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
        >
          {isCreatingConversation ? "Creating..." : "Start conversation"}
        </button>
      </form>

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="space-y-2">
          {conversations.length === 0 ? (
            <p className="text-sm text-slate-600">No conversations yet.</p>
          ) : null}
          {conversations.map((conversation) => {
            const isSelected = conversation.id === selectedConversationId;
            return (
              <button
                key={conversation.id}
                onClick={async () => {
                  setSelectedConversationId(conversation.id);
                  await loadMessages(conversation.id);
                }}
                className={`w-full rounded-xl border px-3 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--surface-strong)]"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <p className="text-sm font-semibold text-slate-900">
                  {conversation.developer?.name ?? "Unknown developer"}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {conversation.lastMessagePreview ?? "No messages yet"}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          {selectedConversation ? (
            <>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                Conversation with {selectedConversation.developer?.name ?? "developer"}
              </h3>
              <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <p className="text-sm text-slate-600">No messages yet.</p>
                ) : null}
                {messages.map((message) => (
                  <article key={message.id} className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                      {message.senderRole}
                    </p>
                    <p className="mt-1 text-sm text-slate-900">{message.body}</p>
                  </article>
                ))}
              </div>
              <form onSubmit={handleSendMessage} className="mt-4 flex gap-3">
                <input
                  value={newMessage}
                  onChange={(event) => setNewMessage(event.target.value)}
                  placeholder="Write a message"
                  className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)] disabled:pointer-events-none disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
                >
                  {isSending ? "Sending..." : "Send"}
                </button>
              </form>
            </>
          ) : (
            <p className="text-sm text-slate-600">Select a conversation to view messages.</p>
          )}
        </div>
      </div>
    </section>
  );
}