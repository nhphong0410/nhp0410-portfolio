import { z } from 'zod';

export const projectSchema = z.object({
  nameVi: z.string().trim().min(1).max(150),
  nameEn: z.string().trim().min(1).max(150),
  companyVi: z.string().trim().max(150),
  companyEn: z.string().trim().max(150),
  roleVi: z.string().trim().min(1).max(150),
  roleEn: z.string().trim().min(1).max(150),
  descriptionVi: z.string().trim().max(2000),
  descriptionEn: z.string().trim().max(2000),
});
