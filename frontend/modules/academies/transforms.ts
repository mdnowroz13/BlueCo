import type { Academy } from './schemas';

export interface AcademyDisplayModel {
  id: string;
  name: string;
  status: string;
  statusLabel: string;
  joinedDate: string;
  raw: Academy;
}

export function toAcademyDisplay(academy: Academy): AcademyDisplayModel {
  return {
    id: academy._id,
    name: academy.name,
    status: academy.status,
    statusLabel: academy.status === 'active' ? 'Active' : 'Inactive',
    joinedDate: academy.createdAt ? new Date(academy.createdAt).toLocaleDateString() : '—',
    raw: academy,
  };
}
