// Pure betting rules, shared by the store and the unit tests.

export interface Poney {
  id: number
  name: string
  color: string
  odds: number
  wins: number
}

export type BetStatus = 'pending' | 'won' | 'lost'

export interface Bet {
  id: number
  poneyId: number
  poneyName: string
  amount: number
  odds: number
  status: BetStatus
  raceId: number | null
  createdAt: string
}

export interface Race {
  id: number
  winnerId: number
  winnerName: string
  ranking: number[]
  settledBets: number
  payout: number
  date: string
}

export const STARTING_BALANCE = 100
export const MIN_ODDS = 1.1
export const MAX_ODDS = 50

/** Coat colours offered in the form (French labels, as shown in the UI). */
export const COLORS: Record<string, string> = {
  Alezan: '#b5622d',
  Bai: '#7a4a2a',
  Noir: '#2b2b2b',
  Gris: '#9a9ea3',
  Blanc: '#ece8df',
  Palomino: '#d9b35b',
  Pie: '#c9b9a6',
  Isabelle: '#cfae7a',
}

/** Total paid back for a winning bet (stake included), rounded to the cent. */
export function potentialGain(amount: number, odds: number): number {
  return Math.round(amount * odds * 100) / 100
}

/** Returns an error message (in French, as shown in the UI) or null if the stake is valid. */
export function validateStake(amount: number, balance: number): string | null {
  if (!Number.isFinite(amount) || amount <= 0)
    return 'La mise doit être supérieure à 0 €.'
  if (Math.round(amount * 100) !== amount * 100)
    return 'La mise ne peut pas avoir plus de 2 décimales.'
  if (amount > balance) return 'Solde insuffisant pour cette mise.'
  return null
}

export function validatePoney(
  input: { name: string; odds: number },
  existing: Poney[],
): string | null {
  const name = input.name.trim()
  if (name.length < 2) return 'Le nom doit contenir au moins 2 caractères.'
  if (existing.some((p) => p.name.toLowerCase() === name.toLowerCase()))
    return 'Un poney porte déjà ce nom.'
  if (
    !Number.isFinite(input.odds) ||
    input.odds < MIN_ODDS ||
    input.odds > MAX_ODDS
  ) {
    return `La cote doit être comprise entre ${MIN_ODDS} et ${MAX_ODDS}.`
  }
  return null
}

/**
 * Orders the runners for a race. Each pony's chance of winning is proportional
 * to 1 / odds, so favourites (low odds) win more often, as with real odds.
 * Returns pony ids from first to last.
 */
export function runRace(
  poneys: Pick<Poney, 'id' | 'odds'>[],
  random: () => number = Math.random,
): number[] {
  const remaining = [...poneys]
  const ranking: number[] = []
  while (remaining.length) {
    const weights = remaining.map((p) => 1 / p.odds)
    const total = weights.reduce((a, b) => a + b, 0)
    let draw = random() * total
    let index = weights.findIndex((w) => (draw -= w) < 0)
    if (index === -1) index = remaining.length - 1
    ranking.push(remaining[index]!.id)
    remaining.splice(index, 1)
  }
  return ranking
}

/** Settles every pending bet against the winner; returns the updated bets and the total paid out. */
export function settleBets(
  bets: Bet[],
  winnerId: number,
  raceId: number,
): { bets: Bet[]; payout: number; settled: number } {
  let payout = 0
  let settled = 0
  const updated = bets.map((bet) => {
    if (bet.status !== 'pending') return bet
    settled++
    const won = bet.poneyId === winnerId
    if (won) payout += potentialGain(bet.amount, bet.odds)
    return { ...bet, status: won ? 'won' : 'lost', raceId } as Bet
  })
  return { bets: updated, payout: Math.round(payout * 100) / 100, settled }
}

export function formatEuro(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(value)
}
