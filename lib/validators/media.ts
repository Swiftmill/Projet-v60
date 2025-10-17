import { z } from 'zod';

export const mediaBaseSchema = z.object({
  type: z.enum(['MOVIE', 'SERIES']),
  title: z.string().min(1),
  synopsis: z.string().min(10),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
  posterUrl: z.string().url(),
  bannerUrl: z.string().url(),
  trailerUrl: z.string().url().optional().or(z.literal('')),
  cast: z.array(z.string()).default([]),
  genres: z.array(z.string()).default([])
});

export const movieSchema = mediaBaseSchema.extend({
  durationMinutes: z.coerce.number().min(1),
  assetId: z.string().optional()
});

export const seriesSchema = mediaBaseSchema.extend({});

export const seasonSchema = z.object({
  seriesId: z.string(),
  number: z.coerce.number().min(1),
  title: z.string().min(1),
  synopsis: z.string().min(1),
  posterUrl: z.string().url().optional().or(z.literal(''))
});

export const episodeSchema = z.object({
  seasonId: z.string(),
  number: z.coerce.number().min(1),
  title: z.string().min(1),
  synopsis: z.string().min(1),
  durationMinutes: z.coerce.number().min(1),
  airDate: z.coerce.date().optional(),
  thumbnailUrl: z.string().url().optional().or(z.literal('')),
  assetId: z.string().optional()
});
