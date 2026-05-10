/**
 * Typed Permission Registry
 * 
 * Single source of truth for all permission strings.
 * Mirrors backend/constants/permissions.js exactly.
 * Use PERMISSIONS.STUDENTS.READ instead of magic strings like 'students:read'.
 */

// ─── Domain-Structured Permission Constants ─────────────────────────────
export const PERMISSIONS = {
  PLATFORM: {
    MANAGE: 'platform:manage',
  },
  ACADEMIES: {
    READ: 'academies:read',
    WRITE: 'academies:write',
  },
  USERS: {
    READ: 'users:read',
    WRITE: 'users:write',
  },
  SUBSCRIPTIONS: {
    READ: 'subscriptions:read',
    WRITE: 'subscriptions:write',
  },
  REVENUE: {
    READ: 'revenue:read',
  },
  LOGS: {
    READ: 'logs:read',
  },
  FEATURES: {
    WRITE: 'features:write',
  },
  SETTINGS: {
    WRITE: 'settings:write',
  },
  ACADEMY: {
    READ: 'academy:read',
    MANAGE: 'academy:manage',
  },
  STUDENTS: {
    READ: 'students:read',
    WRITE: 'students:write',
    DELETE: 'students:delete',
  },
  COACHES: {
    READ: 'coaches:read',
    WRITE: 'coaches:write',
    DELETE: 'coaches:delete',
  },
  EMPLOYEES: {
    READ: 'employees:read',
    WRITE: 'employees:write',
  },
  BATCHES: {
    READ: 'batches:read',
    WRITE: 'batches:write',
    DELETE: 'batches:delete',
  },
  ATTENDANCE: {
    READ: 'attendance:read',
    WRITE: 'attendance:write',
  },
  PAYMENTS: {
    READ: 'payments:read',
    WRITE: 'payments:write',
    DELETE: 'payments:delete',
  },
  EVENTS: {
    READ: 'events:read',
    WRITE: 'events:write',
    DELETE: 'events:delete',
  },
  REPORTS: {
    READ: 'reports:read',
  },
  ANNOUNCEMENTS: {
    READ: 'announcements:read',
    WRITE: 'announcements:write',
  },
  TICKETS: {
    READ: 'tickets:read',
    WRITE: 'tickets:write',
    DELETE: 'tickets:delete',
  },
  TASKS: {
    READ: 'tasks:read',
    WRITE: 'tasks:write',
  },
  PROFILE: {
    READ: 'profile:read',
  },
  SCHEDULE: {
    READ: 'schedule:read',
  },
  ADMISSIONS: {
    READ: 'admissions:read',
    WRITE: 'admissions:write',
  },
  PERFORMANCE: {
    WRITE: 'performance:write',
  },
  STUDENT: {
    PROFILE_READ: 'student:profile:read',
    ATTENDANCE_READ: 'student:attendance:read',
    PAYMENTS_READ: 'student:payments:read',
    PERFORMANCE_READ: 'student:performance:read',
    EVENTS_READ: 'student:events:read',
    NOTIFICATIONS_READ: 'student:notifications:read',
  },
} as const;

// ─── Type Extraction ────────────────────────────────────────────────────
type DeepValues<T> = T extends string ? T : { [K in keyof T]: DeepValues<T[K]> }[keyof T];
export type Permission = DeepValues<typeof PERMISSIONS>;

// ─── Permission Check Utilities ─────────────────────────────────────────
export function can(userPermissions: string[] = [], required?: Permission | string): boolean {
  if (!required) return true;
  return userPermissions.includes('*') || userPermissions.includes(required);
}

export function canAny(userPermissions: string[] = [], required: (Permission | string)[]): boolean {
  return required.some((perm) => can(userPermissions, perm));
}

export function canAll(userPermissions: string[] = [], required: (Permission | string)[]): boolean {
  return required.every((perm) => can(userPermissions, perm));
}
