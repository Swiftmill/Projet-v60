import { requireUser } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { secondsToTimecode } from '@/lib/utils';

export default async function HistoryPage() {
  const user = await requireUser();
  const history = await prisma.progress.findMany({
    where: { userId: user.id },
    include: { media: true, episode: { include: { season: { include: { series: { include: { media: true } } } } } } },
    orderBy: { updatedAt: 'desc' }
  });

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">Historique</h1>
      <div className="space-y-4">
        {history.map((item) => {
          const targetMedia = item.media ?? item.episode?.season.series.media;
          const href = item.media
            ? `/watch/${item.media.type === 'MOVIE' ? 'movie' : 'series'}/${item.media.slug}`
            : `/watch/series/${targetMedia?.slug}/s${item.episode?.season.number}e${item.episode?.number}`;
          return (
            <Link key={item.id} href={href} className="block rounded-lg border border-white/10 p-4">
              <p className="font-medium">{targetMedia?.title}</p>
              <p className="text-xs text-foreground/60">Dernière position : {secondsToTimecode(item.positionSeconds)}</p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
