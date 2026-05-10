import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';

interface UseTableStateOptions {
  defaultPage?: number;
  defaultLimit?: number;
}

export function useTableState({ defaultPage = 1, defaultLimit = 25 }: UseTableStateOptions = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page')) || defaultPage;
  const limit = Number(searchParams.get('limit')) || defaultLimit;
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams]
  );

  const setPage = useCallback((newPage: number) => {
    router.push(`${pathname}?${createQueryString('page', newPage.toString())}`, { scroll: false });
  }, [pathname, router, createQueryString]);

  const setLimit = useCallback((newLimit: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('limit', newLimit.toString());
    params.set('page', '1'); // Reset page when limit changes
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [pathname, router, searchParams]);

  const setSearch = useCallback((newSearch: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newSearch) {
      params.set('search', newSearch);
    } else {
      params.delete('search');
    }
    params.set('page', '1'); // Reset page when search changes
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [pathname, router, searchParams]);

  const setStatus = useCallback((newStatus: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newStatus) {
      params.set('status', newStatus);
    } else {
      params.delete('status');
    }
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [pathname, router, searchParams]);

  const queryFilters = useMemo(() => ({ page, limit, search, status }), [page, limit, search, status]);

  return {
    page,
    limit,
    search,
    status,
    queryFilters,
    setPage,
    setLimit,
    setSearch,
    setStatus,
  };
}
