'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { experienceBulletSchema } from '@/lib/schemas/experience-bullet';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createExperienceBullet(
  experienceId: number,
  formData: FormData,
) {
  const d = await parseAdminForm(experienceBulletSchema, formData);

  const last = await prisma.experienceBullet.aggregate({
    where: { experienceId },
    _max: { sortOrder: true },
  });

  await prisma.experienceBullet.create({
    data: {
      experienceId,
      textVi: d.textVi,
      textEn: d.textEn,
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateExperienceBullet(id: number, formData: FormData) {
  const d = await parseAdminForm(experienceBulletSchema, formData);

  await prisma.experienceBullet.update({
    where: { id },
    data: {
      textVi: d.textVi,
      textEn: d.textEn,
    },
  });

  invalidatePortfolio();
}

export async function deleteExperienceBullet(id: number) {
  await requireAdmin();

  await prisma.experienceBullet.delete({ where: { id } });

  invalidatePortfolio();
}
