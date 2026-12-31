'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { skillGroupSchema } from '@/lib/schemas/skill-group';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createSkillGroup(formData: FormData) {
  const d = await parseAdminForm(skillGroupSchema, formData);

  const last = await prisma.skillGroup.aggregate({
    _max: { sortOrder: true },
  });

  await prisma.skillGroup.create({
    data: {
      nameVi: d.nameVi,
      nameEn: d.nameEn,
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateSkillGroup(id: number, formData: FormData) {
  const d = await parseAdminForm(skillGroupSchema, formData);

  await prisma.skillGroup.update({
    where: { id },
    data: {
      nameVi: d.nameVi,
      nameEn: d.nameEn,
    },
  });

  invalidatePortfolio();
}

export async function deleteSkillGroup(id: number) {
  await requireAdmin();

  await prisma.skillGroup.delete({ where: { id } });

  invalidatePortfolio();
}
