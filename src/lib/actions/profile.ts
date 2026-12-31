'use server';

import { prisma } from '@/lib/db/prisma';
import { orNull } from '@/lib/utils';
import { profileSchema } from '@/lib/schemas/profile';
import { parseAdminForm, invalidatePortfolio } from './_shared';

export async function updateProfile(formData: FormData) {
  const d = await parseAdminForm(profileSchema, formData);

  const data = {
    fullNameVi: d.fullNameVi,
    fullNameEn: d.fullNameEn,
    titleVi: d.titleVi,
    titleEn: d.titleEn,
    introVi: orNull(d.introVi),
    introEn: orNull(d.introEn),
    email: orNull(d.email),
    phone: orNull(d.phone),
    location: orNull(d.location),
  };

  await prisma.profile.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });

  invalidatePortfolio();
}
