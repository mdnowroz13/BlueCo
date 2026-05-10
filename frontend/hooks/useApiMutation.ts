import { useMutation, useQueryClient } from '@tanstack/react-query';
import api, { ApiError } from '../lib/api';
import { useToast } from '../context/ToastContext';

interface MutationOptions<TData, TVariables> {
  endpoint: string | ((variables: TVariables) => string);
  invalidateKeys?: any[];
  successMessage?: string | ((data: TData) => string);
  errorMessage?: string;
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: ApiError, variables: TVariables) => void;
  method?: 'post' | 'put' | 'patch' | 'delete';
}

export function useApiMutation<TData = any, TVariables = any>({
  endpoint,
  invalidateKeys = [],
  successMessage,
  errorMessage,
  onSuccess,
  onError,
  method = 'post',
}: MutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<TData, ApiError, TVariables, any>({
    mutationFn: async (variables) => {
      let url = typeof endpoint === 'function' ? endpoint(variables) : endpoint;
      let data = variables;
      
      // If it's a delete with an ID variable and endpoint doesn't have it
      if (method === 'delete' && typeof variables === 'string' && !url.includes(variables)) {
        url = `${url}/${variables}`;
        data = undefined as any;
      }

      const response = await api({
        method,
        url,
        data: method !== 'delete' ? data : undefined,
      });
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Invalidate caches
      invalidateKeys.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: key });
      });

      // Show toast
      if (successMessage) {
        const msg = typeof successMessage === 'function' ? successMessage(data) : successMessage;
        toast.success(msg);
      }

      // Custom callback
      if (onSuccess) onSuccess(data, variables);
    },
    onError: (error, variables) => {
      const msg = errorMessage || error.message || 'An error occurred while saving.';
      toast.error(msg);
      
      if (onError) onError(error, variables);
    },
  });
}
