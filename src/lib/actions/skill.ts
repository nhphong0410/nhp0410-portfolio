'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { skillSchema } from '@/lib/schemas/skill';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createSkill(groupId: number, formData: FormData) {
  const d = await parseAdminForm(skillSchema, formData);

  const last = await prisma.skill.aggregate({
    where: { groupId },
    _max: { sortOrder: true },
  });

  await prisma.skill.create({
    data: {
      groupId,
      nameVi: d.nameVi,
      nameEn: d.nameEn,
      tagId: d.tagId === '' ? null : d.tagId,
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateSkill(id: number, formData: FormData) {
  const d = await parseAdminForm(skillSchema, formData);

  await prisma.skill.update({
    where: { id },
    data: {
      nameVi: d.nameVi,
      nameEn: d.nameEn,
      tagId: d.tagId === '' ? null : d.tagId,
    },
  });

  invalidatePortfolio();
}

export async function deleteSkill(id: number) {
  await requireAdmin();

  await prisma.skill.delete({ where: { id } });

  invalidatePortfolio();
}
