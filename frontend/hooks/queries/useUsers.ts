import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export interface UserFilters {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
}

export function useUsers(filters: UserFilters = {}) {
  const { page = 1, limit = 25, search = '', role = '' } = filters;
  
  return useQuery({
    queryKey: queryKeys.users.list({ page, limit, search, role }),
    queryFn: async () => {
      const { data } = await api.get('/super-admin/users', {
        params: { page, limit, search, role }
      });
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
}
