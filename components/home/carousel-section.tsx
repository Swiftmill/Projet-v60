import Image from 'next/image';
import Link from 'next/link';
import { MediaCarousel } from '@/lib/api/types';

interface Props {
  section: MediaCarousel;
}

export function CarouselSection({ section }: Props) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{section.title}</h2>
        {section.href ? (
          <Link className="text-sm text-accent" href={section.href}>
            Tout voir
          </Link>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {section.items.map((item) => (
          <Link
            key={item.slug}
            href={item.href}
            className="group relative overflow-hidden rounded-lg border border-muted/30"
          >
            <div className="relative aspect-[2/3]">
              <Image src={item.posterUrl} alt={item.title} fill className="object-cover transition group-hover:scale-105" />
            </div>
            <div className="p-3">
              <p className="font-medium group-hover:text-accent">{item.title}</p>
              <p className="text-xs text-foreground/60">{item.year}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
