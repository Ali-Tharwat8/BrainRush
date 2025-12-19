


import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/axios';
import { toast } from 'sonner';

export const useModSettings = () => {
  const queryClient = useQueryClient();

  // 1. FETCH PROFILE
  const { data: profile, isLoading } = useQuery({
    queryKey: ['mod-settings'],
    queryFn: async () => {
      const res = await api.get('/moderatorInfo');
      return res.data.data; 
    }
  });

  // 2. UPDATE DISPLAY NAME
  const updateNameMutation = useMutation({
    mutationFn: async (newName) => {
      const res = await api.patch('/moderatorInfo/name', { displayName: newName });
      return res.data;
    },
    onSuccess: () => {
      toast.success("Display Name updated!");
      queryClient.invalidateQueries(['mod-settings']);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to update name");
    }
  });

  // 3. CHANGE PASSWORD MUTATION
  const changePasswordMutation = useMutation({
    mutationFn: async (passwordData) => {
      // passwordData = { currentPassword, newPassword, confirmPassword }
      const res = await api.patch('/moderatorInfo/password', passwordData);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Password changed successfully!");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to change password");
    }
  });

  return {
    profile,
    isLoading,
    updateNameMutation,
    changePasswordMutation // <--- Ensure this is exported
  };
};