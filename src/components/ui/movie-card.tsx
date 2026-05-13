import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { HeartFavorite } from "@/components/ui/heart-favorite";
import { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <motion.article
      layoutId={`movie-card-${movie.id}`}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative min-w-[210px] max-w-[210px] overflow-hidden rounded-xl border border-white/10 bg-surface"
    >
      <div className="absolute right-3 top-3 z-10">
        <HeartFavorite movieId={movie.id} size="sm" />
      </div>
      <Link to={`/movie/${movie.id}`} className="block" aria-label={`Open details for ${movie.title}`}>
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                {movie.rating.toFixed(1)}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                {movie.year}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">{movie.title}</h3>
            <div className="mt-3 flex translate-y-4 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {movie.genres.slice(0, 2).map((genre) => (
                <span key={genre} className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-medium text-white/80">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
