'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { statSchema } from '@/lib/schemas/stat';
import { orNull } from '@/lib/utils';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createStat(formData: FormData) {
  const d = await parseAdminForm(statSchema, formData);

  const last = await prisma.stat.aggregate({ _max: { sortOrder: true } });

  await prisma.stat.create({
    data: {
      valueVi: d.valueVi,
      valueEn: d.valueEn,
      labelVi: orNull(d.labelVi),
      labelEn: orNull(d.labelEn),
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateStat(id: number, formData: FormData) {
  const d = await parseAdminForm(statSchema, formData);

  await prisma.stat.update({
    where: { id },
    data: {
      valueVi: d.valueVi,
      valueEn: d.valueEn,
      labelVi: orNull(d.labelVi),
      labelEn: orNull(d.labelEn),
    },
  });

  invalidatePortfolio();
}

export async function deleteStat(id: number) {
  await requireAdmin();

  await prisma.stat.delete({ where: { id } });

  invalidatePortfolio();
}
