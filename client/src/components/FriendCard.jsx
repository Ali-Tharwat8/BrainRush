// import { useNavigate } from "react-router-dom";
// import { MessageSquare, Trash2, Eye } from "lucide-react";
// import { useFriendMutations } from "../hooks/social/useFriendMutations";
// import { formatDistanceToNow } from "date-fns"; // 👈 IMPORT LIBRARY

// const getImageUrl = (url) => {
//   if (!url) return null;
//   if (url.startsWith("http") || url.startsWith("data:image")) return url;
//   return `http://localhost:5000${url.startsWith("/") ? "" : "/"}${url}`;
// };

// // Helper to determine dot color based on status
// const getStatusColor = (status) => {
//   switch (status) {
//     case "online":
//       return "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]";
//     case "inGame":
//       return "bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]";
//     case "inParty":
//       return "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]";
//     default:
//       return "bg-gray-500"; // Offline
//   }
// };

// const FriendCard = ({ friend }) => {
//   const navigate = useNavigate();
//   const { removeFriendMutation } = useFriendMutations();

//   const FALLBACK_AVATAR =
//     "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
//   const processedAvatar =
//     getImageUrl(friend.avatar || friend.avatarUrl) || FALLBACK_AVATAR;

//   // Actions
//   const handleViewProfile = (e) => {
//     e?.stopPropagation();
//     navigate(`/player/${friend.id}`);
//   };

//   const handleChat = (e) => {
//     e.stopPropagation();
//     navigate(`/chat/${friend.username}`);
//   };

//   const handleRemove = (e) => {
//     e.stopPropagation();
//     if (window.confirm(`Are you sure you want to remove ${friend.username}?`)) {
//       removeFriendMutation.mutate(friend.id);
//     }
//   };

//   // Status Logic
//   const isOffline = !friend.status || friend.status === "offline";
//   const statusColor = getStatusColor(friend.status);

//   // USE LIBRARY FOR TIME AGO
//   let statusText = friend.status || "offline";

//   if (isOffline && friend.lastSeenAt) {
//     try {
//       // e.g. "Last seen 5 minutes ago"
//       const timeAgo = formatDistanceToNow(new Date(friend.lastSeenAt), {
//         addSuffix: true,
//       });
//       statusText = `Last seen ${timeAgo}`;
//     } catch (e) {
//       statusText = "Offline"; // Fallback if date is invalid
//     }
//   }

//   return (
//     <div
//       onClick={handleViewProfile}
//       className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors group cursor-pointer"
//     >
//       {/* Avatar Section */}
//       <div className="relative flex-shrink-0">
//         <img
//           src={processedAvatar}
//           alt={friend.displayName || friend.username}
//           className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-violet-500 transition-all bg-[#0E0C15]"
//           onError={(e) => {
//             e.target.onerror = null;
//             e.target.src = FALLBACK_AVATAR;
//           }}
//         />
//         {/* Status Dot (Hide if offline) */}
//         {!isOffline && (
//           <div
//             className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-[#151515] rounded-full ${statusColor}`}
//           />
//         )}
//       </div>

//       {/* Info Section */}
//       <div className="flex-1 min-w-0">
//         <h3 className="font-bold text-white text-base leading-none mb-1 truncate group-hover:text-violet-400 transition-colors">
//           {friend.displayName}
//         </h3>

//         {/* Status Text */}
//         <p
//           className={`text-sm truncate font-medium ${
//             isOffline ? "text-gray-500 italic" : "text-gray-300"
//           }`}
//         >
//           {statusText}
//         </p>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex items-center gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
//         <button
//           onClick={handleViewProfile}
//           className="p-2 rounded-xl bg-white/5 hover:bg-violet-600 text-white border border-white/5"
//         >
//           <Eye className="w-4 h-4" />
//         </button>
//         <button
//           onClick={handleChat}
//           className="p-2 rounded-xl bg-white/5 hover:bg-blue-600 text-white border border-white/5"
//         >
//           <MessageSquare className="w-4 h-4" />
//         </button>
//         <button
//           onClick={handleRemove}
//           disabled={removeFriendMutation.isPending}
//           className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-500 border border-white/5"
//         >
//           <Trash2 className="w-4 h-4" />
//         </button>
//       </div>
//     </div>
//   );
// };


// export default FriendCard;









import { useNavigate } from "react-router-dom";
import { MessageSquare, Trash2, Eye } from "lucide-react";
import { useFriendMutations } from "../hooks/social/useFriendMutations";
import { formatDistanceToNow } from "date-fns"; // 👈 IMPORT LIBRARY

const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith("http") || url.startsWith("data:image")) return url;
  return `http://localhost:5000${url.startsWith("/") ? "" : "/"}${url}`;
};

// Helper to determine dot color based on status
const getStatusColor = (status) => {
  switch (status) {
    case "online":
      return "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]";
    case "inGame":
      return "bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]";
    case "inParty":
      return "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]";
    default:
      return "bg-gray-500"; // Offline
  }
};

const FriendCard = ({ friend }) => {
  const navigate = useNavigate();
  const { removeFriendMutation } = useFriendMutations();

  const FALLBACK_AVATAR =
    "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
  const processedAvatar =
    getImageUrl(friend.avatar || friend.avatarUrl) || FALLBACK_AVATAR;

  // Actions
  const handleViewProfile = (e) => {
    e?.stopPropagation();
    navigate(`/player/${friend.id}`);
  };

  const handleChat = (e) => {
    e.stopPropagation();
    navigate(`/chat/${friend.username}`);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to remove ${friend.username}?`)) {
      removeFriendMutation.mutate(friend.id);
    }
  };

  // Status Logic
  const isOffline = !friend.status || friend.status === "offline";
  const statusColor = getStatusColor(friend.status);

  // ✅ USE LIBRARY FOR TIME AGO
  let statusText = friend.status || "offline";

  if (isOffline && friend.lastSeenAt) {
    try {
      // e.g. "Last seen 5 minutes ago"
      const timeAgo = formatDistanceToNow(new Date(friend.lastSeenAt), {
        addSuffix: true,
      });
      statusText = `Last seen ${timeAgo}`;
    } catch (e) {
      statusText = "Offline"; // Fallback if date is invalid
    }
  }

  return (
    <div
      onClick={handleViewProfile}
      className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors group cursor-pointer"
    >
      {/* Avatar Section */}
      <div className="relative flex-shrink-0">
        <img
          src={processedAvatar}
          alt={friend.displayName || friend.username}
          className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-violet-500 transition-all bg-[#0E0C15]"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = FALLBACK_AVATAR;
          }}
        />
        {/* Status Dot (Hide if offline) */}
        {!isOffline && (
          <div
            className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-[#151515] rounded-full ${statusColor}`}
          />
        )}
      </div>

      {/* Info Section */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-white text-base leading-none mb-1 truncate group-hover:text-violet-400 transition-colors">
          {friend.displayName}
        </h3>

        {/* Status Text */}
        <p
          className={`text-sm truncate font-medium ${
            isOffline ? "text-gray-500 italic" : "text-gray-300"
          }`}
        >
          {statusText}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleViewProfile}
          className="p-2 rounded-xl bg-white/5 hover:bg-violet-600 text-white border border-white/5"
        >
          <Eye className="w-4 h-4" />
        </button>
        <button
          onClick={handleChat}
          className="p-2 rounded-xl bg-white/5 hover:bg-blue-600 text-white border border-white/5"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
        <button
          onClick={handleRemove}
          disabled={removeFriendMutation.isPending}
          className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-500 border border-white/5"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default FriendCard;