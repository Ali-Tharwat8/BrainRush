import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: async () => {
      const response = await api.get("/reports/dashboard-stats");
      return response.data.data;
    },
    staleTime: 60 * 1000 // 1 minute
  });
};


export const useboards = () => {
  return useQuery({
    queryKey: ["boards"],
    queryFn: async () => {
      const res = await api.get("/reports/reports/boards");
      return res.data.data;
    },
    staleTime: 5 * 60 * 1000
  });
};
