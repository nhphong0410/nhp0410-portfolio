import { z } from 'zod';

const emailField = z
  .string()
  .trim()
  .max(255)
  .refine((v) => v === '' || /^\S+@\S+\.\S+$/.test(v), 'Email không hợp lệ');

export const profileSchema = z.object({
  fullNameVi: z.string().trim().min(1).max(100),
  fullNameEn: z.string().trim().min(1).max(100),
  titleVi: z.string().trim().min(1).max(150),
  titleEn: z.string().trim().min(1).max(150),
  introVi: z.string().trim().max(2000),
  introEn: z.string().trim().max(2000),
  email: emailField,
  phone: z.string().trim().max(30),
  location: z.string().trim().max(150),
});
