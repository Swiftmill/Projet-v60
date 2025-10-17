import { getHomePageData } from '@/lib/api/home';
import { HomeHero } from '@/components/home/home-hero';
import { CarouselSection } from '@/components/home/carousel-section';
import { ContinueWatchingSection } from '@/components/home/continue-watching';
import { Suspense } from 'react';
import { SearchBar } from '@/components/home/search-bar';

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <main className="flex flex-col gap-12 px-6 pb-16 pt-8 lg:px-12">
      <SearchBar />
      <Suspense fallback={<div className="text-muted">Chargement…</div>}>
        <HomeHero featured={data.featured} />
      </Suspense>
      <ContinueWatchingSection items={data.continueWatching} />
      {data.sections.map((section) => (
        <CarouselSection key={section.title} section={section} />
      ))}
    </main>
  );
}
