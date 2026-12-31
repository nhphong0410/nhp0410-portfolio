'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { projectBulletSchema } from '@/lib/schemas/project-bullet';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createProjectBullet(
  projectId: number,
  formData: FormData,
) {
  const d = await parseAdminForm(projectBulletSchema, formData);

  const last = await prisma.projectBullet.aggregate({
    where: { projectId },
    _max: { sortOrder: true },
  });

  await prisma.projectBullet.create({
    data: {
      projectId,
      textVi: d.textVi,
      textEn: d.textEn,
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateProjectBullet(id: number, formData: FormData) {
  const d = await parseAdminForm(projectBulletSchema, formData);

  await prisma.projectBullet.update({
    where: { id },
    data: {
      textVi: d.textVi,
      textEn: d.textEn,
    },
  });

  invalidatePortfolio();
}

export async function deleteProjectBullet(id: number) {
  await requireAdmin();

  await prisma.projectBullet.delete({ where: { id } });

  invalidatePortfolio();
}
