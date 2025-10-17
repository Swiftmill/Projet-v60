export interface MediaSummary {
  id: string;
  title: string;
  slug: string;
  synopsis: string;
  year: number;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl?: string | null;
  genres: string[];
  watchPath: string;
}

export interface MediaCarouselItem {
  id: string;
  title: string;
  slug: string;
  posterUrl: string;
  year: number;
  href: string;
}

export interface MediaCarousel {
  title: string;
  href?: string;
  items: MediaCarouselItem[];
}

export interface ContinueWatchingItem {
  id: string;
  title: string;
  href: string;
  context: string;
  progress: number;
}

export interface HomePageData {
  featured: MediaSummary;
  continueWatching: ContinueWatchingItem[];
  sections: MediaCarousel[];
}
