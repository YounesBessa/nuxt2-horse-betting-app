# Paris Poneys (nuxt2-horse-betting-app)

A pretend betting game on pony races: pick a pony, place a bet from a 100 € balance, run the race and collect stake × odds if your pony wins.

**Live demo:** https://horse-betting.demo.younesbessa.com

![Screenshot](docs/screenshots/main.png)

> School project (March 2023), solo class exercise to practise Nuxt pages, routing and forms. Written with Nuxt 2 / Vue 2 (hence the repository name), since migrated to **Nuxt 4 / Vue 3**.

## Features

- Pony list and detail pages with odds, coat colour, number of bets and wins; add your own ponies (validated name and odds).
- Place bets from a balance that starts at 100 €; the potential gain (stake × odds) is shown live and you cannot bet more than you have.
- Run an animated race: favourites (low odds) win more often, pending bets are settled and winnings credited to the balance.
- Bet list with status (pending / won / lost) and a race history.
- Everything is saved in the browser (localStorage); a "Réinitialiser" link starts over with 100 €.
- The interface is in French (see the glossary below); no real money is involved.

| Bets                               | Ponies                                 | Mobile                                 |
| ---------------------------------- | -------------------------------------- | -------------------------------------- |
| ![Bets](docs/screenshots/bets.png) | ![Ponies](docs/screenshots/ponies.png) | ![Mobile](docs/screenshots/mobile.png) |

**French terms used in the UI:** _poney_ = pony, _pari_ = bet, _mise_ = stake, _cote_ = odds, _gain_ = winnings, _solde_ = balance, _course_ = race, _robe_ = coat colour, _en cours / gagné / perdu_ = pending / won / lost, _réinitialiser_ = reset.

## Tech stack

**Nuxt 4 · Vue 3 · TypeScript · Pinia · Vitest** (ESLint + Prettier, `vue-tsc` type checking)

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm test` runs the unit tests, `npm run lint` and `npm run typecheck` check the code. `npm run generate` builds the static site into `.output/public` (Cloudflare Pages: build command `npm run generate`, output folder `.output/public`).

## How it works

- `app/utils/betting.ts` holds the rules as pure functions: stake and pony validation, gain = stake × odds, the race draw (each pony's chance of winning is proportional to 1 / odds) and bet settlement.
- `app/stores/poney.ts` is a Pinia store (ponies, bets, races, balance) that uses those rules; `app/plugins/persist.client.ts` restores it from localStorage and saves every change.
- The race page draws the full ranking first, animates the runners, then settles the bets.
- The app runs fully in the browser (`ssr: false`), so `nuxt generate` produces a static SPA with no server.
- `tests/` covers the betting rules and the store (Vitest, no Nuxt runtime needed).

<details><summary>Project structure</summary>

```
app/
  app.vue, error.vue        root component and 404 / error page
  layouts/default.vue       top bar (navigation + balance), footer with reset
  pages/
    index.vue               dashboard (balance, pending bets, last race)
    poney/index.vue         pony list
    poney/[id].vue          pony detail (404 for unknown ids)
    poney/add.vue           add-pony form
    pari/add.vue            bet form with live gain
    pari/list.vue           bet list with status
    course.vue              animated race + history
  components/PoneyColor.vue coat colour dot
  stores/poney.ts           Pinia store
  utils/betting.ts          pure betting rules
  plugins/persist.client.ts localStorage persistence
  assets/css/main.css       global styles
tests/                      Vitest unit tests
nuxt.config.ts
```

</details>

## Notes

- Data lives in each visitor's browser only (no back end), so there is no shared leaderboard.

## Team & credits

Written by Younès Bessa as a class exercise.
