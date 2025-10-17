import { authOptions } from '@/lib/auth/options';
import { getServerSession } from 'next-auth';

export async function getCurrentSession() {
  return getServerSession(authOptions);
}

export async function getCurrentUser() {
  const session = await getCurrentSession();
  return session?.user ?? null;
}
