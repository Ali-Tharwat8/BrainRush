// src/hooks/social/useNotificationActions.js
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query"; 
import { toast } from "sonner";
import api from "@/lib/axios";
import { respondFriendRequestSchema } from "@/validations/friendSchema"; // Import schema from step 1

export const useNotificationActions_response = () => {
  const [processingId, setProcessingId] = useState(null);
  const queryClient = useQueryClient();

  // Define the mutation
  const { mutate } = useMutation({
    mutationFn: async ({ requestId, action }) => {
      // API Call
      // Adjust URL based on your API base path (e.g., /api/v1/...)
      const response = await api.post("/friend/friendRequestRespond", {
        requestId,
        action
      });
      return response.data;
    },
    onSuccess: (data) => {
      // 1. Refresh the notifications list automatically
      queryClient.invalidateQueries(["notifications"]);
      
      // 2. Refresh friend list (optional, but good UX)
      queryClient.invalidateQueries(["friends"]);
      
      // 3. Show success message
      toast.success(data.message || "Request updated!");
    },
    onError: (error) => {
      const msg = error.response?.data?.message || "Something went wrong";
      toast.error(msg);
      console.error("Action failed:", msg);
    },
    onSettled: () => {
      // Stop the loading spinner regardless of success/failure
      setProcessingId(null);
    }
  });

  const handleAction = (notification, action) => {
    // 1. Set Loading State for this specific item
    setProcessingId(notification.id);

    // 2. Prepare Payload
    const payload = {
      requestId: notification.id,
      action: action
    };

    // 3. Zod Security Validation (Frontend Side)
    // This protects against bad data ever leaving the client
    const validation = respondFriendRequestSchema.safeParse(payload);

    if (!validation.success) {
      console.error("Validation Failed:", validation.error.format());
      toast.error("Invalid request data.");
      setProcessingId(null); // Reset loader
      return;
    }

    // 4. Execute Mutation if valid
    mutate(validation.data);
  };

  return {
    handleAction,
    processingId
  };
};