import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export interface AcademyFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export function useAcademies(filters: AcademyFilters = {}) {
  const { page = 1, limit = 25, search = '', status = '' } = filters;
  
  return useQuery({
    queryKey: queryKeys.academies.list({ page, limit, search, status }),
    queryFn: async () => {
      const { data } = await api.get('/super-admin/academies', {
        params: { page, limit, search, status }
      });
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
}
