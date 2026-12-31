import { z } from 'zod';

export const skillGroupSchema = z.object({
  nameVi: z.string().trim().min(1).max(100),
  nameEn: z.string().trim().min(1).max(100),
});
