import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { EpisodeForm } from '@/components/admin/episode-form';
import Link from 'next/link';

interface Props {
  params: { id: string };
}

export default async function AdminSeasonEpisodesPage({ params }: Props) {
  await requireAdmin();
  const season = await prisma.season.findUnique({
    where: { id: params.id },
    include: {
      series: { include: { media: true } },
      episodes: {
        orderBy: { number: 'asc' }
      }
    }
  });

  if (!season) {
    return <div className="p-6">Saison introuvable.</div>;
  }

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-semibold">
          {season.series.media.title} — Saison {season.number}
        </h1>
        <Link className="text-sm text-accent" href={`/admin/series/${season.seriesId}/seasons`}>
          Retour aux saisons
        </Link>
      </div>
      <EpisodeForm seasonId={season.id} />
      <div className="space-y-4">
        {season.episodes.map((episode) => (
          <div key={episode.id} className="rounded-lg border border-white/10 p-4">
            <p className="font-semibold">Épisode {episode.number} — {episode.title}</p>
            <p className="text-xs text-foreground/60">Durée : {episode.durationMinutes} minutes</p>
          </div>
        ))}
      </div>
    </main>
  );
}
