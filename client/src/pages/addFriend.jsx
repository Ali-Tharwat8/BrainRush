
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Search, UserPlus, Check, Clock, UserCheck, Loader2, Eye } from "lucide-react";
import { useUserSearch } from "../hooks/social/useFriends"; 
import { useFriendMutations } from "../hooks/social/useFriendMutations";

// --- HELPER: Fix Image URLs ---
const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('data:image')) return url;
  const BASE_URL = "http://localhost:5000"; 
  return `${BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

const AddFriend = () => {
  const navigate = useNavigate();
  const { searchTerm, setSearchTerm, results, isLoading } = useUserSearch();
  const { sendRequestMutation } = useFriendMutations();

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 bg-[#0E0C15]">
      <div className="container mx-auto max-w-2xl">
        
        {/* Header */}
        <div className="mb-8">
          <Link to="/friends" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Friends
          </Link>
          <h1 className="text-3xl font-display font-bold text-white">Add Friends</h1>
          <p className="text-gray-400 mt-1">Find and connect with other players</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-violet-500 transition-colors placeholder-gray-500"
          />
        </div>

        {/* Results List */}
        <div className="space-y-3">
          {isLoading && (
            <div className="flex justify-center py-8 text-violet-500">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          )}

          {!isLoading && searchTerm.length >= 2 && results.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No users found matching "{searchTerm}"
            </div>
          )}

          {results.map((user) => {
            const processedAvatar = getImageUrl(user.avatar) || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
            const processedFrame = getImageUrl(user.frame);

            return (
              <div key={user.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                
                {/* User Info - Clickable Area to View Profile */}
                <div
                  className={`flex items-center gap-4 flex-1 ${
                    user.relationship === "friend"
                      ? "cursor-pointer"
                      : "cursor-default"
                  }`}
                  onClick={() => {
                    if (user.relationship === "friend")
                      navigate(`/player/${user.id}`);
                  }}
                >
                  
                  {/* --- AVATAR & FRAME SECTION --- */}
                  <div className="relative w-12 h-12">
                    {/* Frame */}
                    {processedFrame && (
                        <img 
                            src={processedFrame} 
                            alt="Frame" 
                             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] max-w-none object-contain pointer-events-none z-0"
                  
                            onError={(e) => e.target.style.display = 'none'}
                        />
                    )}

                    {/* Avatar */}
                    <img 
                        src={processedAvatar} 
                        alt={user.username} 
                        className="w-full h-full rounded-full object-cover bg-black relative z-10" 
                    />
                    
                    {/* Online Dot */}
                    {user.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#151515] z-30" />
                    )}
                  </div>

                  <div>
                    {/* --- CUSTOM FONT STYLE --- */}
                    <h3 
                        className="font-bold hover:opacity-80 transition-opacity"
                        style={{
                            fontFamily: user.fontType || 'sans-serif',
                            color: user.fontColor || '#FFFFFF'
                        }}
                    >
                        {user.username}
                    </h3>
                    <p className={`text-xs ${user.isOnline ? "text-violet-400" : "text-gray-500"}`}>
                      {user.isOnline ? "Online" : "Offline"}
                    </p>
                  </div>
                </div>

                {/* Actions Group */}
                <div className="flex-shrink-0 flex items-center gap-2">
                  {/* 1. View Profile Button */}
                  {user.relationship === "friend" && (
                  <button 
                      onClick={() => navigate(`/player/${user.id}`)}
                      className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                      title="View Profile"
                  >
                      <Eye size={20} />
                  </button>
                  )}

                  {/* 2. Relationship Action Button */}
                  {user.relationship === 'friend' && (
                    <button disabled className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 text-green-500 border border-green-500/20 text-sm font-bold cursor-default">
                      <UserCheck size={16} /> Friends
                    </button>
                  )}

                  {user.relationship === 'sent' && (
                    <button disabled className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-gray-400 border border-white/10 text-sm font-bold cursor-default">
                      <Clock size={16} /> Pending
                    </button>
                  )}

                  {user.relationship === 'received' && (
                    <Link to="/notifications" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600/20 text-violet-400 border border-violet-500/20 hover:bg-violet-600/30 text-sm font-bold">
                      <Check size={16} /> View Request
                    </Link>
                  )}

                  {user.relationship === 'none' && (
                    <button 
                      onClick={() => sendRequestMutation.mutate(user.id)}
                      disabled={sendRequestMutation.isPending}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition-all shadow-lg shadow-violet-900/20"
                    >
                      {sendRequestMutation.isPending ? <Loader2 size={16} className="animate-spin"/> : <UserPlus size={16} />} 
                      Add
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default AddFriend;