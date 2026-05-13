import { CarouselRow } from "@/components/sections/CarouselRow";
import { HeroSection } from "@/components/sections/HeroSection";
import { actionMovies, dramaMovies, topRatedMovies, trendingMovies } from "@/data/movies";

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
        <CarouselRow title="Trending Now" movies={trendingMovies} />
        <CarouselRow title="Top Rated" movies={topRatedMovies} />
        <CarouselRow title="Action" movies={actionMovies} />
        <CarouselRow title="Drama" movies={dramaMovies} />
      </div>
    </div>
  );
}
