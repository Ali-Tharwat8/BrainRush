


import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios"; // Adjust path if needed (e.g., ../../lib/axios)
import { toast } from "sonner";

export const useWordBankMutations = () => {
  const queryClient = useQueryClient();

  // --- 1. FETCH (Query) ---
  // We export this here so you can access data + mutations from one place if you like,
  // or you can keep it separate. For this pattern, it often sits alongside.
  const useWordsQuery = (filters = {}) => {
    const { search } = filters;
    return useQuery({
      queryKey: ["word-bank", search],
      queryFn: async () => {
        const params = new URLSearchParams();
        if (search) params.append("search", search);
        
        // Ensure no /api prefix if your axios baseURL already has it
        const url = search 
          ? `/moderatorWordBank?${params.toString()}` 
          : `/moderatorWordBank`;
          
        const response = await api.get(url);
        return response.data;
      },
      // staleTime: 60 * 1000,
    });
  };

  // --- 2. ADD WORD ---
  const addWordMutation = useMutation({
    mutationFn: async (data) => {
      // data is { word: "HELLO" }
      const response = await api.post("/moderatorWordBank", data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Word added successfully!");
      queryClient.invalidateQueries(["word-bank"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to add word");
    },
  });

  // --- 3. EDIT WORD ---
  const editWordMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await api.patch(`/moderatorWordBank/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Word updated successfully!");
      queryClient.invalidateQueries(["word-bank"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to edit word");
    },
  });

  // --- 4. DELETE WORD ---
  const deleteWordMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/moderatorWordBank/${id}`);
    },
    onSuccess: () => {
      toast.success("Word deleted.");
      queryClient.invalidateQueries(["word-bank"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete word");
    },
  });

  return {
    useWordsQuery,
    addWordMutation,
    editWordMutation,
    deleteWordMutation,
  };
};