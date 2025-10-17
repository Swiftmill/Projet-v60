import { prisma } from '@/lib/prisma';
import { HomePageData } from './types';
import { cache } from 'react';
import { getContinueWatching } from '@/lib/api/progress';

export const getHomePageData = cache(async (): Promise<HomePageData> => {
  const [featured, latestMovies, trendingSeries, continueWatching] = await Promise.all([
    prisma.media.findFirst({
      where: { type: 'MOVIE' },
      include: { genres: { include: { genre: true } } },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.media.findMany({
      where: { type: 'MOVIE' },
      take: 10,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.media.findMany({
      where: { type: 'SERIES' },
      take: 10,
      orderBy: { updatedAt: 'desc' }
    }),
    getContinueWatching()
  ]);

  if (!featured) {
    throw new Error('Aucun média disponible dans la base. Lancez le seed.');
  }

  return {
    featured: {
      id: featured.id,
      title: featured.title,
      slug: featured.slug,
      synopsis: featured.synopsis,
      year: featured.year,
      posterUrl: featured.posterUrl,
      bannerUrl: featured.bannerUrl,
      trailerUrl: featured.trailerUrl,
      genres: featured.genres.map((item) => item.genre.name),
      watchPath: featured.type === 'MOVIE' ? `/watch/movie/${featured.slug}` : `/watch/series/${featured.slug}`
    },
    continueWatching,
    sections: [
      {
        title: 'Nouveautés',
        items: latestMovies.map((media) => ({
          id: media.id,
          title: media.title,
          slug: media.slug,
          posterUrl: media.posterUrl,
          year: media.year,
          href: media.type === 'MOVIE' ? `/movie/${media.slug}` : `/series/${media.slug}`
        }))
      },
      {
        title: 'Séries tendances',
        items: trendingSeries.map((media) => ({
          id: media.id,
          title: media.title,
          slug: media.slug,
          posterUrl: media.posterUrl,
          year: media.year,
          href: media.type === 'MOVIE' ? `/movie/${media.slug}` : `/series/${media.slug}`
        }))
      }
    ]
  };
});
