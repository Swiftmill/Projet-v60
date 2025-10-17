import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth/rbac';
import { seasonSchema } from '@/lib/validators/media';

interface Params {
  params: { slug: string };
}

export async function GET(_request: Request, { params }: Params) {
  const media = await prisma.media.findUnique({
    where: { slug: params.slug },
    include: { seasons: true }
  });
  if (!media) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ seasons: media.seasons });
}

export async function POST(request: Request, { params }: Params) {
  await requireAdmin();
  const data = seasonSchema.omit({ seriesId: true }).parse(await request.json());
  const series = await prisma.media.findUnique({ where: { slug: params.slug }, select: { id: true, series: true } });
  if (!series?.series) return NextResponse.json({ error: 'Série introuvable' }, { status: 404 });
  const season = await prisma.season.create({
    data: {
      seriesId: series.series.mediaId,
      number: data.number,
      title: data.title,
      synopsis: data.synopsis,
      posterUrl: data.posterUrl || null
    }
  });
  revalidatePath(`/series/${params.slug}`);
  return NextResponse.json({ season }, { status: 201 });
}
