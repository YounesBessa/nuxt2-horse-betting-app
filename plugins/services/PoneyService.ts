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

// In-memory data store: nothing is persisted, everything resets on page reload.
class PoneyService {
  poneys: Poney[] = [
    {
      id: 1,
      name: 'Poney 1',
      color: 'red',
      odds: 1,
      betCount: 3,
    },
    {
      id: 2,
      name: 'Poney 2',
      color: 'blue',
      odds: 2,
      betCount: 3,
    },
    {
      id: 3,
      name: 'Poney 3',
      color: 'green',
      odds: 3,
      betCount: 3,
    },
    {
      id: 4,
      name: 'Poney 4',
      color: 'yellow',
      odds: 4,
      betCount: 3,
    },
    {
      id: 5,
      name: 'Poney 5',
      color: 'orange',
      odds: 5,
      betCount: 3,
    }
  ];

  bets: Bet[] = [];

  getPoneys() {
    return this.poneys;
  }

  getPoney(id: number) {
    return this.poneys.find(poney => poney.id === id);
  }

  addPoney(poney: Pick<Poney, 'name' | 'color' | 'odds'>) {
    const newPoney: Poney = {
      ...poney,
      id: Math.max(0, ...this.poneys.map(p => p.id)) + 1,
      betCount: 3,
    };
    this.poneys.push(newPoney);
    return newPoney;
  }

  getBets() {
    return this.bets;
  }

  addBet(poney: Poney, amount: number) {
    const bet: Bet = {
      id: this.bets.length + 1,
      poneyId: poney.id,
      poneyName: poney.name,
      amount,
      odds: poney.odds,
      gain: amount * poney.odds,
    };
    this.bets.push(bet);
    poney.betCount++;
    return bet;
  }
}
export default new PoneyService;
