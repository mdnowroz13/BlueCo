import { z } from 'zod';

export const AcademySchema = z.object({
  _id: z.string(),
  name: z.string(),
  slug: z.string().optional(),
  status: z.enum(['active', 'inactive', 'suspended']).default('active'),
  createdAt: z.string().optional(),
});

export const CreateAcademySchema = z.object({
  name: z.string().min(2, 'Academy name must be at least 2 characters'),
  slug: z.string().optional(),
});

export type Academy = z.infer<typeof AcademySchema>;
export type CreateAcademyInput = z.infer<typeof CreateAcademySchema>;
