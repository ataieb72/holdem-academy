import type { Card, EvaluatedHand, SidePot } from '../types/poker'
import { compareHands, evaluateHand } from './handEvaluator'

export interface PotPlayer {
  id: string
  bet: number
  folded?: boolean
}

export function computeSidePots(players: PotPlayer[]): SidePot[] {
  const contributors = players
    .filter((p) => p.bet > 0)
    .map((p) => ({ id: p.id, bet: p.bet }))
    .sort((a, b) => a.bet - b.bet)

  if (contributors.length === 0) return []

  const pots: SidePot[] = []
  let previousLevel = 0

  const uniqueLevels = [...new Set(contributors.map((p) => p.bet))].sort((a, b) => a - b)

  for (const level of uniqueLevels) {
    const increment = level - previousLevel
    const eligible = contributors.filter((p) => p.bet >= level).map((p) => p.id)
    const amount = increment * eligible.length
    if (amount > 0) {
      pots.push({ amount, eligibleIds: eligible })
    }
    previousLevel = level
  }

  return pots
}

export interface PotWinner {
  potIndex: number
  amount: number
  winnerIds: string[]
  handLabel: string
}

export function resolveShowdown(
  players: { id: string; holeCards: Card[]; bet: number; folded?: boolean }[],
  community: Card[],
): { pots: SidePot[]; results: PotWinner[] } {
  const pots = computeSidePots(players)
  const results: PotWinner[] = []

  for (let i = 0; i < pots.length; i++) {
    const pot = pots[i]
    const contenders = players.filter(
      (p) => pot.eligibleIds.includes(p.id) && !p.folded,
    )

    if (contenders.length === 0) continue

    const evaluated = contenders.map((p) => ({
      id: p.id,
      hand: evaluateHand([...p.holeCards, ...community]),
    }))

    let best: EvaluatedHand = evaluated[0].hand
    let winners = [evaluated[0].id]

    for (let j = 1; j < evaluated.length; j++) {
      const cmp = compareHands(evaluated[j].hand, best)
      if (cmp > 0) {
        best = evaluated[j].hand
        winners = [evaluated[j].id]
      } else if (cmp === 0) {
        winners.push(evaluated[j].id)
      }
    }

    results.push({
      potIndex: i,
      amount: pot.amount,
      winnerIds: winners,
      handLabel: best.label,
    })
  }

  return { pots, results }
}