import { z } from 'zod';

export const LeadStatusEnum = z.enum(['new', 'contacted', 'qualified', 'lost', 'won']);

export const CreateLeadSchema = z.object({
  name: z.string().trim().min(1, 'Nome obrigatório').max(120),
  email: z.string().trim().toLowerCase().email('E-mail inválido'),
  status: LeadStatusEnum.default('new'),
  notes: z.string().max(2000).optional().nullable(),
});

export const UpdateLeadSchema = CreateLeadSchema.partial().extend({
  id: z.string().uuid(),
});

export type CreateLeadInput = z.infer<typeof CreateLeadSchema>;
export type UpdateLeadInput = z.infer<typeof UpdateLeadSchema>;
