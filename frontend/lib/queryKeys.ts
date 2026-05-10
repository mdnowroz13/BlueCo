// Centralized Query Key Factory

export const queryKeys = {
  academies: {
    all: ['academies'] as const,
    list: (filters: Record<string, any>) => ['academies', 'list', filters] as const,
    detail: (id: string) => ['academies', 'detail', id] as const,
  },
  users: {
    all: ['users'] as const,
    list: (filters: Record<string, any>) => ['users', 'list', filters] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
  students: {
    all: ['students'] as const,
    list: (filters: Record<string, any>) => ['students', 'list', filters] as const,
    detail: (id: string) => ['students', 'detail', id] as const,
  },
  coaches: {
    all: ['coaches'] as const,
    list: (filters: Record<string, any>) => ['coaches', 'list', filters] as const,
    detail: (id: string) => ['coaches', 'detail', id] as const,
  },
  employees: {
    all: ['employees'] as const,
    list: (filters: Record<string, any>) => ['employees', 'list', filters] as const,
    detail: (id: string) => ['employees', 'detail', id] as const,
  },
  payments: {
    all: ['payments'] as const,
    list: (filters: Record<string, any>) => ['payments', 'list', filters] as const,
    detail: (id: string) => ['payments', 'detail', id] as const,
  },
  logs: {
    all: ['logs'] as const,
    list: (filters: Record<string, any>) => ['logs', 'list', filters] as const,
  },
  features: {
    all: ['features'] as const,
  },
  subscriptions: {
    all: ['subscriptions'] as const,
  },
  attendance: {
    all: ['attendance'] as const,
    list: (filters: Record<string, any>) => ['attendance', 'list', filters] as const,
  },
  batches: {
    all: ['batches'] as const,
    list: (filters: Record<string, any>) => ['batches', 'list', filters] as const,
  },
  dashboard: {
    summary: (role: string) => ['dashboard', role] as const,
  }
};
