import { PERMISSIONS } from '../../lib/permissions.registry';

export const ATTENDANCE_PERMS = {
  READ: PERMISSIONS.ATTENDANCE.READ,
  WRITE: PERMISSIONS.ATTENDANCE.WRITE,
} as const;
