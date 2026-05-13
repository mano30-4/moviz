import { AnimatePresence, motion } from "framer-motion";
import { Clock3, PlayCircle, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { HeartFavorite } from "@/components/ui/heart-favorite";
import { TrailerModal } from "@/components/ui/trailer-modal";
import { movies } from "@/data/movies";

export function MovieDetailPage() {
  const { id } = useParams();
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const movie = useMemo(() => movies.find((item) => item.id === id), [id]);

  if (!movie) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10">
        <img src={movie.backdropUrl} alt={`${movie.title} backdrop`} className="h-[90vh] w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,15,23,0.2),rgba(13,15,23,0.88)_55%,rgba(13,15,23,1)_100%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div layoutId={`movie-card-${movie.id}`} className="grid gap-8 pt-20 lg:grid-cols-[320px_1fr]">
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            className="aspect-[2/3] w-full max-w-[320px] rounded-2xl border border-white/10 object-cover shadow-glow"
          />
          <div className="flex flex-col justify-end gap-6 rounded-2xl border border-white/10 bg-black/25 p-6 backdrop-blur-md sm:p-8">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-accent">{movie.tagline}</p>
              <h1 className="mt-4 text-5xl font-black tracking-tight text-white sm:text-6xl">{movie.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/75">
                <span>{movie.year}</span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  {movie.runtime}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  {movie.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span key={genre} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
                  {genre}
                </span>
              ))}
            </div>

            <p className="max-w-3xl text-lg leading-8 text-white/78">{movie.description}</p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsTrailerOpen(true)}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-accent px-6 py-3 font-bold text-slate-950 transition hover:scale-[1.02]"
                aria-label={`Watch trailer for ${movie.title}`}
              >
                <PlayCircle className="h-5 w-5" />
                Watch Trailer
              </button>
              <HeartFavorite movieId={movie.id} size="lg" />
            </div>
          </div>
        </motion.div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-surface/70 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Cast</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {movie.cast.map((member) => (
              <div key={member.name} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <img src={member.avatarUrl} alt={`${member.name} avatar`} className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <p className="text-lg font-semibold text-white">{member.name}</p>
                  <p className="text-sm text-muted">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <AnimatePresence>
        {isTrailerOpen ? (
          <TrailerModal
            isOpen={isTrailerOpen}
            title={movie.title}
            trailerUrl={movie.trailerUrl}
            onClose={() => setIsTrailerOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
