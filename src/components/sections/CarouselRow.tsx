import { ChevronRight } from "lucide-react";
import { MovieCard } from "@/components/ui/movie-card";
import { Movie } from "@/types/movie";

interface CarouselRowProps {
  title: string;
  movies: Movie[];
}

export function CarouselRow({ title, movies }: CarouselRowProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-tight text-white">{title}</h2>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-muted">
          Swipe the shelf
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
      <div className="overflow-x-auto pb-2 [scrollbar-width:none]">
        <div className="flex gap-4 pr-14">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}
