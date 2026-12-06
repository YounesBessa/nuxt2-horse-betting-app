import { describe, expect, it } from 'vitest'
import {
  potentialGain,
  runRace,
  settleBets,
  validatePoney,
  validateStake,
  type Bet,
} from '../app/utils/betting'

const bet = (
  id: number,
  poneyId: number,
  amount: number,
  odds: number,
  status: Bet['status'] = 'pending',
): Bet => ({
  id,
  poneyId,
  poneyName: `P${poneyId}`,
  amount,
  odds,
  status,
  raceId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
})

describe('stakes and gains', () => {
  it('computes the gain as stake × odds, rounded to the cent', () => {
    expect(potentialGain(10, 2.5)).toBe(25)
    expect(potentialGain(3.33, 3.3)).toBe(10.99)
  })

  it('rejects empty, negative, over-precise and unaffordable stakes', () => {
    expect(validateStake(0, 100)).toMatch(/supérieure à 0/)
    expect(validateStake(-5, 100)).toMatch(/supérieure à 0/)
    expect(validateStake(1.234, 100)).toMatch(/décimales/)
    expect(validateStake(150, 100)).toMatch(/Solde insuffisant/)
    expect(validateStake(100, 100)).toBeNull()
  })

  it('validates new ponies', () => {
    expect(validatePoney({ name: 'A', odds: 3 }, [])).toMatch(/2 caractères/)
    expect(
      validatePoney({ name: 'éclair', odds: 3 }, [
        { id: 1, name: 'Éclair', color: 'Bai', odds: 2, wins: 0 },
      ]),
    ).toMatch(/déjà/)
    expect(validatePoney({ name: 'Tonnerre', odds: 3 }, [])).toBeNull()
    expect(validatePoney({ name: 'Comète', odds: 1 }, [])).toMatch(/cote/)
  })
})

describe('races', () => {
  it('ranks every runner exactly once', () => {
    const ranking = runRace([
      { id: 1, odds: 2 },
      { id: 2, odds: 5 },
      { id: 3, odds: 10 },
    ])
    expect([...ranking].sort()).toEqual([1, 2, 3])
  })

  it('makes favourites (low odds) win more often', () => {
    let seed = 42
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    const wins = { 1: 0, 2: 0 }
    for (let i = 0; i < 2000; i++)
      wins[
        runRace(
          [
            { id: 1, odds: 2 },
            { id: 2, odds: 8 },
          ],
          random,
        )[0] as 1 | 2
      ]++
    // expected share for pony 1: (1/2) / (1/2 + 1/8) = 80 %
    expect(wins[1] / 2000).toBeGreaterThan(0.75)
    expect(wins[1] / 2000).toBeLessThan(0.85)
  })

  it('settles only pending bets and pays stake × odds to winners', () => {
    const bets = [
      bet(1, 1, 10, 2.5),
      bet(2, 2, 5, 4),
      bet(3, 1, 20, 2.5, 'lost'),
    ]
    const result = settleBets(bets, 1, 7)
    expect(result.payout).toBe(25)
    expect(result.settled).toBe(2)
    expect(result.bets.map((b) => b.status)).toEqual(['won', 'lost', 'lost'])
    expect(result.bets[0]!.raceId).toBe(7)
    expect(result.bets[2]).toBe(bets[2])
  })
})
