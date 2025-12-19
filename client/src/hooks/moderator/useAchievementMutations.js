




import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";

export const useAchievementMutations = () => {
  const queryClient = useQueryClient();

  // 1. UPDATE (Already have this)
  const updateAchievementMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await api.patch(`/moderator/achievements/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Updated successfully!");
      queryClient.invalidateQueries(["moderator-achievements"]);
    },
    onError: (error) => toast.error(error.response?.data?.message || "Update failed")
  });

  // 2. CREATE (If you implement create later)
const createAchievementMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post("/moderator/achievements", data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Achievement created successfully!");
      queryClient.invalidateQueries(["moderator-achievements"]);
    },
    onError: (error) => {
      console.error("Create Error:", error);
      toast.error(error.response?.data?.message || "Failed to create achievement");
    },
  });

  // 3. DELETE (--- THIS IS THE NEW PART YOU NEED ---)
  const deleteAchievementMutation = useMutation({
    mutationFn: async (id) => {
      // Calls your backend DELETE route
      await api.delete(`/moderator/achievements/${id}`); 
    },
    onSuccess: () => {
      toast.success("Deleted successfully!");
      // Instant refresh of the list
      queryClient.invalidateQueries(["moderator-achievements"]);
    },
    onError: (error) => toast.error(error.response?.data?.message || "Delete failed")
  });

  return { 
    updateAchievementMutation, 
    createAchievementMutation, 
    deleteAchievementMutation // <--- Export it here
  };
};