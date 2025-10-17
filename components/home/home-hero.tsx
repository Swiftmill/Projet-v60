import Image from 'next/image';
import Link from 'next/link';
import { MediaSummary } from '@/lib/api/types';
import { Button } from '@/components/ui/button';

interface Props {
  featured: MediaSummary;
}

export function HomeHero({ featured }: Props) {
  return (
    <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="flex flex-col gap-4">
        <span className="text-sm uppercase text-accent">À la une</span>
        <h1 className="text-4xl font-bold lg:text-5xl">{featured.title}</h1>
        <p className="max-w-2xl text-lg text-foreground/80">{featured.synopsis}</p>
        <div className="flex gap-3">
          <Button asChild size="lg">
            <Link href={featured.watchPath}>Regarder</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={featured.trailerUrl ?? '#'}>Bande-annonce</Link>
          </Button>
        </div>
        <div className="flex items-center gap-4 text-sm text-foreground/70">
          <span>{featured.year}</span>
          <span>Genres: {featured.genres.join(', ')}</span>
        </div>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-xl">
        <Image
          src={featured.bannerUrl}
          alt={featured.title}
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}
