# nuxt2-horse-betting-app

A small pony-betting app built with Nuxt 2 and TypeScript: browse ponies, add new ones, and place bets that show the potential gain (stake × odds).

> School project (March 2023), written as a class exercise to practise Nuxt 2 pages, routing and forms. It is a learning project, not production code.

## Features

- **Pony list** (`/poney`) and **pony detail** (`/poney/:id`): name, color, odds and number of bets; unknown ids show a 404 page
- **Add a pony** (`/poney/add`): name, color and odds
- **Place a bet** (`/pari/add`): pick a pony and a stake; the potential gain is computed live
- **Bet list** (`/pari/list`): every bet placed in the current session, with stake, odds and potential gain
- Placing a bet increments the pony's bet count

All data lives in memory in `plugins/services/PoneyService.ts` (five sample ponies). There is no back end and no persistence.

## Tech stack

- [Nuxt 2](https://v2.nuxt.com/) (Vue 2.7) with `@nuxt/typescript-build`
- ESLint + Prettier
- `@nuxtjs/axios` is installed by the starter template but not used

## Project structure

```
pages/
  index.vue                 Home page with links to every section
  poney/index.vue           Pony list
  poney/_id.vue             Pony detail
  poney/add.vue             Add-pony form
  pari/add.vue              Bet form with live gain
  pari/list.vue             Bet list
plugins/services/
  PoneyService.ts           In-memory store for ponies and bets
```

## Getting started

```bash
yarn install    # on Node 20+, use: yarn install --ignore-engines
yarn dev        # http://localhost:3000

# production build
yarn build
yarn start
```

Nuxt 2.16's Babel preset declares Node 14-19 in its `engines` field, so Yarn refuses to install on newer Node versions without `--ignore-engines`. The build itself works on recent Node versions (tested on Node 24).

## Limitations

- Data is not persisted: a page reload resets ponies and bets to the defaults.
- Bets are never settled: there is no race, no result and no balance.
- The bet count starts at a fixed value (3) for every pony.
- Minimal markup, no styling, no tests.
- The UI is in French (`poney` = pony, `pari` = bet, `cote` = odds, `mise` = stake).
