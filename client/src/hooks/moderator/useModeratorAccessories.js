import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useAccessories = () => {
  return useQuery({
    queryKey: ["moderator-accessories"], 
    queryFn: async () => {
      // Calls the backend route: GET /api/moderator/accessories
      const response = await api.get("/moderatorShop/store");
      // Return the array
      return response.data.data.accessories;
    },
    // staleTime: 5 * 60 * 1000, 
  });
};