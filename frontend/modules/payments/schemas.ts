import { z } from 'zod';

export const PaymentSchema = z.object({
  _id: z.string(),
  studentName: z.string(),
  amount: z.number(),
  status: z.enum(['Paid', 'Pending']),
  month: z.string(),
  paidAt: z.string(),
  academyId: z.string().optional(),
});

export const CreatePaymentSchema = z.object({
  studentName: z.string().min(2, 'Student name required'),
  amount: z.number().positive('Amount must be greater than 0'),
  status: z.enum(['Paid', 'Pending']).default('Paid'),
  month: z.string().min(1, 'Month required'),
  paidAt: z.string().optional(),
});

export type Payment = z.infer<typeof PaymentSchema>;
export type CreatePaymentInput = z.infer<typeof CreatePaymentSchema>;
