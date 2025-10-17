import { requireUser } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';

export default async function WatchlistPage() {
  const user = await requireUser();
  const items = await prisma.watchlist.findMany({
    where: { userId: user.id },
    include: { media: true }
  });

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">Ma liste</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ id, media }) => (
          <Link
            key={id}
            href={media.type === 'MOVIE' ? `/movie/${media.slug}` : `/series/${media.slug}`}
            className="group overflow-hidden rounded-lg border border-white/10"
          >
            <div className="relative aspect-[2/3]">
              <Image src={media.posterUrl} alt={media.title} fill className="object-cover transition group-hover:scale-105" />
            </div>
            <div className="p-4">
              <p className="font-medium group-hover:text-accent">{media.title}</p>
              <p className="text-xs text-foreground/60">{media.year}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
