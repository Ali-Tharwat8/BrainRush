
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '../../lib/axios'; 

// --- FETCH USERS ---
export const useUsers = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => {
      const res = await api.get('/admin/users');
      return res.data.data;
    },
    onError: (err) => {
      console.error("Fetch users failed", err);
      toast.error("Failed to load users");
    }
  });

  return { 
    data: data || [], 
    isLoading,
    setUsers: () => {} 
  };
};

// --- MUTATIONS ---
export const useUserMutations = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (userData) => {
      // We only send username, email, role. Password is handled by backend.
      const res = await api.post('/admin/users/create', userData);
      return res.data;
    },
    onSuccess: () => {
      toast.success("User created successfully!");
      queryClient.invalidateQueries(['admin-users']);
    },
    onError: (err) => {
      const msg = err.response?.data?.message || "Failed to create user";
      if (err.response?.data?.errors) {
         toast.error(err.response.data.errors[0].message);
      } else {
         toast.error(msg);
      }
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/admin/users/${id}`);
    },
    onSuccess: () => {
      toast.success("User deleted successfully");
      queryClient.invalidateQueries(['admin-users']);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to delete user");
    }
  });

  return { 
    addUser: addMutation.mutateAsync, 
    deleteUser: deleteMutation.mutateAsync,
    isCreating: addMutation.isPending,
    isDeleting: deleteMutation.isPending
  };
};