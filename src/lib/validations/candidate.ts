import { z } from 'zod';

export const candidateCreateSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  country: z.string().min(1, 'El país es requerido'),
  timezone: z.string().min(1, 'La zona horaria es requerida'),
  role_type: z.enum(['accountant', 'admin_assistant', 'va', 'web_developer'], {
    message: 'El tipo de rol es requerido',
  }),
});

export const candidateUpdateSchema = candidateCreateSchema.partial();

export type CandidateCreateFormData = z.infer<typeof candidateCreateSchema>;
export type CandidateUpdateFormData = z.infer<typeof candidateUpdateSchema>;
