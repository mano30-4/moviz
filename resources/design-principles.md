# 🎯 Design Principles — Moviz

> Distilled from: `storyprinciple.txt` — Design Review with Katie Dill (Head of Design, Stripe)

---

## The Three-Layer Quality Hierarchy

Every feature, component, and interaction must pass through this checklist **in order**:

```
1. FUNCTIONAL   → Does it solve a real problem for the user?
2. USABLE       → Can the user accomplish it without friction?
3. CRAFTED      → Does every detail reflect intentionality and pride?
```

Skipping to craft without nailing function and usability is waste. Shipping functional-but-ugly is acceptable only in a private beta. The goal is always all three.

---

## Core Principles

### 1. Intentionality Over Accident
> *"Design is just intentionality — being thoughtful about how this thing is going to be perceived."*

- Every color, every pixel, every word is a conscious choice.
- If there are infinite options, always pick the one that is most appealing, easiest to use, and sparks a little joy.
- No placeholder text, no default grey, no unstyled elements in production.

### 2. Trust Through Detail
> *"If they haven't gotten that detail right, what other detail aren't they getting right?"*

- Users build trust subconsciously. A single typo, a misaligned button, or a validation error that fires too early destroys confidence.
- High-trust surfaces (auth, payment, personal data) require meticulous polish.
- Moviz Auth pages must feel as secure and refined as the rest of the app.

### 3. The Pre-flight Mindset
> *"Look at the product as if you know something is wrong — you're just trying to find it."*

- Review every component assuming it has a flaw. Find it before shipping.
- Question every word, every pixel, every interaction path.
- Run user journeys end-to-end: How does a user land → discover → watch → favourite?

### 4. Fight the Gravitational Pull to Mediocrity
> *"The gravitational pull is to mediocrity — you have to have the courage to hold, take another spin, and ship it right."*

- Easy is: default styles, minimal spacing, no animations, placeholder images.
- Hard (required): curated palettes, micro-animations, real content, tight spacing, consistent design tokens.
- Default to the harder, more polished choice every time.

### 5. Coherent End-to-End Story
> *"Whether you see us on the billboard or the website, it should feel like one coherent story building on itself."*

- **Moviz** must feel like one product. The login page, the home page, the movie detail page, the favourites tab — all share identical: typography scale, color tokens, spacing system, animation language, component radii.
- No design inconsistencies between pages.

### 6. Bite-Sized Iteration, Not Perfection Theater
> *"Get feedback; if you're sitting there crafting it all day long and never learning, you're not getting better."*

- Ship in phases (auth → browse → detail → favourites → trailer player).
- Validate with real interaction before adding complexity.
- Betas are fine; broken prod is not.

### 7. Users First, Numbers Second
> *"You first and foremost care about who are the users, what do they need, how are they going to do it."*

- Every feature decision starts with: "What does the user need here?"
- Moviz features: trailer watching (want instant gratification), movie info (want clarity), favourites (want recall and personalization), auth (want security + ease).

---

## Anti-Patterns to Avoid

| ❌ Anti-Pattern | ✅ Correct Approach |
|---|---|
| Generic blue/red/green | Curated HSL palette with cinema warmth |
| Browser default fonts | Inter or Outfit from Google Fonts |
| Unstyled form inputs | Glassmorphism inputs with focus glow |
| Static images only | Auto-play trailers on card hover |
| Inconsistent border-radius | Design token `--radius-card: 12px` used everywhere |
| Hamburger menus on mobile | Bottom navigation bar (thumb Green Zone) |
| Error on first keystroke | Delayed validation (fire on blur, not on input) |
