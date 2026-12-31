import { z } from 'zod';

export const statSchema = z.object({
  valueVi: z.string().trim().min(1).max(20),
  valueEn: z.string().trim().min(1).max(20),
  labelVi: z.string().trim().max(150),
  labelEn: z.string().trim().max(150),
});
