import { useApiMutation } from './useApiMutation';

interface SoftDeleteOptions {
  entityType: string;
  invalidateKeys: any[][];
}

/**
 * Standardized soft-delete architecture.
 * Instead of DELETE /resource/:id, we use PATCH /resource/:id/status
 * or specific archive endpoints.
 */
export function useSoftDelete({ entityType, invalidateKeys }: SoftDeleteOptions) {
  const archive = useApiMutation<any, { id: string }>({
    method: 'patch',
    endpoint: (params) => `/${entityType}/${params.id}/status`,
    successMessage: 'Archived successfully.',
    invalidateKeys,
  });

  const restore = useApiMutation<any, { id: string }>({
    method: 'patch',
    endpoint: (params) => `/${entityType}/${params.id}/status`,
    successMessage: 'Restored successfully.',
    invalidateKeys,
  });

  return {
    archive: (id: string) => archive.mutateAsync({ id, data: { status: 'archived' } } as any),
    restore: (id: string) => restore.mutateAsync({ id, data: { status: 'active' } } as any),
    isArchiving: archive.isPending,
    isRestoring: restore.isPending,
  };
}
