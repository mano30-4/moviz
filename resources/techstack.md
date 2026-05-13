# ⚙️ Tech Stack — Moviz

> Distilled from: `techstack.txt` + `uiaritecture.txt` (Section 14)

---

## Core Stack

| Layer | Technology | Reason |
|---|---|---|
| **Framework** | React 18 + Vite | Fast HMR, modern React features, lightweight bundle |
| **Language** | TypeScript | Type safety, better DX, component prop contracts |
| **Styling** | Tailwind CSS v3 | Design tokens, responsive utilities, `dark:` variants |
| **Components** | shadcn/ui structure | `/components/ui/` pattern, copy-paste components |
| **Animation** | Framer Motion + `motion` | Declarative layout animations, shared element transitions |
| **3D/Shader** | Three.js | WebGL shader hero backgrounds |
| **Icons** | Lucide React | Consistent icon set used everywhere |
| **State** | Zustand | Lightweight, no boilerplate; for auth + favourites |
| **Routing** | React Router v6 | Client-side routing (Home, Login, Detail, Favourites) |

---

## Project Structure

```
src/
├── components/
│   ├── ui/                    # Reusable atomic components
│   │   ├── shader-animation.tsx
│   │   ├── animated-theme-toggler.tsx
│   │   ├── heart-favorite.tsx
│   │   ├── movie-card.tsx
│   │   ├── trailer-modal.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── CarouselRow.tsx
│       └── FavouritesGrid.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── MovieDetailPage.tsx
│   └── FavouritesPage.tsx
├── store/
│   ├── useAuthStore.ts        # Zustand auth state
│   └── useFavouritesStore.ts  # Zustand favourites
├── data/
│   └── movies.ts              # Static movie data with TMDB-style shape
├── styles/
│   └── index.css              # Global CSS, design tokens, Tailwind config
└── App.tsx
```

---

## Design Token Conventions

All tokens defined in `tailwind.config.ts` and `index.css`:

```css
:root {
  --color-primary: 262 80% 65%;      /* Electric violet */
  --color-accent: 38 100% 60%;       /* Cinema gold */
  --color-bg: 224 20% 6%;            /* Near-black */
  --color-surface: 224 15% 11%;      /* Card surface */
  --color-text: 210 20% 90%;         /* Soft white */
  --color-text-muted: 210 15% 55%;   /* Muted meta */
  --radius-card: 12px;
  --radius-hero: 20px;
}
```

---

## State Management

### `useAuthStore` (Zustand)
```ts
interface AuthStore {
  user: { name: string; email: string; avatar: string } | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}
```

### `useFavouritesStore` (Zustand)
```ts
interface FavouritesStore {
  favourites: Movie[];
  addFavourite: (movie: Movie) => void;
  removeFavourite: (movieId: string) => void;
  isFavourite: (movieId: string) => boolean;
}
```

---

## Performance Rules

- All images: WebP format, `loading="lazy"`, explicit `width`/`height`
- Carousels: list virtualization for large datasets
- Three.js: dispose geometry/material/renderer on unmount
- Framer Motion: use `layoutId` for shared-element card → detail transitions
- `prefers-reduced-motion`: disable all animations, use instant cuts

---

## NPM Scripts

```bash
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run lint      # ESLint check
npm run type-check # tsc --noEmit
```
