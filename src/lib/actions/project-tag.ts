'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { projectTagSchema } from '@/lib/schemas/project-tag';
import {
  parseAdminForm,
  nextSortOrder,
  invalidatePortfolio,
} from './_shared';

export async function addProjectTag(projectId: number, formData: FormData) {
  const d = await parseAdminForm(projectTagSchema, formData);

  const last = await prisma.projectTag.aggregate({
    where: { projectId },
    _max: { sortOrder: true },
  });

  // Bỏ qua nếu tag đã được gắn (khóa chính là (projectId, tagId))
  await prisma.projectTag.upsert({
    where: { projectId_tagId: { projectId, tagId: d.tagId } },
    update: {},
    create: {
      projectId,
      tagId: d.tagId,
      sortOrder: nextSortOrder(last._max.sortOrder),
    },
  });

  invalidatePortfolio();
}

export async function removeProjectTag(projectId: number, tagId: number) {
  await requireAdmin();

  await prisma.projectTag.delete({
    where: { projectId_tagId: { projectId, tagId } },
  });

  invalidatePortfolio();
}
