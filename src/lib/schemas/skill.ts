import { z } from 'zod';

export const skillSchema = z.object({
  nameVi: z.string().trim().min(1).max(100),
  nameEn: z.string().trim().min(1).max(100),
  tagId: z.union([z.literal(''), z.coerce.number().int().positive()]),
});
