import { FormEvent, useState } from "react";
import { LogIn, UserRound } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";

export function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("viewer@moviz.app");
  const [password, setPassword] = useState("password");

  const redirectTo = (location.state as { from?: string } | null)?.from ?? "/favourites";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    login(email, password);
    navigate(redirectTo);
  };

  return (
    <div className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top,rgba(155,93,229,0.28),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,159,28,0.20),transparent_25%)]">
      <div className="mx-auto flex min-h-[calc(100vh-160px)] max-w-7xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="hidden bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center lg:block" />
          <div className="p-8 sm:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-accent">Welcome back</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white">Step into your private screening room.</h1>
            <p className="mt-4 text-lg text-muted">
              Use the dummy sign-in below to unlock favourites and keep tonight's picks close.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/85">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  placeholder="you@example.com"
                  aria-label="Email address"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/85">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  placeholder="Enter any password"
                  aria-label="Password"
                />
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-accent px-5 py-3 font-bold text-slate-950 transition hover:scale-[1.01]"
                aria-label="Login to moviz"
              >
                <LogIn className="h-5 w-5" />
                Login
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                login("guest@moviz.app", "guest");
                navigate("/");
              }}
              className="mt-4 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-5 py-3 font-medium text-white transition hover:bg-white/10"
              aria-label="Continue as guest"
            >
              <UserRound className="h-5 w-5" />
              Continue as guest
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
