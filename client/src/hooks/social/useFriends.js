
import { useState } from "react";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

export const useFriends = () => {
  const { user } = useAuth();

  return useQuery({
    // Cache Key: Unique to the specific user
    queryKey: ["friends", user?.id], 
    
    queryFn: async () => {
      // 1. Call the API
      const response = await api.get("/friend/"); 
      
      // 2. Return the array
      // Axios gives us 'data', and your Backend response structure has another 'data' key
      return response.data.data; 
    },

    // 3. Safety Check: Only fetch if we have a logged-in user
    enabled: !!user,
    
   // 1. Auto-refresh every 1 minute (60,000 ms)
    // This is called "Polling". It runs in the background.
    refetchInterval: 10000, 

    // 2. (Optional) Stop refreshing if the user switches tabs
    // Set this to true if you want it to refresh even when the tab is hidden
    refetchIntervalInBackground: false,
  });
};


import { useDebounce } from "@uidotdev/usehooks"; // Optional: npm install @uidotdev/usehooks OR write your own debounce

export const useUserSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  // Wait 500ms after typing stops before calling API
  const debouncedSearchTerm = useDebounce(searchTerm, 500); 

  const query = useQuery({
    queryKey: ["search-users", debouncedSearchTerm],
    queryFn: async () => {
      if (!debouncedSearchTerm || debouncedSearchTerm.length < 2) return [];
      const response = await api.get(`/friend/search?query=${debouncedSearchTerm}`);
      return response.data.data;
    },
    enabled: debouncedSearchTerm.length >= 2, // Only run if 2+ chars
    staleTime: 0, // Always fetch fresh data for search
  });

  return {
    searchTerm,
    setSearchTerm,
    results: query.data || [],
    isLoading: query.isLoading && debouncedSearchTerm.length >= 2,
  };
};