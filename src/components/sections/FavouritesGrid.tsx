import { Film, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MovieCard } from "@/components/ui/movie-card";
import { Movie } from "@/types/movie";

interface FavouritesGridProps {
  favourites: Movie[];
}

export function FavouritesGrid({ favourites }: FavouritesGridProps) {
  const navigate = useNavigate();

  if (favourites.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-10 text-center shadow-glow">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Heart className="h-10 w-10" />
        </div>
        <h2 className="mt-6 text-3xl font-bold text-white">No favourites yet</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
          Start collecting films that fit tonight's mood. Your picks will live here for quick access later.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-6 inline-flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]"
          aria-label="Browse movies on the home page"
        >
          <Film className="h-5 w-5" />
          Browse Movies
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {favourites.map((movie) => (
        <div key={movie.id} className="mx-auto">
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  );
}
