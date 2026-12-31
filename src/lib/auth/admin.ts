import 'server-only';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/server';
import { ADMIN_ROUTES } from '@/constants/route';

const adminUsername = process.env.ADMIN_USERNAME?.trim().toLowerCase();

export async function getAdminSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  const username = session?.user?.username?.toLowerCase();

  if (!adminUsername || !username || username !== adminUsername) return null;
  return session;
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect(ADMIN_ROUTES.ADMIN_LOGIN);
  return session;
}
