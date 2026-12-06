import {
  STORAGE_KEY,
  defaultState,
  usePoneyStore,
  type PoneyState,
} from '~/stores/poney'

/** Restores ponies, bets, races and balance from localStorage and saves every change. */
export default defineNuxtPlugin(() => {
  const store = usePoneyStore()

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Partial<PoneyState>
      const fallback = defaultState()
      store.$patch({
        poneys: Array.isArray(saved.poneys) ? saved.poneys : fallback.poneys,
        bets: Array.isArray(saved.bets) ? saved.bets : fallback.bets,
        races: Array.isArray(saved.races) ? saved.races : fallback.races,
        balance:
          typeof saved.balance === 'number' ? saved.balance : fallback.balance,
      })
    }
  } catch {
    // Corrupted or unavailable storage: keep the default data.
  }

  store.$subscribe(
    (_mutation, state) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      } catch {
        // Storage full or disabled: data stays in memory for this visit.
      }
    },
    { detached: true },
  )
})
