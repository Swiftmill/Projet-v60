import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth/rbac';
import { episodeSchema } from '@/lib/validators/media';

interface Params {
  params: { slug: string; seasonId: string };
}

export async function GET(_request: Request, { params }: Params) {
  const season = await prisma.season.findUnique({
    where: { id: params.seasonId },
    include: { episodes: true }
  });
  if (!season) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ episodes: season.episodes });
}

export async function POST(request: Request, { params }: Params) {
  await requireAdmin();
  const season = await prisma.season.findUnique({ where: { id: params.seasonId } });
  if (!season) return NextResponse.json({ error: 'Season not found' }, { status: 404 });
  const payload = episodeSchema.omit({ seasonId: true }).parse(await request.json());
  const episode = await prisma.episode.create({
    data: {
      seasonId: season.id,
      number: payload.number,
      title: payload.title,
      synopsis: payload.synopsis,
      durationMinutes: payload.durationMinutes,
      airDate: payload.airDate,
      thumbnailUrl: payload.thumbnailUrl || null
    }
  });
  revalidatePath(`/series/${params.slug}`);
  return NextResponse.json({ episode }, { status: 201 });
}
