import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { MediaEditor } from '@/components/admin/media-editor';

interface Props {
  params: { id: string };
}

export default async function AdminEditMediaPage({ params }: Props) {
  await requireAdmin();
  const media = await prisma.media.findUnique({
    where: { id: params.id },
    include: { genres: { include: { genre: true } } }
  });

  if (!media) {
    notFound();
  }

  const allGenres = await prisma.genre.findMany({ orderBy: { name: 'asc' } });
  const normalizedMedia = {
    ...media,
    cast: Array.isArray(media.cast) ? (media.cast as string[]) : []
  };

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Éditer {media.title}</h1>
        <p className="text-sm text-foreground/60">Type : {media.type}</p>
      </div>
      <MediaEditor media={normalizedMedia} allGenres={allGenres} />
    </main>
  );
}
