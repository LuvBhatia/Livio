import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { StreamChat } from "stream-chat";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import useAuthUser from "../hooks/useAuthUser";
import { getStreamToken, getUserFriends } from "../lib/api";
import PageLoader from "../components/PageLoader";
import Avatar from "../components/Avatar.jsx";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

function getOtherMember(channel, myId) {
  const members = channel?.state?.members || {};
  const list = Object.values(members);
  const other = list.find((m) => m?.user?.id && m.user.id !== myId);
  return other?.user || null;
}

export default function ChatsPage() {
  const navigate = useNavigate();
  const { authUser } = useAuthUser();

  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  const { data: friendsData = [], isLoading: friendsLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
    enabled: !!authUser,
  });

  const myId = useMemo(() => authUser?._id, [authUser]);

  useEffect(() => {
    let cancelled = false;
    let client;
    let onNewMessage;

    const init = async () => {
      if (!tokenData?.token || !authUser) return;
      setLoading(true);

      try {
        client = StreamChat.getInstance(STREAM_API_KEY);

        if (!client.userID) {
          await client.connectUser(
            {
              id: authUser._id,
              name: authUser.fullName,
              image: authUser.profilePic,
            },
            tokenData.token
          );
        }

        const filter = { type: "messaging", members: { $in: [authUser._id] } };
        const sort = [{ last_message_at: -1 }];

        const results = await client.queryChannels(filter, sort, {
          watch: true,
          state: true,
          presence: true,
          limit: 30,
        });

        if (cancelled) return;

        setChannels(results);

        onNewMessage = () => {
          client
            .queryChannels(filter, sort, { watch: true, state: true, presence: true, limit: 30 })
            .then((chs) => !cancelled && setChannels(chs))
            .catch(() => {});
        };
        client.on("message.new", onNewMessage);
      } catch (e) {
        console.error(e);
        toast.error("Could not load chats");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    init();

    return () => {
      cancelled = true;
      if (client && onNewMessage) {
        try {
          client.off("message.new", onNewMessage);
        } catch {
          // ignore
        }
      }
    };
  }, [tokenData, authUser]);

  if (loading || friendsLoading) return <PageLoader />;

  const channelByOtherId = new Map();
  for (const ch of channels) {
    const other = getOtherMember(ch, myId);
    if (other?.id) channelByOtherId.set(other.id, ch);
  }

  const friends = Array.isArray(friendsData) ? friendsData : [];
  const rows = friends
    .map((friend) => {
      const ch = channelByOtherId.get(friend._id);
      const lastMessage = ch?.state?.messages?.[ch.state.messages.length - 1];
      const preview = lastMessage?.text || (lastMessage ? "Attachment" : "Tap to start chatting");
      const unread = ch && typeof ch.countUnread === "function" ? ch.countUnread() : 0;
      const lastAt = ch?.data?.last_message_at ? new Date(ch.data.last_message_at).getTime() : 0;
      return { friend, preview, unread, lastAt };
    })
    .sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0) || a.friend.fullName.localeCompare(b.friend.fullName));

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-3xl space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Chats</h1>
          <p className="opacity-70 mt-1">All your friends and conversations in one place</p>
        </div>

        {rows.length === 0 ? (
          <div className="card bg-base-200">
            <div className="card-body">
              <p className="opacity-80">No friends yet. Add friends to start chatting.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {rows.map(({ friend, preview, unread }) => {
              return (
                <button
                  key={friend._id}
                  className="w-full text-left card bg-base-200 hover:shadow transition-shadow"
                  onClick={() => {
                    navigate(`/chat/${friend._id}`);
                  }}
                >
                  <div className="card-body p-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={friend?.profilePic} name={friend?.fullName} size={48} />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-semibold truncate">{friend?.fullName || "Chat"}</div>
                          {unread > 0 && (
                            <span className="badge badge-primary badge-sm">{unread}</span>
                          )}
                        </div>
                        <div className="text-sm opacity-70 truncate">{preview}</div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

