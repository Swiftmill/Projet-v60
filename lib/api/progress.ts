import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';
import { ContinueWatchingItem } from '@/lib/api/types';

export async function getContinueWatching(): Promise<ContinueWatchingItem[]> {
  const user = await getCurrentUser();
  if (!user) return [];

  const progresses = await prisma.progress.findMany({
    where: { userId: user.id },
    include: { media: { include: { movie: true } }, episode: { include: { season: { include: { series: { include: { media: true } } } } } } },
    orderBy: { updatedAt: 'desc' },
    take: 6
  });

  return progresses
    .map((progress) => {
      if (progress.media) {
        return {
          id: progress.id,
          title: progress.media.title,
          href: `/watch/${progress.media.type === 'MOVIE' ? 'movie' : 'series'}/${progress.media.slug}`,
          context: progress.media.type === 'MOVIE' ? 'Film' : 'Série',
          progress: Math.min(progress.positionSeconds / Math.max((progress.media.movie?.durationMinutes ?? 60) * 60, 1), 1)
        } satisfies ContinueWatchingItem;
      }

      if (progress.episode) {
        const series = progress.episode.season.series.media;
        return {
          id: progress.id,
          title: `${series.title} • Épisode ${progress.episode.number}`,
          href: `/watch/series/${series.slug}/s${progress.episode.season.number}e${progress.episode.number}`,
          context: `Saison ${progress.episode.season.number}`,
          progress: Math.min(progress.positionSeconds / Math.max(progress.episode.durationMinutes * 60, 1), 1)
        } satisfies ContinueWatchingItem;
      }

      return null;
    })
    .filter(Boolean) as ContinueWatchingItem[];
}
