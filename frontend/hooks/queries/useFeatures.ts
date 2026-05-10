import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export function useFeatures() {
  return useQuery({
    queryKey: queryKeys.features.all,
    queryFn: async () => {
      const { data } = await api.get('/super-admin/features');
      return data;
    },
  });
}
