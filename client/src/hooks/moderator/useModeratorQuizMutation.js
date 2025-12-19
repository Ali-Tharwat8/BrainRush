

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '../../lib/axios';

export const useQuizMutations = (onSuccessCallback) => {
  const queryClient = useQueryClient();

  // --- 0. UPLOAD ---
  const uploadMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append("file", file);
      const response = await api.post("/upload", formData);
      let rawUrl = response.data.url || response.data.secure_url;
      return rawUrl.replace("/upload/", "/upload/w_800,c_limit,f_auto,q_auto/");
    },
    onError: () => toast.error("Failed to upload image")
  });

  // --- 1. CREATE ---
  const createMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post('/moderatorQuiz', data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Pack created successfully!");
      queryClient.invalidateQueries(['mod-quizzes']);
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (err) => toast.error(err.response?.data?.message || "Failed to create pack")
  });

  // --- 2. UPDATE ---
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await api.patch(`/moderatorQuiz/${id}`, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      toast.success("Pack updated successfully!");
      queryClient.invalidateQueries(['mod-quizzes']);
      queryClient.invalidateQueries(['quiz-detail', variables.id]);
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (err) => toast.error(err.response?.data?.message || "Failed to update pack")
  });

  // --- 3. DELETE (Restored) ---
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/moderatorQuiz/${id}`);
    },
    onSuccess: () => {
      toast.success("Pack deleted");
      queryClient.invalidateQueries(['mod-quizzes']);
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (err) => toast.error(err.response?.data?.message || "Failed to delete pack")
  });

  // --- 4. REVIEW (Restored) ---
  const reviewMutation = useMutation({
    mutationFn: async ({ id, decision }) => {
      await api.patch(`/moderatorQuiz/${id}/review`, { decision });
    },
    onSuccess: (_, { decision }) => {
      toast.success(`Pack ${decision}`);
      queryClient.invalidateQueries(['mod-quizzes']);
      // We don't necessarily call onSuccessCallback here to keep the view open
    },
    onError: (err) => toast.error(err.response?.data?.message || "Review failed")
  });

  return {
    uploadMutation,
    createMutation,
    updateMutation,
    deleteMutation, // Now available again
    reviewMutation  // Now available again
  };
};






