import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth/rbac';
import { mediaBaseSchema } from '@/lib/validators/media';

interface Params {
  params: { slug: string };
}

export async function GET(_request: Request, { params }: Params) {
  const media = await prisma.media.findUnique({
    where: { slug: params.slug },
    include: {
      genres: { include: { genre: true } },
      movie: true,
      series: true
    }
  });
  if (!media) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ media });
}

export async function PATCH(request: Request, { params }: Params) {
  await requireAdmin();
  const body = await request.json();
  const data = mediaBaseSchema.parse(body);
  const media = await prisma.media.update({
    where: { slug: params.slug },
    data: {
      title: data.title,
      synopsis: data.synopsis,
      year: data.year,
      posterUrl: data.posterUrl,
      bannerUrl: data.bannerUrl,
      trailerUrl: data.trailerUrl || null,
      cast: data.cast,
      genres: {
        deleteMany: {},
        create: data.genres.map((slug) => ({
          genre: {
            connect: { slug }
          }
        }))
      }
    }
  });
  revalidatePath(`/${media.type === 'MOVIE' ? 'movie' : 'series'}/${media.slug}`);
  return NextResponse.json({ media });
}

export async function DELETE(_request: Request, { params }: Params) {
  await requireAdmin();
  await prisma.media.delete({ where: { slug: params.slug } });
  return NextResponse.json({ ok: true });
}
