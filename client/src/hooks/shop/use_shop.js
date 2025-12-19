import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";
 import { useShopMutations } from "./useShopMutations";
 import { useState } from "react";

export const useShop = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // 1. Fetch Shop Data
  const query = useQuery({
    queryKey: ["shop"], // Unique key for caching
    
    queryFn: async () => {
      // Calls your: getShopItems controller
      const response = await api.get("/shop"); 
      
      // Returns: { packages: [...], userCoins: 100 }
      return response.data.data; 
    },

    // Only fetch if user is logged in
    enabled: !!user,
  });

//   // 2. Buy Item Mutation (Optional but recommended)
//   // This handles the purchase and auto-refreshes the list
//   const buyMutation = useMutation({
//     mutationFn: async (itemId) => {
//       // Send the ID (UUID) to the backend
//       return await api.post("/shop/buy", { accessoryId: itemId });
//     },
//     onSuccess: () => {
//       // CRITICAL: Refetch the "shop" query automatically
//       // This updates the 'isOwned' status and 'userCoins' immediately
//       queryClient.invalidateQueries(["shop"]);
//     },
//   });

 return query;

};


export const useBuyItem = () => {
  const { buyItemMutation } = useShopMutations();
  
  // We need local state to track WHICH item is spinning
  // because buyItemMutation.isPending is true for the whole screen
  const [processingId, setProcessingId] = useState(null);

  const handleBuy = (id) => {
    if (!id) return;

    setProcessingId(id); // Start spinner for specific card

    buyItemMutation.mutate(id, {
      onSettled: () => {
        setProcessingId(null); // Stop spinner (success or fail)
      }
    });
  };

  return {
    handleBuy,
    processingId, // To show loading spinner on the specific card
    isGlobalLoading: buyItemMutation.isPending // If you want to lock the whole screen
  };
};