import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { movies } from "@/data/movies";
import { cn } from "@/lib/utils";
import { useFavouritesStore } from "@/store/useFavouritesStore";

interface HeartFavoriteProps {
  movieId: string;
  size?: "sm" | "md" | "lg";
  onToggle?: (liked: boolean) => void;
}

const sizeClasses = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const iconSizes = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function HeartFavorite({ movieId, size = "md", onToggle }: HeartFavoriteProps) {
  const addFavourite = useFavouritesStore((state) => state.addFavourite);
  const removeFavourite = useFavouritesStore((state) => state.removeFavourite);
  const isFavourite = useFavouritesStore((state) => state.isFavourite(movieId));

  const toggleFavourite = () => {
    if (isFavourite) {
      removeFavourite(movieId);
      onToggle?.(false);
      return;
    }

    const movie = movies.find((item) => item.id === movieId);
    if (movie) {
      addFavourite(movie);
      onToggle?.(true);
    }
  };

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      animate={isFavourite ? { scale: [1, 1.3, 1] } : { scale: 1 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      onClick={toggleFavourite}
      aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
      className={cn(
        "flex items-center justify-center rounded-full border border-white/10 bg-black/45 backdrop-blur-md transition hover:border-white/20",
        sizeClasses[size],
      )}
    >
      <Heart
        className={cn(
          iconSizes[size],
          isFavourite ? "fill-red-500 text-red-500" : "text-gray-400",
        )}
      />
    </motion.button>
  );
}
