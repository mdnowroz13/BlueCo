import type { Employee } from './schemas';

export interface EmployeeDisplayModel {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  typeLabel: string;
  status: string;
  statusLabel: string;
  joinedDate: string;
  raw: Employee;
}

const TYPE_LABELS: Record<string, string> = {
  receptionist: 'Receptionist',
  accountant: 'Accountant',
  support_staff: 'Support Staff',
  analyst: 'Analyst',
  ground_staff: 'Ground Staff',
  manager: 'Manager',
};

export function toEmployeeDisplay(employee: Employee): EmployeeDisplayModel {
  return {
    id: employee._id,
    name: employee.name || '—',
    email: employee.email || '—',
    phone: employee.phone || '—',
    type: employee.type,
    typeLabel: TYPE_LABELS[employee.type] || employee.type,
    status: employee.status,
    statusLabel: employee.status === 'active' ? 'Active' : employee.status === 'suspended' ? 'Suspended' : 'Inactive',
    joinedDate: employee.createdAt ? new Date(employee.createdAt).toLocaleDateString() : '—',
    raw: employee,
  };
}
