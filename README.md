# Okala Design System

Exported from [Figma Make](https://www.figma.com/make/ud1EpVaPkNoI3SLw4izxtB/Mohsen-DS-Dont-Touch) and wired up as a runnable project with two outputs:

1. **Documentation site** — a browsable webview of every token and component (colors, typography, spacing, layout, 24 components, version history). Use it for design review and as a living spec for developers.
2. **Component library** (`@make-kits/okala-dessignsystem`) — the same components as an installable npm package for product apps to consume directly.

## Getting started

```bash
npm install
npm run dev          # docs site at http://localhost:5173, hot reload
```

## Documentation site (handover / internal browsing)

```bash
npm run dev            # local dev server
npm run build:site     # static production build -> site-dist/
npm run preview:site   # serve the production build locally to sanity-check it
```

`site-dist/` is a static bundle — deploy it to any static host (internal S3/Nginx, Netlify, Vercel, GitHub Pages, etc.) to hand the design system reference to designers and developers without them needing to run anything locally.

## Component library (developer consumption)

```bash
npm run build   # builds the importable package -> dist/
```

This produces the actual `@make-kits/okala-dessignsystem` package (`dist/index.js`, `dist/style.css`, type declarations) that other apps can install and import components from. This is the build Figma Make itself uses/expects — don't change `vite.config.ts`; site-only build config lives in `vite.site.config.ts`.

## Project structure

- `src/app/` — documentation app: `App.tsx` (tabs: Colors, Typography, Spacing & Radius, Layout, Components, Version History) plus one `*Showcase.tsx` per component.
- `src/imports/` — the actual generated component source (one folder per Figma component), consumed by both the showcases and the library entry point.
- `src/styles/` — `theme.css` (CSS variables / design tokens for light & dark), `tailwind.css`, `fonts.css`, `index.css` (entry).
- `src/imports/tokens.json` — raw W3C/DTCG token export from Figma, source of truth for the token tables in the Colors/Typography/Spacing/Layout tabs.
- `guidelines/` — Figma Make AI guidance files (for generating more screens in Figma Make itself, not end-user docs).

## Known gap: fonts

`src/styles/fonts.css` expects self-hosted `Yekan Bakh FaNum` `.otf` files in `public/fonts/` (8 weights, listed at the top of that file). They weren't included in this export (licensing). Until they're added, Persian text and font-weight previews fall back to the system sans-serif — everything still renders, just not pixel-perfect. Drop the `.otf` files into `public/fonts/` to fix.
