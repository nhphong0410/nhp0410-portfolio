import { z } from 'zod';

export const experienceSchema = z.object({
  companyVi: z.string().trim().max(150),
  companyEn: z.string().trim().max(150),
  locationVi: z.string().trim().max(150),
  locationEn: z.string().trim().max(150),
  positionVi: z.string().trim().min(1).max(150),
  positionEn: z.string().trim().min(1).max(150),
  startDate: z.coerce.date(),
  endDate: z.union([z.literal(''), z.coerce.date()]),
});
