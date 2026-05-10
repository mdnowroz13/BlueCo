import { z } from 'zod';

export const AttendanceSchema = z.object({
  _id: z.string(),
  studentName: z.string(),
  sport: z.string(),
  date: z.string(),
  status: z.enum(['Present', 'Absent']),
  academyId: z.string().optional(),
});

export const CreateAttendanceSchema = z.object({
  studentName: z.string().min(2, 'Student name required'),
  sport: z.string().min(1, 'Sport required'),
  date: z.string().min(1, 'Date required'),
  status: z.enum(['Present', 'Absent']).default('Present'),
});

export type AttendanceRecord = z.infer<typeof AttendanceSchema>;
export type CreateAttendanceInput = z.infer<typeof CreateAttendanceSchema>;
