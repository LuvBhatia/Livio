import { StreamChat } from "stream-chat";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

let clientSingleton = null;
let connectedUserId = null;
let connectPromise = null;

export function getStreamChatClient() {
  if (!clientSingleton) clientSingleton = StreamChat.getInstance(STREAM_API_KEY);
  return clientSingleton;
}

export async function ensureStreamConnected({ user, token }) {
  const client = getStreamChatClient();
  const userId = user?.id;
  if (!userId || !token) throw new Error("Missing user or token");

  if (connectedUserId === userId && client.userID) return client;

  if (connectPromise) return await connectPromise;

  connectPromise = (async () => {
    // If another user was connected, disconnect first.
    if (client.userID && connectedUserId && connectedUserId !== userId) {
      try {
        await client.disconnectUser();
      } catch {
        // ignore
      }
    }

    await client.connectUser(user, token);
    connectedUserId = userId;
    return client;
  })();

  try {
    return await connectPromise;
  } finally {
    connectPromise = null;
  }
}

