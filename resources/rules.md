# 📋 MOVIZ — Agent Rules & Constraints

> **Every agent working on this project MUST read this file first before touching any code.**
> These rules are derived from the resource docs in `docs/resources/`.

---

## 🆔 Identity

- **App name:** `moviz` (always lowercase in the UI, centered on the open page)
- **Tagline:** *Your cinema, your picks.*
- **Brand feeling:** Premium, cinematic, dark, modern — think Spotify meets Netflix

---

## 🛠️ Tech Stack Rules (NON-NEGOTIABLE)

| Layer | Technology |
|---|---|
| Framework | **React 18 + Vite** |
| Language | **TypeScript** everywhere — no `.jsx`, no untyped `any` |
| Styling | **Tailwind CSS v3** — no inline styles except for dynamic values |
| Components | **shadcn-style** `/components/ui/` directory |
| Animation | **Framer Motion** + **`motion`** library (theme toggler) |
| 3D / Shader | **Three.js** — only `ShaderAnimation` component |
| Icons | **Lucide React** — no other icon library |
| State | **Zustand** — auth + favourites global state |
| Routing | **React Router v6** |
| Data | **Static mock data** in `src/data/movies.ts` — no external API calls |

**Install command:**
```bash
npm install three motion framer-motion lucide-react zustand react-router-dom
npm install -D @types/three
```

---

## 🎨 Design System Rules

### Colors (CSS tokens)
```css
:root {
  --color-bg: #0D0F17;
  --color-surface: #171A25;
  --color-border: #252B3A;
  --color-primary: #9B5DE5;       /* Electric violet */
  --color-accent: #FF9F1C;        /* Cinema gold */
  --color-text: #E0E6F0;          /* Soft white */
  --color-text-muted: #7A8FA6;    /* Muted meta */
}
```

### Typography
- Font: **Inter** (Google Fonts) — imported in `index.html`
- Scale: hero=64px+/900, h1=48px/700, h3=32px/700, body=18px/400, meta=14px/500

### Border Radius (MUST be consistent everywhere)
- Cards: `rounded-xl` (12px)
- Hero panels / modals: `rounded-2xl` (20px)
- Buttons: `rounded-lg` (8px)
- Avatars: `rounded-full`

### Spacing (8px grid)
- `gap-1`=4px, `gap-2`=8px, `gap-4`=16px (card grid), `gap-6`=24px (between carousels), `gap-12`=48px (section separators)

---

## 📁 Pages — What Must Exist

### 1. `/` — Home Page
- Hero section: `moviz` title centered, `ShaderAnimation` behind it
- Horizontal carousels: "Trending Now", "Top Rated", "Action", "Drama"
- Sticky Navbar: logo, nav links, `AnimatedThemeToggler`, Login/Avatar

### 2. `/login` — Auth Page (Dummy)
- Glassmorphism card on dark gradient background
- Fields: Email, Password
- On submit: set Zustand `useAuthStore` with dummy user (no real API)
- "Continue as guest" bypass link

### 3. `/movie/:id` — Movie Detail Page
- Full-bleed backdrop image
- Title, tagline, year, runtime, rating, genre tags
- "Watch Trailer" button → opens `TrailerModal` (YouTube iframe)
- `HeartFavorite` button synced with Zustand

### 4. `/favourites` — Favourites Tab
- Auth-guarded → redirect to `/login` if not authenticated
- Grid of `MovieCard` with heart active
- Empty state: illustration + "Browse Movies" CTA

---

## 🧩 Component Rules

### MovieCard
- Aspect ratio 2:3 (poster), `rounded-xl`
- Contains: poster image, title, year, rating badge, `HeartFavorite` button
- Gradient overlay (bottom black 80% → transparent)
- Hover: `scale(1.05)`, reveal genre tags slide-up
- Click → navigate `/movie/:id` with Framer `layoutId`

