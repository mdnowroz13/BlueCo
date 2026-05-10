import { PERMISSIONS } from '../../lib/permissions.registry';

export const ACADEMY_PERMS = {
  READ: PERMISSIONS.ACADEMIES.READ,
  WRITE: PERMISSIONS.ACADEMIES.WRITE,
} as const;
