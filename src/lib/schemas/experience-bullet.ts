import { z } from "zod";

export const experienceBulletSchema = z.object({
  textVi: z.string().trim().min(1).max(1000),
  textEn: z.string().trim().min(1).max(1000),
});
