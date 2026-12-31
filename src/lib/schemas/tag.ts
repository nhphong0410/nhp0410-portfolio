import { z } from 'zod';

export const tagCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug chỉ gồm chữ thường, số và dấu gạch ngang'),
  name: z.string().trim().min(1).max(100),
});

export const tagUpdateSchema = z.object({
  name: z.string().trim().min(1).max(100),
});
