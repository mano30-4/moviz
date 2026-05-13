import { Navigate, useLocation } from "react-router-dom";
import { FavouritesGrid } from "@/components/sections/FavouritesGrid";
import { useAuthStore } from "@/store/useAuthStore";
import { useFavouritesStore } from "@/store/useFavouritesStore";

export function FavouritesPage() {
  const location = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const favourites = useFavouritesStore((state) => state.favourites);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow">
        <p className="text-sm uppercase tracking-[0.35em] text-accent">Saved collection</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-white">Your favourites</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Keep a personal shelf of films worth revisiting. Everything you heart on moviz lands here instantly.
        </p>
      </div>
      <FavouritesGrid favourites={favourites} />
    </div>
  );
}
