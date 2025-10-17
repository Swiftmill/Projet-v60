'use server';

import { prisma } from '@/lib/prisma';
import { movieSchema, seriesSchema, seasonSchema, episodeSchema, mediaBaseSchema } from '@/lib/validators/media';
import { requireAdmin } from '@/lib/auth/rbac';
import { revalidatePath } from 'next/cache';

export async function createMedia(formData: Record<string, unknown>) {
  await requireAdmin();
  const type = formData.type as 'MOVIE' | 'SERIES';

  if (type === 'MOVIE') {
    const data = movieSchema.parse(formData);
    const media = await prisma.media.create({
      data: {
        type: 'MOVIE',
        title: data.title,
        slug: slugify(data.title),
        synopsis: data.synopsis,
        year: data.year,
        posterUrl: data.posterUrl,
        bannerUrl: data.bannerUrl,
        trailerUrl: data.trailerUrl || null,
        cast: data.cast,
        genres: {
          create: data.genres.map((slug) => ({
            genre: {
              connect: { slug }
            }
          }))
        },
        movie: {
          create: {
            durationMinutes: data.durationMinutes,
            asset: data.assetId ? { connect: { id: data.assetId } } : undefined
          }
        }
      }
    });
    revalidatePath(`/movie/${media.slug}`);
    return media;
  }

  const seriesData = seriesSchema.parse(formData);
  const media = await prisma.media.create({
    data: {
      type: 'SERIES',
      title: seriesData.title,
      slug: slugify(seriesData.title),
      synopsis: seriesData.synopsis,
      year: seriesData.year,
      posterUrl: seriesData.posterUrl,
      bannerUrl: seriesData.bannerUrl,
      trailerUrl: seriesData.trailerUrl || null,
      cast: seriesData.cast,
      genres: {
        create: seriesData.genres.map((slug) => ({
          genre: {
            connect: { slug }
          }
        }))
      },
      series: {
        create: {}
      }
    }
  });
  revalidatePath(`/series/${media.slug}`);
  return media;
}

export async function createSeasonAction(input: Record<string, unknown>) {
  await requireAdmin();
  const data = seasonSchema.parse(input);
  const season = await prisma.season.create({
    data: {
      seriesId: data.seriesId,
      number: data.number,
      title: data.title,
      synopsis: data.synopsis,
      posterUrl: data.posterUrl || null
    }
  });
  revalidatePath(`/admin/series/${data.seriesId}/seasons`);
  return season;
}

export async function createEpisodeAction(input: Record<string, unknown>) {
  await requireAdmin();
  const data = episodeSchema.parse(input);
  const episode = await prisma.episode.create({
    data: {
      seasonId: data.seasonId,
      number: data.number,
      title: data.title,
      synopsis: data.synopsis,
      durationMinutes: data.durationMinutes,
      airDate: data.airDate,
      thumbnailUrl: data.thumbnailUrl || null,
      asset: data.assetId ? { connect: { id: data.assetId } } : undefined
    }
  });
  revalidatePath(`/admin/seasons/${data.seasonId}/episodes`);
  return episode;
}

export async function updateMediaAction(id: string, formData: Record<string, unknown>) {
  await requireAdmin();
  const type = formData.type as 'MOVIE' | 'SERIES';
  const base = mediaBaseSchema.parse({ ...formData, type });

  const media = await prisma.media.update({
    where: { id },
    data: {
      title: base.title,
      synopsis: base.synopsis,
      year: base.year,
      posterUrl: base.posterUrl,
      bannerUrl: base.bannerUrl,
      trailerUrl: base.trailerUrl || null,
      cast: base.cast,
      genres: {
        deleteMany: {},
        create: base.genres.map((slug) => ({
          genre: {
            connect: { slug }
          }
        }))
      }
    }
  });

  revalidatePath(`/admin/media/${id}/edit`);
  revalidatePath(`/${type === 'MOVIE' ? 'movie' : 'series'}/${media.slug}`);
  return media;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}
