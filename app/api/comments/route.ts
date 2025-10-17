import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

const createSchema = z.object({
  mediaId: z.string().optional(),
  episodeId: z.string().optional(),
  body: z.string().min(3),
  rating: z.coerce.number().min(1).max(5).optional()
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mediaId = searchParams.get('mediaId') ?? undefined;
  const episodeId = searchParams.get('episodeId') ?? undefined;
  const comments = await prisma.comment.findMany({
    where: {
      mediaId,
      episodeId
    },
    include: { user: true },
    orderBy: { createdAt: 'desc' },
    take: 50
  });
  return NextResponse.json({ comments });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const data = createSchema.parse(await request.json());
  const comment = await prisma.comment.create({
    data: {
      userId: user.id,
      mediaId: data.mediaId,
      episodeId: data.episodeId,
      body: data.body,
      rating: data.rating
    }
  });
  if (data.mediaId) {
    const media = await prisma.media.findUnique({ where: { id: data.mediaId }, select: { slug: true, type: true } });
    if (media) {
      revalidatePath(`/${media.type === 'MOVIE' ? 'movie' : 'series'}/${media.slug}`);
    }
  }
  if (data.episodeId) {
    const episode = await prisma.episode.findUnique({
      where: { id: data.episodeId },
      include: { season: { include: { series: { include: { media: true } } } } }
    });
    const media = episode?.season.series.media;
    if (media) {
      revalidatePath(`/series/${media.slug}`);
    }
  }
  return NextResponse.json({ comment }, { status: 201 });
}
