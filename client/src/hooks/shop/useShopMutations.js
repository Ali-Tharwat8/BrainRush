// hooks/shop/useShopMutations.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios"; // Your axios instance
import { toast } from "sonner";

export const useShopMutations = () => {
  const queryClient = useQueryClient();

  const buyItemMutation = useMutation({
    mutationFn: async (accessoryId) => {
      // Send the ID to the backend
      const response = await api.post("/shop", { accessoryId });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Purchase successful!");
      
      // CRITICAL: Refresh the Shop Data automatically
      // This updates the 'coins' and 'isOwned' button instantly
      queryClient.invalidateQueries(["shop"]);
    },
    onError: (error) => {
      const msg = error.response?.data?.message || "Purchase failed";
      toast.error(msg);
    },
  });

  return {
    buyItemMutation
  };
};