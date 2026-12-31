'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { projectSchema } from '@/lib/schemas/project';
import { orNull } from '@/lib/utils';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createProject(formData: FormData) {
  const d = await parseAdminForm(projectSchema, formData);

  const last = await prisma.project.aggregate({ _max: { sortOrder: true } });

  await prisma.project.create({
    data: {
      nameVi: d.nameVi,
      nameEn: d.nameEn,
      companyVi: orNull(d.companyVi),
      companyEn: orNull(d.companyEn),
      roleVi: d.roleVi,
      roleEn: d.roleEn,
      descriptionVi: orNull(d.descriptionVi),
      descriptionEn: orNull(d.descriptionEn),
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateProject(id: number, formData: FormData) {
  const d = await parseAdminForm(projectSchema, formData);

  await prisma.project.update({
    where: { id },
    data: {
      nameVi: d.nameVi,
      nameEn: d.nameEn,
      companyVi: orNull(d.companyVi),
      companyEn: orNull(d.companyEn),
      roleVi: d.roleVi,
      roleEn: d.roleEn,
      descriptionVi: orNull(d.descriptionVi),
      descriptionEn: orNull(d.descriptionEn),
    },
  });

  invalidatePortfolio();
}

export async function deleteProject(id: number) {
  await requireAdmin();

  await prisma.project.delete({ where: { id } });

  invalidatePortfolio();
}
