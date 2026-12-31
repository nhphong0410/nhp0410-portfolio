'use server';

import { prisma } from '@/lib/db/prisma';
import { requireAdmin } from '@/lib/auth/admin';
import { tagCreateSchema, tagUpdateSchema } from '@/lib/schemas/tag';
import { readSafeSvg } from '@/lib/svg';
import { put, del } from '@vercel/blob';
import { parseAdminForm, invalidatePortfolio } from './_shared';

export async function createTag(formData: FormData) {
  const d = await parseAdminForm(tagCreateSchema, formData);

  const exists = await prisma.tag.findUnique({
    where: { slug: d.slug },
  });
  if (exists) throw new Error('Slug đã tồn tại');

  await prisma.tag.create({ data: d });

  invalidatePortfolio();
}

// Slug không đổi sau khi tạo, nên chỉ cập nhật tên
export async function updateTag(id: number, formData: FormData) {
  const d = await parseAdminForm(tagUpdateSchema, formData);

  await prisma.tag.update({
    where: { id },
    data: { name: d.name },
  });

  invalidatePortfolio();
}

// Xóa tag: skills.tag_id về null, project_tags tự xóa theo cascade
export async function deleteTag(id: number) {
  await requireAdmin();

  await prisma.tag.delete({ where: { id } });

  invalidatePortfolio();
}

export async function uploadTagIcon(tagId: number, formData: FormData) {
  await requireAdmin();

  const file = formData.get('icon');
  if (!(file instanceof File)) throw new Error('Chưa chọn file');

  await readSafeSvg(file); // kiểm tra kích thước, định dạng và nội dung

  const tag = await prisma.tag.findUnique({ where: { id: tagId } });
  if (!tag) throw new Error('Tag không tồn tại');

  // addRandomSuffix tránh trình duyệt dùng lại icon cũ khi đổi file
  const blob = await put(`tags/${tag.slug}.svg`, file, {
    access: 'public',
    contentType: 'image/svg+xml',
    addRandomSuffix: true,
  });

  if (tag.iconUrl) await del(tag.iconUrl).catch(() => {});

  await prisma.tag.update({
    where: { id: tagId },
    data: { iconUrl: blob.url },
  });

  invalidatePortfolio();
}

export async function removeTagIcon(tagId: number) {
  await requireAdmin();

  const tag = await prisma.tag.findUnique({ where: { id: tagId } });
  if (!tag) throw new Error('Tag không tồn tại');

  if (tag.iconUrl) await del(tag.iconUrl).catch(() => {});

  await prisma.tag.update({
    where: { id: tagId },
    data: { iconUrl: null },
  });

  invalidatePortfolio();
}
