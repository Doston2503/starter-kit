import { z } from 'zod';

export const userFormSchema = z.object({
  name: z.string().min(2, 'Min 2 ta belgi').max(80),
  username: z.string().min(2).max(40),
  email: z.string().min(1).email(),
  phone: z.string().min(5).max(40),
  website: z.string().max(120).optional().or(z.literal('')),
  company: z.string().max(80).optional().or(z.literal('')),
  city: z.string().max(80).optional().or(z.literal('')),
});

export type UserFormValues = z.infer<typeof userFormSchema>;
