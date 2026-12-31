import 'server-only';
import type { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { requireAdmin } from '@/lib/auth/admin';
import { PORTFOLIO_CACHE_TAG } from '@/constants/cache';

export async function parseAdminForm<S extends z.ZodType>(
  schema: S,
  formData: FormData,
): Promise<z.infer<S>> {
  await requireAdmin();
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  return parsed.data;
}

export function nextSortOrder(max: number | null | undefined): number {
  return (max ?? -1) + 1;
}

export function invalidatePortfolio(): void {
  revalidateTag(PORTFOLIO_CACHE_TAG, 'max');
}
