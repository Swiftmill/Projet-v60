import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { MediaWizard } from '@/components/admin/media-wizard';

export default async function AdminNewMediaPage() {
  await requireAdmin();
  const genres = await prisma.genre.findMany({ orderBy: { name: 'asc' } });

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">Nouveau média</h1>
      <MediaWizard genres={genres} />
    </main>
  );
}
