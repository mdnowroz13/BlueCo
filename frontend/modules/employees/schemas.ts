import { z } from 'zod';

export const EmployeeSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  type: z.enum(['receptionist', 'accountant', 'support_staff', 'analyst', 'ground_staff', 'manager']),
  status: z.enum(['active', 'inactive', 'suspended']).default('active'),
  academyId: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const CreateEmployeeSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits').optional(),
  type: z.enum(['receptionist', 'accountant', 'support_staff', 'analyst', 'ground_staff', 'manager']),
  status: z.enum(['active', 'inactive']).default('active'),
});

export type Employee = z.infer<typeof EmployeeSchema>;
export type CreateEmployeeInput = z.infer<typeof CreateEmployeeSchema>;
