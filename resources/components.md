# 🧩 Reusable Components — Moviz

> Distilled from: `structure.txt`, `toggle.txt`, `opener.txt`, `favourite.txt`

All components live in `src/components/ui/`. They are shadcn-compatible, TypeScript-first, Tailwind-styled.

---

## 1. ShaderAnimation (Hero Background)

**File:** `src/components/ui/shader-animation.tsx`  
**Source:** `opener.txt`  
**Dependency:** `three` (`npm install three`)

### Purpose
Full-screen Three.js GLSL shader animation. Used as the cinematic, looping background on the **homepage hero section**. Creates organic, colorful wave patterns that feel alive and cinematic.

### Usage
```tsx
import { ShaderAnimation } from "@/components/ui/shader-animation";

// In the hero section — sits behind the title overlay
<div className="relative w-full h-screen">
  <ShaderAnimation />
  <div className="absolute inset-0 flex items-center justify-center">
    <h1 className="text-white text-8xl font-black tracking-tighter">moviz</h1>
  </div>
</div>
```

### Integration Notes
- Renders full `w-full h-screen`, background `#000`
- Handles resize via `ResizeObserver` on `container`
- Cleans up WebGL context on unmount (no memory leaks)
- Works best with an overlay gradient for text legibility

---

## 2. AnimatedThemeToggler (Dark/Light Toggle)

**File:** `src/components/ui/animated-theme-toggler.tsx`  
**Source:** `structure.txt` / `toggle.txt` (identical)  
**Dependency:** `motion` (`npm install motion`)

### Purpose
Sun↔Moon morphing toggle button with spring physics. Toggles `dark` class on `document.documentElement`. Plays a soft click sound on toggle.

### Usage
```tsx
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

// In the navbar
<nav>
  <AnimatedThemeToggler sound={true} />
</nav>
```

### Props
| Prop | Type | Default | Description |
|---|---|---|---|
| `sound` | `boolean` | `true` | Play click sound on toggle |

### Integration Notes
- No shadcn dependency — uses only `motion/react`
- Reads initial state from `document.documentElement.classList.contains("dark")`
- Place in the top-right of the navbar
- Pair with Tailwind's `dark:` variant classes site-wide

---

## 3. HeartFavorite (Favourite Button)

**File:** `src/components/ui/heart-favorite.tsx`  
**Source:** `favourite.txt`  
**Dependencies:** `framer-motion`, `lucide-react`

### Purpose
Animated heart button with scale-pulse animation. Used on every movie card and the movie detail page. Toggles local `isLiked` state and connects to global favourites store.

### Usage
```tsx
import { HeartFavorite } from "@/components/ui/heart-favorite";

// On movie card
<HeartFavorite movieId={movie.id} />

// On detail page — larger variant
<HeartFavorite movieId={movie.id} size="lg" />
```

### Extended Props (add to base component)
| Prop | Type | Default | Description |
|---|---|---|---|
| `movieId` | `string` | required | Movie identifier for store sync |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Icon size variant |
| `onToggle` | `(liked: boolean) => void` | undefined | Callback on state change |

### Integration Notes
- Base animation: scale `[1, 1.3, 1]` on like, 0.3s ease-in-out
- Colours: liked = `fill-red-500 text-red-500`, unliked = `text-gray-400`
- Sync `isLiked` state with Zustand `useFavouritesStore`
- On like: add to store; on unlike: remove from store

---

## Component Dependency Matrix

| Component | npm Packages | shadcn needed? |
|---|---|---|
| ShaderAnimation | `three` | No |
| AnimatedThemeToggler | `motion` | No |
| HeartFavorite | `framer-motion`, `lucide-react` | No (uses lucide) |

## Install All Dependencies
```bash
npm install three motion framer-motion lucide-react
```
