import { PERMISSIONS } from '../../lib/permissions.registry';

export const EMPLOYEE_PERMS = {
  READ: PERMISSIONS.EMPLOYEES.READ,
  WRITE: PERMISSIONS.EMPLOYEES.WRITE,
} as const;
