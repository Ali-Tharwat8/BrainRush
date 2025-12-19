import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios"; // Ensure this points to your axios instance
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {achievementFormSchema} from "@/validations/moderatorSchema"
export const useAchievements = () => {
  return useQuery({
    queryKey: ["moderator-achievements"], // Unique key for caching
    queryFn: async () => {
      // Calls the backend route: GET /api/moderator/achievements
      const response = await api.get("/moderator/achievements");
      // Return the array of achievements
      return response.data.data.achievements;
    },
    
    
  });
};





