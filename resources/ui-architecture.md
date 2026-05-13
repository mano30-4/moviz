# 🎬 Entertainment UI/UX Architecture — Moviz Design Bible

> Distilled from: `uiaritecture.txt` — The Architecture of Engagement: Modern UI/UX Design Principles for Entertainment Platforms

---

## 1. Core Philosophy

Entertainment UI has one north star: **maximize time-on-platform through emotional resonance**, not task completion.

- **Invisible UI during playback** — interface fades away, content takes over
- **Active discovery engine** — while browsing, the UI is the product
- **Dopamine loops** — unpredictable rewards, auto-playing trailers, infinite scroll novelty
- **Calm UI** — dark mode defaults, spatial breathing room to prevent cognitive burnout

> *"The gravitational pull is to mediocrity — every micro-decision either moves the product toward quality or lets it slip back down."* — Katie Dill (Stripe)

**Quality Checklist (ship only when):**
1. ✅ Highly Functional — solves a problem
2. ✅ Usable — frictionless to operate
3. ✅ Crafted & Beautiful — intentional in every detail

---

## 2. Information Architecture

- **Browse-first** IA (not search-first) — users arrive to be entertained, not to hunt
- **Hero Section** — full-bleed, auto-playing, cinematic; sets emotional tone immediately
- **Vertical stack of horizontal carousels (shelves)** — Z-pattern eye scan
- **Peek effect** — cut off the last card to signal "more content awaits"
- **Mobile**: bottom nav bars (thumb Green Zone), vertical snap/reel discovery
- **Anti-fatigue**: full-width "Spotlight" banners every few rows to reset scan rhythm

---

## 3. Button System

| Type | Placement | Shape | Interaction |
|---|---|---|---|
| **Hero CTA** (Play) | Center-left / Green Zone | Pill, solid high-contrast | Scale down on press, glow on hover |
| **Ghost Button** (More Info) | Adjacent to Hero CTA | Transparent, 1px stroke | Semi-opaque fill on hover |
| **Glassmorphism** | Over video/artwork | `backdrop-filter` blur, low opacity | Increase blur on focus |
| **FAB** | Bottom right (mobile) | Perfect circle, drop shadow | Rotate/morph on tap |
| **Media Controls** | Center overlay / sticky bar | Icon-only, 44×44px min | Reactive hover, sound feedback |

**All interaction states:** Default → Hover → Focus → Active → Disabled → Loading

---

## 4. Motion Design Rules

| Transition | Easing | Duration | Why |
|---|---|---|---|
| Enter screen | Ease-Out (decelerate) | 250–400ms | Lands gently, eye can focus |
| Exit screen | Ease-In (accelerate) | 200ms | Gets out of the way fast |
| Persistent shift | Ease-In-Out | 300ms | Smooth spatial relocation |
| Dismiss modal | Ease-In + scale 0.95x | 200ms | Feels purposeful |

- **60fps mandatory** — GPU-accelerated, no layout thrashing
- **Spring physics** — stiffness ~380, damping ~30 for organic feel
- **Shared element transitions** — card poster → detail hero (spatial continuity)
- **`prefers-reduced-motion`** — always respect, revert to crossfades

---

## 5. Color System

- **Dark-first** — OLED optimization, reduces eye strain in low-light environments
- **Never pure white (#fff)** on TV — use `#e0e0e0` or softer greys to prevent halation
- **True black (#000)** for OLED pixel-off savings
- **Accent color** — one high-visibility waypoint color (e.g., cinema gold, electric violet)
- **Glassmorphism** — `backdrop-filter: blur(20px)`, requires WCAG 4.5:1 contrast fallback

---

## 6. Typography Scale

| Token | Size | Weight | Usage |
|---|---|---|---|
| `text-hero` | 64px+ | Heavy/Black | Cinematic title lockups |
| `text-h1` | 48px | Bold | Section titles |
| `text-h3` | 32px | Bold | Carousel headers |
| `text-body` | 18–24px | Regular | Plot summaries, body copy |
| `text-meta` | 14–20px | Medium | Cast, year, runtime, ratings |

- Google Fonts: **Inter** or **Outfit** (geometric sans-serif, clean legibility)
- Tight tracking for display text; relaxed leading for body

---

## 7. Card Design System

| Ratio | Use Case |
|---|---|
| **2:3 Poster** | Feature films |
| **16:9 Landscape** | TV episodes, trailers |
| **1:1 Square** | Music, profiles |

- Cards include: gradient overlay (black 80% bottom → transparent center), metadata (title, year, rating), hover-expand trailer preview
- Lazy load all images; use `IntersectionObserver`
- Corner radius: **12px** (consistent across all cards)

---

## 8. Layout & Spacing (Base 8px Grid)

| Token | Value | Use |
|---|---|---|
| `space-micro` | 4px | Icon-to-text, inner card padding |
| `space-sm` | 8px | Tag spacing |
| `space-md` | 16px | Bento grid gaps |
| `space-lg` | 24px | Between carousels |
| `space-xl` | 48px | Section separators |

- **Bento Grid** — asymmetrical modular cards; hero card large, adjacent smaller
- Corner radii: **12px** standard, **20px** for hero panels
- Consistent 12–24px gutter between all grid items

---

## 9. Scrolling & Performance

- Horizontal carousels inside vertical scroll container
- **List virtualization (windowing)** — render only visible DOM nodes
- **Infinite scroll with anti-fatigue**: inject spotlight banners every 3–4 rows
- Scroll-linked animations via CSS Animation Timeline or GSAP

---

## 10. Accessibility

- WCAG 2.2 AA — 4.5:1 contrast minimum
- Focus rings: scale 1.05x + 12px glow + high-contrast border
- Screen reader support: `aria-label`, semantic HTML
- `prefers-reduced-motion`: disable parallax, shared-element transitions → simple crossfades
- Glassmorphism fallback: solid 20% opacity dark grey when GPU blur unsupported
