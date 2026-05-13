import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Movie } from "@/types/movie";

interface FavouritesStore {
  favourites: Movie[];
  addFavourite: (movie: Movie) => void;
  removeFavourite: (movieId: string) => void;
  isFavourite: (movieId: string) => boolean;
}

export const useFavouritesStore = create<FavouritesStore>()(
  persist(
    (set, get) => ({
      favourites: [],
      addFavourite: (movie) => {
        if (get().isFavourite(movie.id)) {
          return;
        }
        set((state) => ({ favourites: [...state.favourites, movie] }));
      },
      removeFavourite: (movieId) =>
        set((state) => ({
          favourites: state.favourites.filter((movie) => movie.id !== movieId),
        })),
      isFavourite: (movieId) =>
        get().favourites.some((movie) => movie.id === movieId),
    }),
    { name: "moviz-favourites" },
  ),
);
