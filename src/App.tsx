import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { FavouritesPage } from "@/pages/FavouritesPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { MovieDetailPage } from "@/pages/MovieDetailPage";

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3, ease: "easeOut" as const },
};

export default function App() {
  const location = useLocation();

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <motion.div {...pageTransition}>
                <HomePage />
              </motion.div>
            }
          />
          <Route
            path="/login"
            element={
              <motion.div {...pageTransition}>
                <LoginPage />
              </motion.div>
            }
          />
          <Route
            path="/movie/:id"
            element={
              <motion.div {...pageTransition}>
                <MovieDetailPage />
              </motion.div>
            }
          />
          <Route
            path="/favourites"
            element={
              <motion.div {...pageTransition}>
                <FavouritesPage />
              </motion.div>
            }
          />
        </Routes>
      </AnimatePresence>
    </AppShell>
  );
}
