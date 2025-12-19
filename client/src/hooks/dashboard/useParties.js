import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';

// Define the fetch function locally
const fetchActiveParties = async () => {
  const { data } = await api.get('/party/active'); 
  return data;
};

export const useActiveParties = () => {
  return useQuery({
    queryKey: ['activeParties'],
    queryFn: fetchActiveParties,
    
    refetchInterval: 5000,
    
    // Transform: Extract the array from the JSON response
    select: (response) => response.data || [],
    
    // Prevent refetch on window focus to save resources (optional)
    refetchOnWindowFocus: false, 
  });
};