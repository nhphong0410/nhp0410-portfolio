'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { experienceSchema } from '@/lib/schemas/experience';
import { orNull } from '@/lib/utils';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function createExperience(formData: FormData) {
  const d = await parseAdminForm(experienceSchema, formData);

  const last = await prisma.experience.aggregate({
    _max: { sortOrder: true },
  });

  await prisma.experience.create({
    data: {
      companyVi: orNull(d.companyVi),
      companyEn: orNull(d.companyEn),
      locationVi: orNull(d.locationVi),
      locationEn: orNull(d.locationEn),
      positionVi: d.positionVi,
      positionEn: d.positionEn,
      startDate: d.startDate,
      endDate: d.endDate === '' ? null : d.endDate,
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function updateExperience(id: number, formData: FormData) {
  const d = await parseAdminForm(experienceSchema, formData);

  await prisma.experience.update({
    where: { id },
    data: {
      companyVi: orNull(d.companyVi),
      companyEn: orNull(d.companyEn),
      locationVi: orNull(d.locationVi),
      locationEn: orNull(d.locationEn),
      positionVi: d.positionVi,
      positionEn: d.positionEn,
      startDate: d.startDate,
      endDate: d.endDate === '' ? null : d.endDate,
    },
  });

  invalidatePortfolio();
}

export async function deleteExperience(id: number) {
  await requireAdmin();

  await prisma.experience.delete({ where: { id } });

  invalidatePortfolio();
}
