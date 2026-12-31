import 'server-only';
import { cacheTag, cacheLife } from 'next/cache';
import { prisma } from '@/lib/db/prisma';
import { PORTFOLIO_CACHE_TAG, PORTFOLIO_CACHE_LIFE } from '@/constants/cache';

export async function getProfile() {
  'use cache';
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife(PORTFOLIO_CACHE_LIFE);
  return prisma.profile.findUnique({ where: { id: 1 } });
}

export async function getStats() {
  'use cache';
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife(PORTFOLIO_CACHE_LIFE);
  return prisma.stat.findMany({ orderBy: { sortOrder: 'asc' } });
}

export async function getExperiences() {
  'use cache';
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife(PORTFOLIO_CACHE_LIFE);
  return prisma.experience.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { bullets: { orderBy: { sortOrder: 'asc' } } },
  });
}

export async function getSkillGroups() {
  'use cache';
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife(PORTFOLIO_CACHE_LIFE);
  return prisma.skillGroup.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      skills: {
        orderBy: { sortOrder: 'asc' },
        include: { tag: true },
      },
    },
  });
}

export async function getProjects() {
  'use cache';
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife(PORTFOLIO_CACHE_LIFE);
  return prisma.project.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      bullets: { orderBy: { sortOrder: 'asc' } },
      tags: {
        orderBy: { sortOrder: 'asc' },
        include: { tag: true },
      },
    },
  });
}
