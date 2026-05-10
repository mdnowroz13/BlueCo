import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export interface LogFilters {
  page?: number;
  limit?: number;
  search?: string;
  level?: string;
}

export function useLogs(filters: LogFilters = {}) {
  const { page = 1, limit = 25, search = '', level = '' } = filters;
  
  return useQuery({
    queryKey: queryKeys.logs.list({ page, limit, search, level }),
    queryFn: async () => {
      const { data } = await api.get('/super-admin/logs', {
        params: { page, limit, search, level }
      });
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
}
