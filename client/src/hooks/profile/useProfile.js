import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

export const useProfile = (userId = null) => {
  const { user } = useAuth(); // We need to know if I am logged in

  return useQuery({
    // 1. DYNAMIC KEY: separate cache for "me" vs "friendID"
    queryKey: ["profile", userId || "me"], 
    
    queryFn: async () => {
      // 2. DYNAMIC ENDPOINT
      // If userId exists -> /player/profile/123
      // If no userId   -> /player/profile
      const endpoint = userId ? `/profile/${userId}` : "/profile";
      
      const response = await api.get(endpoint);
      return response.data.data; 
    },

    // 3. ENABLED CHECK
    // Run if: (I am logged in) AND (It's my profile OR I have a valid userId to look for)
    enabled: !!user && (userId !== undefined || userId === null),
    

  });
};