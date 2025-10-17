import Link from 'next/link';
import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export default async function AdminMediaListPage() {
  await requireAdmin();
  const media = await prisma.media.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Médias</h1>
        <Link className="rounded-md bg-accent px-4 py-2 text-sm font-medium" href="/admin/media/new">
          Nouveau média
        </Link>
      </div>
      <div className="space-y-3">
        {media.map((item) => (
          <Link key={item.id} href={`/admin/media/${item.id}/edit`} className="block rounded-lg border border-white/10 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-foreground/60">{item.type} • {item.year}</p>
              </div>
              <span className="text-xs text-foreground/60">{item.slug}</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
