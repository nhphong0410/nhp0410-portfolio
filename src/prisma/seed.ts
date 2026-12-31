import { prisma } from '@/lib/db/prisma';

async function main() {
  // Xóa dữ liệu cũ, theo thứ tự từ bảng con tới bảng cha
  await prisma.projectTag.deleteMany();
  await prisma.projectBullet.deleteMany();
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.skillGroup.deleteMany();
  await prisma.experienceBullet.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.stat.deleteMany();
  await prisma.tag.deleteMany();

  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      fullNameVi: '[Họ và tên]',
      fullNameEn: '[Full name]',
      titleVi: '[Chức danh hiện tại]',
      titleEn: '[Current job title]',
      introVi: '[Đoạn giới thiệu tiếng Việt]',
      introEn: '[Introduction in English]',
    },
  });

  await prisma.stat.createMany({
    data: [
      {
        valueVi: '[Số]',
        valueEn: '[Number]',
        labelVi: '[Năm kinh nghiệm]',
        labelEn: '[Years of experience]',
        sortOrder: 0,
      },
      {
        valueVi: '[Số]',
        valueEn: '[Number]',
        labelVi: '[Dự án đã tham gia]',
        labelEn: '[Projects delivered]',
        sortOrder: 1,
      },
    ],
  });

  const nextjs = await prisma.tag.create({
    data: { slug: 'nextjs', name: 'Next.js', iconKey: 'nextjs.svg' },
  });
  const postgres = await prisma.tag.create({
    data: { slug: 'postgresql', name: 'PostgreSQL', iconKey: 'postgresql.svg' },
  });
  const react = await prisma.tag.create({
    data: { slug: 'react', name: 'React', iconKey: 'react.svg' },
  });
  const ts = await prisma.tag.create({
    data: { slug: 'typescript', name: 'TypeScript', iconKey: 'typescript.svg' },
  });

  await prisma.experience.create({
    data: {
      companyVi: '[Tên công ty]',
      companyEn: '[Company name]',
      locationVi: '[Địa điểm]',
      locationEn: '[Location]',
      positionVi: '[Vị trí đang đảm nhiệm]',
      positionEn: '[Current position]',
      startDate: new Date('2022-01-01'),
      endDate: null,
      sortOrder: 0,
      bullets: {
        create: [
          { textVi: '[Thành tích 1]', textEn: '[Achievement 1]', sortOrder: 0 },
          { textVi: '[Thành tích 2]', textEn: '[Achievement 2]', sortOrder: 1 },
        ],
      },
    },
  });

  await prisma.skillGroup.create({
    data: {
      nameVi: '[Nhóm kỹ năng 1]',
      nameEn: '[Skill group 1]',
      sortOrder: 0,
      skills: {
        create: [
          {
            nameVi: '[Kỹ năng 1]',
            nameEn: '[Skill 1]',
            tagId: nextjs.id,
            sortOrder: 0,
          },
          {
            nameVi: '[Kỹ năng 2]',
            nameEn: '[Skill 2]',
            tagId: react.id,
            sortOrder: 1,
          },
        ],
      },
    },
  });

  await prisma.project.create({
    data: {
      nameVi: '[Tên dự án 1]',
      nameEn: '[Project 1]',
      companyVi: '[Tên công ty]',
      companyEn: '[Company name]',
      roleVi: '[Vai trò của bạn]',
      roleEn: '[Your role]',
      descriptionVi: '[Mô tả tiếng Việt]',
      descriptionEn: '[Description in English]',
      sortOrder: 0,
      bullets: {
        create: [
          {
            textVi: '[Thành tích dự án]',
            textEn: '[Project achievement]',
            sortOrder: 0,
          },
        ],
      },
      tags: {
        create: [
          { tagId: nextjs.id, sortOrder: 0 },
          { tagId: postgres.id, sortOrder: 1 },
          { tagId: ts.id, sortOrder: 2 },
        ],
      },
    },
  });
}

main()
  .then(() => console.log('Seed xong'))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
