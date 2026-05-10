import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export interface StudentFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  endpoint?: string; // e.g. '/students' or '/coach/students'
}

export function useStudents(filters: StudentFilters = {}) {
  const { page = 1, limit = 25, search = '', status = '', endpoint = '/students' } = filters;
  
  return useQuery({
    queryKey: queryKeys.students.list({ page, limit, search, status, endpoint }),
    queryFn: async () => {
      const { data } = await api.get(endpoint, {
        params: { page, limit, search, status }
      });
      return data;
    },
    // Keep previous data when fetching a new page to prevent UI flashing
    placeholderData: (previousData) => previousData,
  });
}
