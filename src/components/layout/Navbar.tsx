import { Clapperboard, Heart, LogIn, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Favourites", to: "/favourites" },
];

export function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-3 rounded-lg px-2 py-1 text-left transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Go to moviz home page"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
            <Clapperboard className="h-5 w-5" />
          </span>
          <div>
            <p className="text-2xl font-black tracking-[-0.08em]">moviz</p>
            <p className="text-sm text-muted">Your cinema, your picks.</p>
          </div>
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition",
                  isActive ? "bg-white/10 text-white" : "text-muted hover:bg-white/5 hover:text-white",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <AnimatedThemeToggler />
          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={`${user.name} avatar`}
                className="h-10 w-10 rounded-full border border-white/10 bg-surface object-cover"
              />
              <button
                type="button"
                onClick={logout}
                className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent/40 hover:bg-white/10 sm:flex"
                aria-label="Log out"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-slate-950 shadow-accent transition hover:scale-[1.02]"
              aria-label="Go to login page"
            >
              <LogIn className="h-4 w-4" />
              Login
            </button>
          )}
        </div>
      </div>

      <nav className="border-t border-white/8 md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-around px-4 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex min-w-28 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition",
                  isActive ? "bg-white/10 text-white" : "text-muted",
                )
              }
            >
              {item.label === "Favourites" ? <Heart className="h-4 w-4" /> : <Clapperboard className="h-4 w-4" />}
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
