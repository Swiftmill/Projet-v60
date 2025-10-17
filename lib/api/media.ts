import { prisma } from '@/lib/prisma';

export async function getMovieBySlug(slug: string) {
  return prisma.media.findUnique({
    where: { slug },
    include: {
      genres: { include: { genre: true } },
      comments: { include: { user: true }, orderBy: { createdAt: 'desc' } },
      movie: { include: { asset: true } }
    }
  });
}

export async function getSeriesBySlug(slug: string) {
  return prisma.media.findUnique({
    where: { slug },
    include: {
      genres: { include: { genre: true } },
      comments: { include: { user: true }, orderBy: { createdAt: 'desc' } },
      seasons: {
        orderBy: { number: 'asc' },
        include: {
          episodes: {
            orderBy: { number: 'asc' },
            include: { asset: true }
          }
        }
      }
    }
  });
}
