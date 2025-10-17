import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [mediaCount, userCount, commentCount] = await Promise.all([
    prisma.media.count(),
    prisma.user.count(),
    prisma.comment.count()
  ]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-10">
      <h1 className="text-3xl font-semibold">Tableau de bord</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 p-4">
          <p className="text-sm text-foreground/60">Médias</p>
          <p className="text-3xl font-bold">{mediaCount}</p>
        </div>
        <div className="rounded-xl border border-white/10 p-4">
          <p className="text-sm text-foreground/60">Utilisateurs</p>
          <p className="text-3xl font-bold">{userCount}</p>
        </div>
        <div className="rounded-xl border border-white/10 p-4">
          <p className="text-sm text-foreground/60">Commentaires</p>
          <p className="text-3xl font-bold">{commentCount}</p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Link href="/admin/media" className="rounded-lg border border-white/10 p-4 text-sm text-foreground/80">
          Gestion des médias
        </Link>
        <Link href="/admin/users" className="rounded-lg border border-white/10 p-4 text-sm text-foreground/80">
          Utilisateurs
        </Link>
        <Link href="/admin/comments" className="rounded-lg border border-white/10 p-4 text-sm text-foreground/80">
          Commentaires
        </Link>
      </div>
    </main>
  );
}
