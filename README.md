# nuxt2-horse-betting-app

A small pony-betting app built with Nuxt and TypeScript: browse ponies, add new ones, and place bets that show the potential gain (stake × odds).

> School project (March 2023), written as a class exercise to practise Nuxt pages, routing and forms. It is a learning project, not production code.
>
> It was originally written with Nuxt 2 / Vue 2 (hence the repository name) and has since been migrated to **Nuxt 4 / Vue 3** with Pinia, because Nuxt 2 and Vue 2 reached end of life in 2024.

## Features

- **Pony list** (`/poney`) and **pony detail** (`/poney/:id`): name, color, odds and number of bets; unknown ids show a 404 page
- **Add a pony** (`/poney/add`): name, color and odds
- **Place a bet** (`/pari/add`): pick a pony and a stake; the potential gain is computed live
- **Bet list** (`/pari/list`): every bet placed in the current session, with stake, odds and potential gain
- Placing a bet increments the pony's bet count

All data lives in memory in a Pinia store (`app/stores/poney.ts`, five sample ponies). There is no back end and no persistence.

## Tech stack

- [Nuxt 4](https://nuxt.com/) (Vue 3, Vite, Nitro) with TypeScript (`<script setup>`)
- [Pinia](https://pinia.vuejs.org/) via `@pinia/nuxt` for state
- ESLint 10 (flat config via `@nuxt/eslint`) + Prettier 3
- Type checking with `vue-tsc` (`nuxt typecheck`)

## Requirements

- Node.js `^22.22.3`, `^24.15.0` or `>=26` (the versions supported by Nuxt 4.7)
- npm (a `package-lock.json` is committed)

## Project structure

```
app/
  app.vue                   Root component (<NuxtPage />)
  pages/
    index.vue               Home page with links to every section
    poney/index.vue         Pony list
    poney/[id].vue          Pony detail (validates the id, 404 otherwise)
    poney/add.vue           Add-pony form
    pari/add.vue            Bet form with live gain
    pari/list.vue           Bet list
  stores/
    poney.ts                Pinia store for ponies and bets (in memory)
public/
  favicon.ico
nuxt.config.ts              Nuxt config (page head, modules)
```

## Scripts

```bash
npm install          # also runs `nuxt prepare` (generates .nuxt types)
npm run dev          # dev server on http://localhost:3000 (add `-- --port 3106` to change it)
npm run build        # production build into .output/
npm run preview      # preview the production build locally
npm start            # run the built server: node .output/server/index.mjs
npm run generate     # pre-render a static site
npm run typecheck    # vue-tsc type checking
npm run lint         # ESLint + Prettier check
npm run lintfix      # auto-fix formatting and lint issues
```

## Limitations

- Data is not persisted: a page reload resets ponies and bets to the defaults.
- Bets are never settled: there is no race, no result and no balance.
- The bet count starts at a fixed value (3) for every pony.
- Minimal markup, no styling, no tests.
- The UI is in French (`poney` = pony, `pari` = bet, `cote` = odds, `mise` = stake).
