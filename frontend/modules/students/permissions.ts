import { PERMISSIONS } from '../../lib/permissions.registry';

/** Student module permissions */
export const STUDENT_PERMS = {
  READ: PERMISSIONS.STUDENTS.READ,
  WRITE: PERMISSIONS.STUDENTS.WRITE,
  DELETE: PERMISSIONS.STUDENTS.DELETE,
} as const;
