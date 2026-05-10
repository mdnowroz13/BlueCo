import type { Student } from './schemas';

/**
 * Transforms raw backend Student DTO into a UI-ready display model.
 * Never render raw API data directly in tables.
 */
export interface StudentDisplayModel {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  statusLabel: string;
  joinedDate: string;
  raw: Student;
}

export function toStudentDisplay(student: Student): StudentDisplayModel {
  return {
    id: student._id,
    name: student.name || '—',
    email: student.email || '—',
    phone: student.phone || '—',
    status: student.status,
    statusLabel: student.status === 'active' ? 'Active' : student.status === 'suspended' ? 'Suspended' : 'Inactive',
    joinedDate: student.createdAt ? new Date(student.createdAt).toLocaleDateString() : '—',
    raw: student,
  };
}

export function toStudentDisplayList(students: Student[]): StudentDisplayModel[] {
  return students.map(toStudentDisplay);
}