### ShaderAnimation (`opener.txt`)
- ONLY on HomePage hero
- `position: absolute, inset: 0`, behind everything
- Overlay gradient on top: `linear-gradient(to bottom, transparent 40%, var(--color-bg) 100%)`
- Dispose WebGL context on unmount

### AnimatedThemeToggler (`structure.txt` / `toggle.txt`)
- ONLY in Navbar (top-right)
- Toggles `dark` class on `<html>`
- Dependency: `motion` package

### HeartFavorite (`favourite.txt`)
- On every MovieCard + MovieDetailPage
- Syncs with `useFavouritesStore`
- Liked = `fill-red-500 text-red-500`, Unliked = `text-gray-400`
- Animation: scale `[1, 1.3, 1]` pulse on like

### TrailerModal
- YouTube `<iframe>` embed, 16:9 ratio
- Backdrop: `backdrop-blur-md bg-black/80`
- Close on: X button, Escape key, backdrop click

---

## 🗄️ State

### `useAuthStore` (Zustand)
```ts
interface AuthStore {
  user: { name: string; email: string; avatar: string } | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}
```

### `useFavouritesStore` (Zustand + localStorage persist)
```ts
interface FavouritesStore {
  favourites: Movie[];
  addFavourite: (movie: Movie) => void;
  removeFavourite: (movieId: string) => void;
  isFavourite: (movieId: string) => boolean;
}
```

---

## 🎬 Movie Data Shape

```ts
interface Movie {
  id: string;
  title: string;
  tagline: string;
  year: number;
  runtime: string;
  rating: number;
  genres: string[];
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;       // YouTube embed URL
  cast: { name: string; role: string; avatarUrl: string }[];
  description: string;
}
```

Minimum 12 movies across genres: Action, Drama, Sci-Fi, Thriller, Comedy, Romance.

---

## 🚦 Motion Rules

- All interactive elements: hover + active states mandatory
- Card hover: `scale(1.05)`, 200ms ease-out
- Page transition: crossfade + 10px Y lift, 300ms
- Modal open: slide-up + fade-in, 250ms | close: fade-out + scale(0.95x), 200ms
- `prefers-reduced-motion`: skip transforms, opacity transitions only

---

## ♿ Accessibility Rules

- All buttons: `aria-label` required
- All images: `alt` required
- Modals: focus trap + restore focus on close
- WCAG AA contrast: 4.5:1 minimum
- Full keyboard navigation

---

## ❌ Anti-Patterns (NEVER DO)

| ❌ Forbidden | ✅ Required |
|---|---|
| `any` TS type | Proper interface |
| Inline static styles | Tailwind classes |
| Generic colors | Design token colors |
| System fonts | Inter via Google Fonts |
| Missing empty states | Empty state with illustration + CTA |
| Unstyled inputs | Glassmorphism inputs with focus ring |
| Validate on first keystroke | Validate on blur / submit |
| Multiple icon libraries | Lucide React only |
| `console.log` in prod | Removed before commit |
| External API calls | Use `src/data/movies.ts` |

---

## 📐 Consistency Checklist (Before Every Commit)

- [ ] All cards use `rounded-xl` (12px)
- [ ] All pages share the same Navbar + Footer
- [ ] Dark mode works on every page
- [ ] `HeartFavorite` synced with Zustand on all surfaces
- [ ] Auth guard on `/favourites` redirects to `/login`
- [ ] `ShaderAnimation` cleans up WebGL on unmount
- [ ] All images have `alt` text
- [ ] All buttons have `aria-label`
- [ ] `prefers-reduced-motion` respected

---

## 📚 Resource References

| Resource | Path |
|---|---|
| UI/UX Architecture | `docs/resources/ui-architecture.md` |
| Design Principles | `docs/resources/design-principles.md` |
| Component Reference | `docs/resources/components.md` |
| Tech Stack Guide | `docs/resources/techstack.md` |

---

*Moviz v1.0 — Last updated: 2026-05-13*
