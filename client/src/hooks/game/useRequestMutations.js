import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";

export const useRequestMutations = () => {
  const queryClient = useQueryClient();

  const requestMutation = useMutation({
    mutationFn: async (validData) => {
      const response = await api.post("/profile/requests", validData);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Request sent successfully!");
      queryClient.invalidateQueries(["profile"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Request failed");
    },
  });

  return { requestMutation };
};