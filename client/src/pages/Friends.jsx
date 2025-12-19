import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Users, Loader2, AlertCircle } from "lucide-react";
import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import FriendCard from "../components/FriendCard";

// 1. IMPORT YOUR HOOK
import { useFriends } from "../hooks/social/useFriends";

const Friends = () => {
  // 2. FETCH DATA
  const { data, isLoading, isError } = useFriends();

  const [searchQuery, setSearchQuery] = useState("");

  // 3. SAFE DATA ACCESS
  const allFriends = data || [];

  // 4. FILTER LOGIC
  const filteredFriends = useMemo(() => {
    if (!searchQuery.trim()) return allFriends;

    return allFriends.filter((friend) =>
      friend.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, allFriends]);

  // 5. GROUPING LOGIC
  const isActive = (status) => {
    if (!status) return false;
    const s = status.toLowerCase();
    return s === "online" || s === "ingame" || s === "inparty";
  };

  const onlineFriends = filteredFriends.filter((f) => isActive(f.status));
  const offlineFriends = filteredFriends.filter((f) => !isActive(f.status));

  // 6. LOADING STATE
  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center text-gray-400 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-violet-500" />
        <p>Loading your friends...</p>
      </div>
    );
  }

  // 7. ERROR STATE
  if (isError) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center text-red-400 gap-4">
        <AlertCircle className="w-10 h-10" />
        <p>Failed to load friends list.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">
              <span className="text-n-1">Friends</span>
            </h1>
            <p className="text-gray-400">
              {allFriends.length} friends •
              {allFriends.filter((f) => isActive(f.status)).length} online
            </p>
          </div>
          <Link to="/add-friend">
            <Button variant="violet" className="gap-x-2">
              <UserPlus className="w-5 h-5" />
              Add Friend
            </Button>
          </Link>
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search friends..."
          />
        </div>

        {/* Friends List */}
        {filteredFriends.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              No friends found
            </h3>
            <p className="text-muted-foreground">
              {searchQuery
                ? "Try a different search term"
                : "Start adding friends to see them here!"}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Online Friends Group */}
            {onlineFriends.length > 0 && (
              <div>
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-violet-700 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-violet-700 shadow-[0_0_8px_#6d28d9]" />
                  Online — {onlineFriends.length}
                </h2>
                <div className="grid gap-3">
                  {onlineFriends.map((friend) => (
                    <FriendCard key={friend.id} friend={friend} />
                  ))}
                </div>
              </div>
            )}

            {/* Offline Friends Group */}
            {offlineFriends.length > 0 && (
              <div>
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gray-500" />
                  Offline — {offlineFriends.length}
                </h2>
                <div className="grid gap-3 opacity-60 hover:opacity-100 transition-opacity">
                  {offlineFriends.map((friend) => (
                    <FriendCard key={friend.id} friend={friend} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Friends;