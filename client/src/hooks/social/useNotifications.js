import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

// // --- 1. FETCH HOOK ---
export const useNotifications = () => {
  const { user } = useAuth();

  const query = useQuery({
    queryKey: ["notifications"], // Unique key for caching
    
    queryFn: async () => {
      // Calls your: getNotifications controller
      const response = await api.get("/notification");
      
      // Returns: Array of formatted objects
      return response.data.data; 
    },

    // Only fetch if user is logged in
    enabled: !!user,
    // Optional: Refresh every 30 seconds to check for new invites
    refetchInterval: 30000, 
  });

  return query;
};

