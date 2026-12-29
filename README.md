# Wood You Know Engineering

A personal engineering leadership publication by Scott Wood, covering engineering leadership, engineering excellence, reliability, AI, product strategy, and lessons learned.

## Stack

Next.js (App Router), React, TypeScript, and Tailwind CSS v4.

## Getting started

Requires Node.js 24 (see `.nvmrc`).

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit
```

On a fresh clone, run the build before the type-check. The build generates the route types that `tsc` needs.

## Design system

Design tokens and base styles live in `src/app/globals.css`. Fonts are loaded in `src/app/layout.tsx`.

| Color | Hex | Use |
|---|---|---|
| Ivory `ivory` | `#F8F7F3` | Page background |
| Charcoal `charcoal` | `#202722` | Body text |
| Forest `forest` | `#294B3D` | Links, buttons, focus rings, accents |
| Sage `sage` | `#89998A` | Decoration only on ivory |
| Bronze `bronze` | `#B28A58` | Decoration only on ivory |

- **Type:** Playfair Display for headlines (`font-serif`), Inter for everything else (`font-sans`).
- **Sizes:** `text-display`, `text-headline`, `text-title`, `text-lede`, `text-eyebrow`. `h1` to `h3` are styled by default.
- **Layout:** `page-container` for page width and gutters, `py-section` for vertical spacing.
- **Buttons:** use `bg-forest text-ivory`.
- **Theme:** light only.

## Contributing

Project standards and the development workflow are in `CLAUDE.md`.
