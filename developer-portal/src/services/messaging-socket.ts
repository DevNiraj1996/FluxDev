import { io, type Socket } from "socket.io-client";

let messagingSocket: Socket | null = null;
let activeToken: string | null = null;
let activeConsumers = 0;
let disconnectTimer: ReturnType<typeof setTimeout> | null = null;

function clearDisconnectTimer() {
  if (disconnectTimer) {
    clearTimeout(disconnectTimer);
    disconnectTimer = null;
  }
}

export function acquireMessagingSocket(socketOrigin: string, token: string) {
  clearDisconnectTimer();
  activeConsumers += 1;

  if (!messagingSocket || activeToken !== token) {
    if (messagingSocket) {
      messagingSocket.disconnect();
    }

    messagingSocket = io(`${socketOrigin}/messaging`, {
      auth: { token },
      transports: ["websocket", "polling"],
      withCredentials: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 500,
    });
    activeToken = token;
  }

  return messagingSocket;
}

export function releaseMessagingSocket(disconnectDelayMs = 1200) {
  activeConsumers = Math.max(0, activeConsumers - 1);

  if (activeConsumers > 0 || !messagingSocket) {
    return;
  }

  clearDisconnectTimer();
  disconnectTimer = setTimeout(() => {
    if (activeConsumers === 0 && messagingSocket) {
      messagingSocket.disconnect();
      messagingSocket = null;
      activeToken = null;
    }
    disconnectTimer = null;
  }, disconnectDelayMs);
}
