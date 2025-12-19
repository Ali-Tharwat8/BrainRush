

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext"; // added

export const useModDashboard = () => {
  const { user, isLoading: authLoading } = useAuth(); // added

  const { data, isLoading, isError } = useQuery({
    queryKey: ["mod-dashboard"],
    enabled: !authLoading && !!user, // added
    queryFn: async () => {
      const response = await api.get("/moderator/dashboard");
      return response.data;
    },
    // staleTime: 60 * 1000, // Cache for 1 minute
    refetchOnWindowFocus: false, // added
    retry: false,                // added
    // staleTime: 5 * 60 * 1000,    // added
  });

  // Helper: "2 days ago", "5 mins ago"
  const calculateTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    let interval = Math.floor(seconds / 31536000);
    if (interval > 1) return interval + " years ago";
    
    interval = Math.floor(seconds / 2592000);
    if (interval > 1) return interval + " months ago";
    
    interval = Math.floor(seconds / 86400);
    if (interval > 1) return interval + " days ago";
    if (interval === 1) return "1 day ago";
    
    interval = Math.floor(seconds / 3600);
    if (interval > 1) return interval + " hours ago";
    
    interval = Math.floor(seconds / 60);
    if (interval > 1) return interval + " mins ago";
    
    return "Just now";
  };

  return {
    stats: data?.stats || {
      pendingRequestsNum: 0,
      shopPackagesNum: 0,
      achievementsNum: 0,
      totalWordsNum: 0
    },
    recentRequests: data?.recentRequests || [],
    calculateTimeAgo,
    loading: isLoading,
    isError
  };
};