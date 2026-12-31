import { z } from 'zod';

export const projectTagSchema = z.object({
  tagId: z.coerce.number().int().positive(),
});
