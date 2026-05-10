import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export interface CoachFilters {
  page?: number;
  limit?: number;
  search?: string;
  sport?: string;
}

export function useCoaches(filters: CoachFilters = {}) {
  const { page = 1, limit = 25, search = '', sport = '' } = filters;
  
  return useQuery({
    queryKey: queryKeys.coaches.list({ page, limit, search, sport }),
    queryFn: async () => {
      const { data } = await api.get('/coaches', {
        params: { page, limit, search, sport }
      });
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
}
