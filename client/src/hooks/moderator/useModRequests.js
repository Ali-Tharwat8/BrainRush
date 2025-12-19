



import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/axios'; // Your axios instance
import { toast } from 'sonner';

const useModRequests = () => {
  const queryClient = useQueryClient();

  // 1. Fetch Requests
  const { data: requests = [], isLoading, isError } = useQuery({
    queryKey: ['mod-requests'],
    queryFn: async () => {
      const response = await api.get('/moderatorRequests/');
      // The API returns the array directly, so response.data IS the array.
      // We don't need to map anything here because the Backend Controller
      // already formats it as { id, questionsList, status, ... }
      return response.data;
    }
  });

  // 2. Update Status Mutation
  const mutation = useMutation({
    mutationFn: async ({ id, status }) => {
      // status passed here is lowercase ('accepted' or 'rejected')
      // This matches your Prisma Enum requirements.
      await api.patch(`/moderatorRequests/${id}`, { status });
    },
    onSuccess: (_, variables) => {
      // Capitalize the status for the Toast message so it looks nice
      // e.g., "Request Accepted successfully"
      const displayStatus = variables.status.charAt(0).toUpperCase() + variables.status.slice(1);
      toast.success(`Request ${displayStatus} successfully`);
      
      // Refresh the list automatically to update the UI
      queryClient.invalidateQueries(['mod-requests']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Action failed");
    }
  });

  // Wrapper function to match your component's expectation
  const handleStatusUpdate = (id, status) => {
    mutation.mutate({ id, status });
  };

  return {
    requests,
    loading: isLoading,
    isError,
    handleStatusUpdate,
    isProcessing: mutation.isPending
  };
};

export default useModRequests;
