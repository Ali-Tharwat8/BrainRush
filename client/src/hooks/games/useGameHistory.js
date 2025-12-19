import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';

const fetchHistory = async () => {
  const { data } = await api.get('/party/history');
  return data;
};

export const useGameHistory = () => {
  return useQuery({
    queryKey: ['gameHistory'],
    queryFn: fetchHistory,
    select: (response) => (response.data || []).slice(0, 5),
  });
};