import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/auth/rbac';

export async function getMoviePlayback(slug: string) {
  const user = await requireUser();
  const media = await prisma.media.findUnique({
    where: { slug },
    include: { movie: { include: { asset: true } }, progresses: { where: { userId: user.id } } }
  });

  if (!media?.movie?.asset) throw new Error('Movie not found');

  return {
    media,
    asset: media.movie.asset,
    progress: media.progresses[0]?.positionSeconds ?? 0
  };
}

export async function getEpisodePlayback(slug: string, segment: string) {
  const user = await requireUser();
  const match = segment.match(/^s(\d+)e(\d+)$/i);
  if (!match) throw new Error('Segment invalide');
  const seasonNumber = Number(match[1]);
  const episodeNumber = Number(match[2]);

  const series = await prisma.media.findUnique({
    where: { slug },
    include: {
      series: true,
      seasons: {
        where: { number: seasonNumber },
        include: {
          episodes: {
            where: { number: episodeNumber },
            include: { asset: true, progresses: { where: { userId: user.id } } }
          }
        }
      }
    }
  });

  const season = series?.seasons[0];
  const episode = season?.episodes[0];
  if (!series || !episode?.asset) throw new Error('Épisode introuvable');

  return {
    series,
    season,
    episode,
    asset: episode.asset,
    progress: episode.progresses[0]?.positionSeconds ?? 0
  };
}
