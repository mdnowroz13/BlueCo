import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export interface EmployeeFilters {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  status?: string;
}

export function useEmployees(filters: EmployeeFilters = {}) {
  const { page = 1, limit = 25, search = '', role = '', status = '' } = filters;
  
  return useQuery({
    queryKey: queryKeys.employees.list({ page, limit, search, role, status }),
    queryFn: async () => {
      // Assuming academy admins fetch their employees from /academy/employees
      const { data } = await api.get('/academy/employees', {
        params: { page, limit, search, role, status }
      });
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
}
