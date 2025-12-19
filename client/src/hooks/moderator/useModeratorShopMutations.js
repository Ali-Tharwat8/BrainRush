



import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";

export const useShopMutations = () => {
  const queryClient = useQueryClient();

  // --- 1. GET ALL ITEMS (Query) ---
  const usePackagesQuery = () => {
    return useQuery({
      queryKey: ["moderator-accessories"],
      queryFn: async () => {
        const response = await api.get("/moderatorShop/store");
        return response.data.data.accessories;
      },
      // staleTime: 5 * 60 * 1000, // 5 minutes
    });
  };

  // --- 2. CREATE MUTATION ---
  const createPackageMutation = useMutation({
    mutationFn: async (data) => {
      // data expects: { name, price, framePhoto, backgroundPhoto, fontType, fontColor }
      const response = await api.post("/moderatorShop/store", data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Package created successfully!");
      queryClient.invalidateQueries(["moderator-accessories"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to create package");
    },
  });

  // --- 3. UPDATE MUTATION ---
  const updatePackageMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await api.patch(`/moderatorShop/store/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Package updated successfully!");
      queryClient.invalidateQueries(["moderator-accessories"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to update package");
    },
  });

  // --- 4. DELETE MUTATION ---
  const deletePackageMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/moderatorShop/store/${id}`);
    },
    onSuccess: () => {
      toast.success("Package deleted.");
      queryClient.invalidateQueries(["moderator-accessories"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete package");
    },
  });

  return {
    usePackagesQuery,
    createPackageMutation,
    updatePackageMutation,
    deletePackageMutation,
  };
};