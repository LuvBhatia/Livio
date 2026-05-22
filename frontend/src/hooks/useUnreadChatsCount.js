import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import useAuthUser from "./useAuthUser";
import { getStreamToken } from "../lib/api";
import { ensureStreamConnected, getStreamChatClient } from "../lib/streamClient";

function sumUnread(channels) {
  if (!Array.isArray(channels)) return 0;
  let total = 0;
  for (const ch of channels) {
    try {
      total += typeof ch.countUnread === "function" ? ch.countUnread() : 0;
    } catch {
      // ignore
    }
  }
  return total;
}

export default function useUnreadChatsCount() {
  const { authUser } = useAuthUser();
  const [unread, setUnread] = useState(0);

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
    staleTime: 1000 * 60 * 10,
  });

  useEffect(() => {
    let unsub = null;
    let cancelled = false;

    async function init() {
      if (!authUser || !tokenData?.token) return;

      const client = await ensureStreamConnected({
        user: {
          id: authUser._id,
          name: authUser.fullName,
          image: authUser.profilePic,
        },
        token: tokenData.token,
      });

      if (cancelled) return;

      const filter = { type: "messaging", members: { $in: [authUser._id] } };
      const sort = [{ last_message_at: -1 }];

      const fetchAndUpdate = async () => {
        try {
          const channels = await client.queryChannels(filter, sort, {
            state: true,
            watch: false,
            presence: false,
            limit: 50,
          });
          if (!cancelled) setUnread(sumUnread(channels));
        } catch {
          if (!cancelled) setUnread(0);
        }
      };

      await fetchAndUpdate();

      let timer = null;
      const handler = () => {
        if (timer) return;
        timer = setTimeout(() => {
          timer = null;
          fetchAndUpdate();
        }, 250);
      };

      client.on("message.new", handler);
      client.on("notification.message_new", handler);
      client.on("notification.mark_read", handler);
      client.on("message.read", handler);

      unsub = () => {
        try {
          client.off("message.new", handler);
          client.off("notification.message_new", handler);
          client.off("notification.mark_read", handler);
          client.off("message.read", handler);
        } catch {
          // ignore
        }
        if (timer) clearTimeout(timer);
      };
    }

    init().catch(() => setUnread(0));

    return () => {
      cancelled = true;
      if (unsub) unsub();
    };
  }, [authUser, tokenData?.token]);

  // Touch singleton so it exists early (no side effects).
  useEffect(() => {
    getStreamChatClient();
  }, []);

  return authUser ? unread : 0;
}

