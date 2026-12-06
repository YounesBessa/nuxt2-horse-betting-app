import { defineStore } from 'pinia'

export interface Poney {
  id: number
  name: string
  color: string
  odds: number
  betCount: number
}

export interface Bet {
  id: number
  poneyId: number
  poneyName: string
  amount: number
  odds: number
  gain: number
}

function defaultPoneys(): Poney[] {
  return [
    { id: 1, name: 'Poney 1', color: 'red', odds: 1, betCount: 3 },
    { id: 2, name: 'Poney 2', color: 'blue', odds: 2, betCount: 3 },
    { id: 3, name: 'Poney 3', color: 'green', odds: 3, betCount: 3 },
    { id: 4, name: 'Poney 4', color: 'yellow', odds: 4, betCount: 3 },
    { id: 5, name: 'Poney 5', color: 'orange', odds: 5, betCount: 3 },
  ]
}

// In-memory data store: nothing is persisted, everything resets on page reload.
export const usePoneyStore = defineStore('poney', {
  state: () => ({
    poneys: defaultPoneys(),
    bets: [] as Bet[],
  }),

  getters: {
    getPoney: (state) => (id: number) =>
      state.poneys.find((poney) => poney.id === id),
  },

  actions: {
    addPoney(poney: Pick<Poney, 'name' | 'color' | 'odds'>) {
      const newPoney: Poney = {
        ...poney,
        id: Math.max(0, ...this.poneys.map((p) => p.id)) + 1,
        betCount: 3,
      }
      this.poneys.push(newPoney)
      return newPoney
    },

    addBet(poneyId: number, amount: number) {
      const poney = this.getPoney(poneyId)
      if (!poney) return undefined
      const bet: Bet = {
        id: this.bets.length + 1,
        poneyId: poney.id,
        poneyName: poney.name,
        amount,
        odds: poney.odds,
        gain: amount * poney.odds,
      }
      this.bets.push(bet)
      poney.betCount++
      return bet
    },
  },
})
