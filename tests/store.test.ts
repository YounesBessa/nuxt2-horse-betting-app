import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { usePoneyStore } from '../app/stores/poney'

describe('poney store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts with 6 ponies, no bets and a 100 € balance', () => {
    const store = usePoneyStore()
    expect(store.poneys).toHaveLength(6)
    expect(store.bets).toHaveLength(0)
    expect(store.balance).toBe(100)
  })

  it('debits the stake and counts bets per pony', () => {
    const store = usePoneyStore()
    store.addBet(1, 10)
    store.addBet(1, 5)
    expect(store.balance).toBe(85)
    expect(store.betCount(1)).toBe(2)
    expect(store.betCount(2)).toBe(0)
    expect(() => store.addBet(2, 1000)).toThrow(/Solde insuffisant/)
  })

  it('settles bets after a race and credits the winnings', () => {
    const store = usePoneyStore()
    store.addBet(1, 10) // odds 2.5
    store.addBet(2, 10)
    const race = store.startRace(() => 0) // random() = 0 always picks the first runner: Éclair
    expect(race.winnerName).toBe('Éclair')
    expect(store.balance).toBe(80 + 25)
    expect(store.bets.map((b) => b.status).sort()).toEqual(['lost', 'won'])
    expect(store.getPoney(1)!.wins).toBe(1)
    expect(store.pendingBets).toHaveLength(0)
  })

  it('adds ponies with new ids and resets to the defaults', () => {
    const store = usePoneyStore()
    const p = store.addPoney({ name: '  Comète ', color: 'Gris', odds: 5 })
    expect(p).toMatchObject({ id: 7, name: 'Comète', wins: 0 })
    store.reset()
    expect(store.poneys).toHaveLength(6)
    expect(store.balance).toBe(100)
  })
})
