# moviz

![moviz cover](./public/cover.svg)

`moviz` is a cinematic movie-browsing frontend built as a polished UI exercise from a small design brief. It leans into dark, premium presentation, rich motion, and a browse-first layout instead of API plumbing or backend complexity.

Live demo: [movie2-flame.vercel.app](https://movie2-flame.vercel.app)

## What it includes

- Cinematic hero section with a custom Three.js shader background
- Browse-first homepage with horizontal movie shelves
- Dummy auth flow backed by Zustand
- Persistent favourites with local storage
- Trailer modal, shared transitions, and dark/light theme toggle
- Static movie catalog so the project runs without external APIs

## Stack

- React 18
- Vite
- TypeScript
- Tailwind CSS v3
- Framer Motion
- Zustand
- Three.js
- React Router

## Getting started

```bash
npm install
npm run dev
```

Then open the local Vite URL printed in the terminal.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run type-check
npm run check
```

## Project structure

```text
.
├── public/                 # lightweight brand assets for the app + README
├── resources/              # original design brief and reference notes
├── src/
│   ├── components/
│   │   ├── layout/         # app shell, navbar, footer
│   │   ├── sections/       # page-level sections such as hero and shelves
│   │   └── ui/             # reusable UI components
│   ├── data/               # static movie dataset
│   ├── hooks/              # small shared hooks
│   ├── pages/              # routed screens
│   ├── store/              # Zustand stores
│   ├── styles/             # global styles and tokens
│   └── types/              # shared TypeScript types
├── .github/workflows/ci.yml
└── README.md
```

## Design notes

This repo intentionally keeps the original prompt pack in [`resources/`](./resources) so it is easy to trace how the finished interface maps back to the brief. The app itself lives in `src/` and stays independent from those notes.

## Quality bar

- TypeScript only
- Static data only, no external movie API
- Tailwind utilities and shared tokens over ad hoc styling
- Accessibility basics covered for buttons, images, modal behavior, and keyboard paths

## Deployment

The app is deployed on Vercel. For a new preview deployment:

```bash
npx vercel
```

## Contributing

Small cleanups and UI refinements are welcome. Start with [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
