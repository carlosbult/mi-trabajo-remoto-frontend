import { z } from 'zod';

export const interviewScheduleSchema = z.object({
  scheduled_at: z.string().min(1, 'La fecha es requerida'),
});

export type InterviewScheduleFormData = z.infer<typeof interviewScheduleSchema>;
