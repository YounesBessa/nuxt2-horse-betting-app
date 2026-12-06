import { defineStore } from 'pinia'
import {
  STARTING_BALANCE,
  potentialGain,
  runRace,
  settleBets,
  validatePoney,
  validateStake,
  type Bet,
  type Poney,
  type Race,
} from '../utils/betting'

export const STORAGE_KEY = 'paris-poneys:v1'

export function defaultPoneys(): Poney[] {
  return [
    { id: 1, name: 'Éclair', color: 'Alezan', odds: 2.5, wins: 0 },
    { id: 2, name: 'Caramel', color: 'Palomino', odds: 3.5, wins: 0 },
    { id: 3, name: 'Noisette', color: 'Bai', odds: 4, wins: 0 },
    { id: 4, name: 'Tornade', color: 'Noir', odds: 6, wins: 0 },
    { id: 5, name: 'Biscotte', color: 'Pie', odds: 8, wins: 0 },
    { id: 6, name: 'Flocon', color: 'Blanc', odds: 12, wins: 0 },
  ]
}

export interface PoneyState {
  poneys: Poney[]
  bets: Bet[]
  races: Race[]
  balance: number
}

export function defaultState(): PoneyState {
  return {
    poneys: defaultPoneys(),
    bets: [],
    races: [],
    balance: STARTING_BALANCE,
  }
}

const nextId = (items: { id: number }[]) =>
  Math.max(0, ...items.map((i) => i.id)) + 1

// State is saved to localStorage by plugins/persist.client.ts.
export const usePoneyStore = defineStore('poney', {
  state: defaultState,

  getters: {
    getPoney: (state) => (id: number) =>
      state.poneys.find((poney) => poney.id === id),
    betCount: (state) => (poneyId: number) =>
      state.bets.filter((bet) => bet.poneyId === poneyId).length,
    pendingBets: (state) =>
      state.bets.filter((bet) => bet.status === 'pending'),
    lastRace: (state): Race | undefined => state.races[0],
  },

  actions: {
    addPoney(input: Pick<Poney, 'name' | 'color' | 'odds'>) {
      const error = validatePoney(input, this.poneys)
      if (error) throw new Error(error)
      const poney: Poney = {
        ...input,
        name: input.name.trim(),
        id: nextId(this.poneys),
        wins: 0,
      }
      this.poneys.push(poney)
      return poney
    },

    addBet(poneyId: number, amount: number) {
      const poney = this.getPoney(poneyId)
      if (!poney) throw new Error('Poney introuvable.')
      const error = validateStake(amount, this.balance)
      if (error) throw new Error(error)
      const bet: Bet = {
        id: nextId(this.bets),
        poneyId: poney.id,
        poneyName: poney.name,
        amount,
        odds: poney.odds,
        status: 'pending',
        raceId: null,
        createdAt: new Date().toISOString(),
      }
      this.bets.unshift(bet)
      this.balance = Math.round((this.balance - amount) * 100) / 100
      return bet
    },

    /** Runs a race with every pony, settles pending bets and credits winnings. */
    startRace(random: () => number = Math.random, ranking?: number[]) {
      if (this.poneys.length < 2)
        throw new Error('Il faut au moins 2 poneys pour lancer une course.')
      ranking ??= runRace(this.poneys, random)
      const winner = this.getPoney(ranking[0]!)!
      const raceId = nextId(this.races)
      const { bets, payout, settled } = settleBets(this.bets, winner.id, raceId)
      this.bets = bets
      this.balance = Math.round((this.balance + payout) * 100) / 100
      winner.wins++
      const race: Race = {
        id: raceId,
        winnerId: winner.id,
        winnerName: winner.name,
        ranking,
        settledBets: settled,
        payout,
        date: new Date().toISOString(),
      }
      this.races.unshift(race)
      return race
    },

    gainFor(bet: Bet) {
      return potentialGain(bet.amount, bet.odds)
    },

    reset() {
      this.$patch((state) => Object.assign(state, defaultState()))
    },
  },
})
