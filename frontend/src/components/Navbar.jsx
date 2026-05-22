import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { BellIcon, LogOutIcon, MessageSquareIcon, ShipWheelIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import ThemeSelector from "./ThemeSelector";
import useLogout from "../hooks/useLogout";
import Avatar from "./Avatar";
import { getFriendRequests } from "../lib/api";
import useUnreadChatsCount from "../hooks/useUnreadChatsCount";

const Navbar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const isChatPage = location.pathname?.startsWith("/chat");
  const unreadChats = useUnreadChatsCount();

  const { data: friendRequests } = useQuery({
    queryKey: ["friendRequests"],
    queryFn: getFriendRequests,
    enabled: !!authUser,
    refetchInterval: 5000,
    refetchIntervalInBackground: true,
  });
  const incomingCount = friendRequests?.incomingReqs?.length || 0;

  // const queryClient = useQueryClient();
  // const { mutate: logoutMutation } = useMutation({
  //   mutationFn: logout,
  //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ["authUser"] }),
  // });

  const { logoutMutation } = useLogout();

  return (
    <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end w-full">
          {/* LOGO - ONLY IN THE CHAT PAGE */}
          {isChatPage && (
            <div className="pl-5">
              <Link to="/" className="flex items-center gap-2.5">
                <ShipWheelIcon className="size-9 text-primary" />
                <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary  tracking-wider">
                  LIVIO
                </span>
              </Link>
            </div>
          )}

          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            <Link to={"/chats"}>
              <button className="btn btn-ghost btn-circle relative">
                <MessageSquareIcon className="h-6 w-6 text-base-content opacity-70" />
                {unreadChats > 0 && (
                  <span className="absolute -top-1 -right-1 badge badge-primary badge-sm">
                    {unreadChats}
                  </span>
                )}
              </button>
            </Link>
            <Link to={"/notifications"}>
              <button className="btn btn-ghost btn-circle relative">
                <BellIcon className="h-6 w-6 text-base-content opacity-70" />
                {incomingCount > 0 && (
                  <span className="absolute -top-1 -right-1 badge badge-primary badge-sm">
                    {incomingCount}
                  </span>
                )}
              </button>
            </Link>
          </div>

          {/* TODO */}
          <ThemeSelector />

          <Avatar src={authUser?.profilePic} name={authUser?.fullName} size={36} />

          {/* Logout button */}
          <button className="btn btn-ghost btn-circle" onClick={logoutMutation}>
            <LogOutIcon className="h-6 w-6 text-base-content opacity-70" />
          </button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;