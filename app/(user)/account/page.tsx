import { requireUser } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';

export default async function AccountPage() {
  const user = await requireUser();
  const profile = await prisma.profile.findUnique({ where: { userId: user.id } });

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">Mon profil</h1>
      <section className="flex items-center gap-4 rounded-xl border border-white/10 p-6">
        {profile?.avatarUrl ? (
          <Image src={profile.avatarUrl} alt={user.name ?? 'Avatar'} width={80} height={80} className="rounded-full" />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted text-3xl uppercase">
            {user.name?.[0] ?? user.email?.[0] ?? 'U'}
          </div>
        )}
        <div>
          <p className="text-xl font-medium">{user.name ?? 'Utilisateur'}</p>
          <p className="text-sm text-foreground/70">{user.email}</p>
          <p className="mt-2 text-sm text-foreground/60">{profile?.bio ?? 'Ajoutez une bio pour personnaliser votre profil.'}</p>
        </div>
      </section>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/account/watchlist" className="rounded-lg border border-white/10 p-4 text-sm text-foreground/80">
          Ma liste
        </Link>
        <Link href="/account/history" className="rounded-lg border border-white/10 p-4 text-sm text-foreground/80">
          Historique
        </Link>
      </div>
    </main>
  );
}
