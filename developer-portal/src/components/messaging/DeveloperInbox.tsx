"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { API_BASE_URL, messagingApi, type ConversationSummary, type MessageItem } from "@/services/api";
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

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

export function DeveloperInbox() {
  const { user, token } = useAuth();
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const selectedConversationIdRef = useRef<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [liveNote, setLiveNote] = useState<string | null>(null);

  const selectedConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === selectedConversationId) ?? null,
    [conversations, selectedConversationId],
  );

  useEffect(() => {
    selectedConversationIdRef.current = selectedConversationId;
  }, [selectedConversationId]);

  useEffect(() => {
    async function loadInbox() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await messagingApi.listConversations();
        setConversations(response.items);

        if (response.items.length > 0) {
          const firstConversationId = response.items[0].id;
          setSelectedConversationId(firstConversationId);
          const messagesResponse = await messagingApi.listMessages(firstConversationId);
          setMessages(messagesResponse.items);
        }
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Failed to load inbox.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadInbox();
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
        senderRole: payload.senderId === user.id ? user.role : "recruiter",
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

      setLiveNote(`New message from ${payload.senderId}`);
      toast.success("New recruiter message received");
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
    const conversationId = selectedConversationId!;

    if (!conversationId) {
      return;
    }

    let cancelled = false;

    async function loadMessages() {
      try {
        const response = await messagingApi.listMessages(conversationId);
        if (!cancelled) {
          setMessages(response.items);
        }
      } catch (messageLoadError) {
        if (!cancelled) {
          setError(
            messageLoadError instanceof Error
              ? messageLoadError.message
              : "Failed to load conversation messages.",
          );
        }
      }
    }

    void loadMessages();

    return () => {
      cancelled = true;
    };
  }, [selectedConversationId]);

  async function handleSendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedConversationId) {
      setError("Select a conversation first.");
      return;
    }

    if (!draft.trim()) {
      setError("Message cannot be empty.");
      return;
    }

    const recipientId = selectedConversation?.recruiter?.id;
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
      const trimmedBody = draft.trim();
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
      setDraft("");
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
      toast.success("Reply sent");
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : "Failed to send message.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="rounded-xl border border-[var(--line)] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Live inbox
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[var(--gray-900)]">
            Real-time recruiter messages
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--gray-600)]">
            Connects to the NestJS messaging namespace and updates as recruiter messages arrive.
          </p>
        </div>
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

      {liveNote ? (
        <div className="mt-4 rounded-lg border border-[var(--line-subtle)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--gray-700)]">
          {liveNote}
        </div>
      ) : null}

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-[var(--gray-500)]">
            Conversations
          </p>
          <div className="space-y-2">
            {isLoading ? <p className="px-2 py-3 text-sm text-[var(--gray-600)]">Loading inbox...</p> : null}
            {!isLoading && conversations.length === 0 ? (
              <p className="px-2 py-3 text-sm text-[var(--gray-600)]">No recruiter conversations yet.</p>
            ) : null}
            {conversations.map((conversation) => {
              const otherParticipant = conversation.recruiter ?? conversation.developer;
              const isSelected = conversation.id === selectedConversationId;

              return (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() => setSelectedConversationId(conversation.id)}
                  className={`w-full rounded-xl border px-3 py-3 text-left transition ${
                    isSelected
                      ? "border-[var(--primary)] bg-[var(--primary-lightest)] shadow-sm"
                      : "border-transparent bg-white hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  <p className="text-sm font-semibold text-[var(--gray-900)]">
                    {otherParticipant?.name ?? "Conversation"}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--gray-600)]">
                    {conversation.lastMessagePreview ?? "No messages yet"}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
          {selectedConversation ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--line)] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                    Active thread
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[var(--gray-900)]">
                    {selectedConversation.recruiter?.name ?? "Recruiter"}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--gray-600)]">
                    {selectedConversation.recruiter?.email ?? "Awaiting participant details"}
                  </p>
                </div>
                <p className="text-xs font-medium text-[var(--gray-500)]">
                  Updated {formatDate(selectedConversation.updatedAt)}
                </p>
              </div>

              <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <p className="text-sm text-[var(--gray-600)]">No messages yet.</p>
                ) : null}
                {messages.map((message) => {
                  const isOwnMessage = message.senderId === user?.id;

                  return (
                    <article
                      key={message.id}
                      className={`max-w-[80%] rounded-2xl border px-4 py-3 shadow-sm ${
                        isOwnMessage
                          ? "ml-auto border-[var(--primary)] bg-[var(--primary)] text-white"
                          : "border-[var(--line)] bg-white text-[var(--gray-900)]"
                      }`}
                    >
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                          isOwnMessage ? "text-white/80" : "text-[var(--gray-500)]"
                        }`}
                      >
                        {message.senderRole}
                      </p>
                      <p className="mt-2 text-sm leading-6">{message.body}</p>
                      <p className={`mt-2 text-[11px] ${isOwnMessage ? "text-white/75" : "text-[var(--gray-500)]"}`}>
                        {formatDate(message.createdAt)}
                      </p>
                    </article>
                  );
                })}
              </div>

              <form onSubmit={handleSendMessage} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Write a reply"
                  className="flex-1 rounded-md border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--gray-900)] outline-none transition focus:ring-2 focus:ring-[var(--primary)]"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-light)] disabled:pointer-events-none disabled:opacity-60"
                >
                  {isSending ? "Sending..." : "Send reply"}
                </button>
              </form>
            </>
          ) : (
            <div className="flex min-h-72 items-center justify-center rounded-xl border border-dashed border-[var(--line)] bg-white p-8 text-center">
              <div>
                <h3 className="text-lg font-semibold text-[var(--gray-900)]">Select a conversation</h3>
                <p className="mt-2 text-sm text-[var(--gray-600)]">
                  Open a recruiter thread to read the live message history and reply.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}