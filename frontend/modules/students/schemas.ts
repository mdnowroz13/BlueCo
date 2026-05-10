import { z } from 'zod';

// ─── API Response Schemas ───────────────────────────────────────────────
export const StudentSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  status: z.enum(['active', 'inactive', 'suspended']).default('active'),
  academyId: z.string().optional(),
  batchIds: z.array(z.string()).optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const StudentListResponseSchema = z.union([
  z.array(StudentSchema),
  z.object({
    data: z.array(StudentSchema),
    pagination: z.object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      totalPages: z.number(),
    }).optional(),
  }),
]);

// ─── Form Validation Schemas ────────────────────────────────────────────
export const CreateStudentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits').optional(),
  status: z.enum(['active', 'inactive']).default('active'),
});

export const UpdateStudentSchema = CreateStudentSchema.partial();

// ─── Type Exports ───────────────────────────────────────────────────────
export type Student = z.infer<typeof StudentSchema>;
export type CreateStudentInput = z.infer<typeof CreateStudentSchema>;
export type UpdateStudentInput = z.infer<typeof UpdateStudentSchema>;
