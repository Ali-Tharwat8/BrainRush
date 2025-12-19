import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";

export const useFriendMutations = () => {
  const queryClient = useQueryClient();

  // --- 1. SEND FRIEND REQUEST ---
  const sendRequestMutation = useMutation({
    mutationFn: async (targetUserId) => {
      await api.post("/friend/friendRequests", { targetUserId });
    },
    onSuccess: () => {
      toast.success("Friend request sent!");
      queryClient.invalidateQueries(["search-users"]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to send request");
    }
  });

  // --- 2. RESPOND TO REQUEST ---
  const respondMutation = useMutation({
    mutationFn: async ({ requestId, action }) => {
      await api.post("/friend/friendRequestRespond", { requestId, action });
    },
    onSuccess: (_, variables) => {
      const { action } = variables;
      toast.success(action === 'accept' ? "You are now friends!" : "Request declined.");
      
      // Refresh both lists
      queryClient.invalidateQueries(["friend-requests"]); 
      if (action === 'accept') {
        queryClient.invalidateQueries(["friends"]); 
      }
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to respond");
    }
  });

  // --- 3. REMOVE FRIEND ---
  const removeFriendMutation = useMutation({
    mutationFn: async (friendId) => {
      await api.delete(`/friend/removeFriend/${friendId}`);
    },
    onSuccess: () => {
      toast.success("Friend removed.");
      queryClient.invalidateQueries(["friends"]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to remove friend");
    }
  });

  return {
    sendRequestMutation,
    respondMutation,
    removeFriendMutation
  };
};