import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { SeasonForm } from '@/components/admin/season-form';

interface Props {
  params: { id: string };
}

export default async function AdminSeriesSeasonsPage({ params }: Props) {
  await requireAdmin();
  const series = await prisma.series.findUnique({
    where: { mediaId: params.id },
    include: {
      media: true,
      seasons: {
        orderBy: { number: 'asc' }
      }
    }
  });

  if (!series) {
    return <div className="p-6">Série introuvable.</div>;
  }

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Saisons — {series.media.title}</h1>
        <p className="text-sm text-foreground/60">Gérez les saisons et leurs épisodes.</p>
      </div>
      <SeasonForm seriesId={series.mediaId} />
      <div className="space-y-4">
        {series.seasons.map((season) => (
          <div key={season.id} className="rounded-lg border border-white/10 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Saison {season.number}</p>
                <p className="text-xs text-foreground/60">{season.title}</p>
              </div>
              <Link className="text-sm text-accent" href={`/admin/seasons/${season.id}/episodes`}>
                Gérer les épisodes
              </Link>
            </div>
            <p className="mt-2 text-sm text-foreground/70">{season.synopsis}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
