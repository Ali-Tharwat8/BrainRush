import { useState } from "react";
import {
  UserPlus,
  Check,
  Search,
  Loader2,
  Gamepad2,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFriends } from "@/hooks/social/useFriends";
import api from "@/lib/axios";
import { toast } from "sonner";

export const InviteFriendDialog = ({ roomCode }) => {
  const { data: friends } = useFriends();
  const [invited, setInvited] = useState({});
  const [search, setSearch] = useState("");

  // ───────────────────────────────────────────────────────────────────────
  // INVITE HANDLER
  // ───────────────────────────────────────────────────────────────────────
  const handleInvite = async (username) => {
    if (!username) return;

    try {
      setInvited((prev) => ({ ...prev, [username]: "loading" }));

      await api.post("/party/invite", {
        friendUsername: username,
        roomCode,
      });

      setInvited((prev) => ({ ...prev, [username]: "sent" }));
      toast.success(`Invite sent to @${username}`);

      setTimeout(() => {
        setInvited((prev) => {
          const newState = { ...prev };
          delete newState[username];
          return newState;
        });
      }, 10000);
    } catch (error) {
      console.error("❌ Invite failed", error);
      setInvited((prev) => ({ ...prev, [username]: "error" }));
      toast.error(error.response?.data?.message || "Failed to invite");

      setTimeout(() => {
        setInvited((prev) => {
          const newState = { ...prev };
          delete newState[username];
          return newState;
        });
      }, 3000);
    }
  };

  // ───────────────────────────────────────────────────────────────────────
  // 1. DISPLAY LOGIC: Show everyone who isn't OFFLINE
  // ───────────────────────────────────────────────────────────────────────
  const activeFriends =
    friends?.filter((f) => {
      const s = (f.status || "").toLowerCase();
      // Show Online, InGame, InParty. Hide Offline.
      return s !== "offline";
    }) || [];

  // Sort: Put "online" (invitable) people first
  const sortedFriends = activeFriends.sort((a, b) => {
    const isOnlineA = (a.status || "").toLowerCase() === "online";
    const isOnlineB = (b.status || "").toLowerCase() === "online";
    return isOnlineB - isOnlineA; // True (1) comes before False (0)
  });

  // 2. SEARCH FILTER
  const filteredFriends = sortedFriends.filter((f) => {
    const term = search.toLowerCase();
    const uName = f.username.toLowerCase();
    const dName = (
      f.displayName ||
      f.userProfile?.displayName ||
      ""
    ).toLowerCase();

    return uName.includes(term) || dName.includes(term);
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="group flex items-center gap-3 px-6 py-2 bg-background/50 border border-neon-purple/30 rounded-full cursor-pointer hover:bg-neon-purple/10 transition-all select-none">
          <span className="text-sm text-muted-foreground uppercase tracking-widest">
            Invite:
          </span>
          <span className="text-lg font-mono font-black text-neon-purple drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]">
            FRIENDS
          </span>
          <UserPlus className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
        </div>
      </DialogTrigger>

      <DialogContent className="bg-[#1a1d2d] border-white/10 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Invite Friends to Party</DialogTitle>
          <DialogDescription className="text-gray-400 text-sm">
            Invite online friends. Friends in games/parties cannot be invited.
          </DialogDescription>
        </DialogHeader>

        {/* Search */}
        <div className="relative mt-2 mb-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="Search friend..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white/5 border-white/10 text-white focus-visible:ring-neon-purple/50"
          />
        </div>

        {/* List */}
        <div className="space-y-2 mt-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
          {filteredFriends.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 text-gray-500">
              {search ? (
                <p>No matching friends found.</p>
              ) : (
                <p>No friends available.</p>
              )}
            </div>
          ) : (
            filteredFriends.map((friend) => {
              const actualUsername = friend.username;
              const displayName = friend.displayName || friend.username;
              const avatar = friend.avatar || friend.avatarUrl;

              const status = (friend.status || "").toLowerCase();
              const isInvitable = status === "online";

              // ───────────────────────────────────────────────────────────
              // 2. BUTTON LOGIC: Determine visual state
              // ───────────────────────────────────────────────────────────
              let statusLabel = friend.status;
              let StatusIcon = null;

              if (status === "ingame") {
                statusLabel = "Playing";
                StatusIcon = Gamepad2;
              } else if (status === "inparty") {
                statusLabel = "In Party";
                StatusIcon = Users;
              }

              return (
                <div
                  key={friend.id || actualUsername}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                    isInvitable
                      ? "bg-white/5 border-white/5 hover:border-white/10"
                      : "bg-black/20 border-transparent opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        avatar ||
                        "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"
                      }
                      className={`w-8 h-8 rounded-full bg-black object-cover border ${
                        isInvitable ? "border-green-500/50" : "border-gray-700"
                      }`}
                      alt={actualUsername}
                    />
                    <div>
                      <p className="font-bold text-sm text-white">
                        {displayName}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-[10px] text-gray-400">
                          @{actualUsername}
                        </p>
                        {/* Badge for non-invitable status */}
                        {!isInvitable && (
                          <div className="flex items-center gap-1 text-[9px] px-1.5 rounded bg-white/10 text-yellow-500 uppercase font-bold tracking-wider">
                            {StatusIcon && <StatusIcon className="w-3 h-3" />}
                            {statusLabel}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    // Disable if not strictly 'online' OR already invited
                    disabled={!isInvitable || !!invited[actualUsername]}
                    onClick={() => handleInvite(actualUsername)}
                    variant={
                      invited[actualUsername] === "sent" ? "ghost" : "default"
                    }
                    className={`h-8 px-3 ${
                      !isInvitable
                        ? "bg-transparent text-gray-500 cursor-not-allowed hover:bg-transparent" // Busy Style
                        : invited[actualUsername] === "sent"
                        ? "text-green-500 hover:text-green-400 hover:bg-transparent"
                        : "bg-violet-600 hover:bg-violet-500"
                    }`}
                  >
                    {/* Render Logic */}
                    {!isInvitable ? (
                      <span className="text-xs">Busy</span>
                    ) : invited[actualUsername] === "loading" ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : invited[actualUsername] === "sent" ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      "Invite"
                    )}
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
