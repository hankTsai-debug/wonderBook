# 好奇百科 Wonder Book

An animated encyclopedia for children aged 4–12, in Chinese and English. Part of Kids Playground
(`../portal`). Each topic has an animated scene, a few facts with a source each, and a two-choice quiz.

Prototype stage: two topics, Space (the Sun and planets) and Ocean (the blue whale). The Space topic has
both a flat scene and a 3D scene, to compare the two kinds of animation.

## How it is built

- React + Vite + TypeScript.
- Flat scenes: SVG animated with [Motion](https://motion.dev) (`src/scenes/*Svg.tsx`).
- 3D scenes: three.js through `@react-three/fiber` (`src/scenes/*3D.tsx`). They load only when a child
  picks 3D, so flat pages stay small.
- Content: `src/content.ts`. Each fact names the scene part it is about (`focus`), and the scene highlights
  that part while the fact is shown. Each fact also has a `source` link.
- Reading levels: every fact is written three times, 小小 (4–6), 中 (7–9) and 大 (10–12), in Chinese and
  English. The child picks a level once; the browser remembers it (`src/level.ts`). Text is written by us
  from primary sources such as NASA and NOAA, never copied from other encyclopedias.
- `src/readability.test.ts` checks sentence count and length per level. It cannot judge hard words, so a
  person still reads every level.
- Reduced motion: when the device asks for it, orbits and loops stop.

## Commands

- `npm run dev`: run locally
- `npm test`: content and reading-level checks (Vitest)
- `npm run lint`: oxlint
- `npm run build`: type check and build to `dist/`
- `npm run e2e`: browser test in the local Chrome (Playwright)

## Not done yet

- Voices: AI voice files made once, like `../mathStudy/scripts/gen-voice.mjs`.
- Hosting: a Cloudflare Pages project, made in the Cloudflare dashboard.
