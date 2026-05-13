import { PlayCircle, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { trendingMovies } from "@/data/movies";

export function HeroSection() {
  const navigate = useNavigate();
  const featuredMovie = trendingMovies[0];

  return (
    <section className="relative isolate overflow-hidden border-b border-white/8">
      <div className="absolute inset-0 bg-hero-grid opacity-80" aria-hidden="true" />
      <ShaderAnimation />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/25 to-background" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end gap-10 px-4 pb-14 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <div className="max-w-3xl rounded-2xl border border-white/10 bg-black/25 p-6 shadow-glow backdrop-blur-md sm:p-8">
          <div className="mb-5 flex items-center gap-3 text-sm font-medium text-accent">
            <Sparkles className="h-4 w-4" />
            Premium picks, fresh tonight
          </div>
          <p className="text-center text-sm uppercase tracking-[0.45em] text-white/60 sm:text-left">moviz</p>
          <h1 className="mt-4 text-center text-5xl font-black tracking-[-0.08em] text-white sm:text-left sm:text-7xl">
            Your cinema,
            <br />
            your picks.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg leading-8 text-white/75">
            Discover bold new favourites, hover through rich shelves, and dive straight into trailers built for a cinematic night in.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(`/movie/${featuredMovie.id}`)}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-6 py-3 text-base font-bold text-slate-950 shadow-accent transition hover:scale-[1.02]"
              aria-label={`Open details for featured movie ${featuredMovie.title}`}
            >
              <PlayCircle className="h-5 w-5" />
              Explore Feature
            </button>
            <button
              type="button"
              onClick={() => navigate("/favourites")}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
              aria-label="Go to favourites page"
            >
              View Favourites
            </button>
          </div>
        </div>

        <div className="grid max-w-4xl gap-4 rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-md sm:grid-cols-[1.2fr_0.8fr]">
          <img
            src={featuredMovie.backdropUrl}
            alt={`${featuredMovie.title} backdrop`}
            className="h-52 w-full rounded-xl object-cover sm:h-full"
          />
          <div className="flex flex-col justify-between gap-4 rounded-xl bg-white/5 p-5">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-accent">Spotlight</p>
              <h2 className="mt-3 text-3xl font-bold text-white">{featuredMovie.title}</h2>
              <p className="mt-2 text-white/70">{featuredMovie.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredMovie.genres.map((genre) => (
                <span key={genre} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
