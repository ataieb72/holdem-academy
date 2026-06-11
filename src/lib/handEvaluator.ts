import type { Card, EvaluatedHand, HandCategory, Rank } from '../types/poker'

const CATEGORY_LABELS: Record<HandCategory, string> = {
  'royal-flush': 'Royal Flush',
  'straight-flush': 'Straight Flush',
  'four-of-a-kind': 'Four of a Kind',
  'full-house': 'Full House',
  flush: 'Flush',
  straight: 'Straight',
  'three-of-a-kind': 'Three of a Kind',
  'two-pair': 'Two Pair',
  'one-pair': 'One Pair',
  'high-card': 'High Card',
}

const CATEGORY_SCORE: Record<HandCategory, number> = {
  'royal-flush': 10,
  'straight-flush': 9,
  'four-of-a-kind': 8,
  'full-house': 7,
  flush: 6,
  straight: 5,
  'three-of-a-kind': 4,
  'two-pair': 3,
  'one-pair': 2,
  'high-card': 1,
}

function combinations<T>(items: T[], size: number): T[][] {
  if (size === 0) return [[]]
  if (items.length < size) return []

  const [first, ...rest] = items
  const withFirst = combinations(rest, size - 1).map((combo) => [first, ...combo])
  const withoutFirst = combinations(rest, size)
  return [...withFirst, ...withoutFirst]
}

function rankCounts(cards: Card[]): Map<Rank, number> {
  const counts = new Map<Rank, number>()
  for (const card of cards) {
    counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1)
  }
  return counts
}

function sortedRanks(cards: Card[]): Rank[] {
  return [...cards].map((c) => c.rank).sort((a, b) => b - a)
}

function isFlush(cards: Card[]): boolean {
  const suit = cards[0].suit
  return cards.every((card) => card.suit === suit)
}

function straightHighCard(ranks: Rank[]): Rank | null {
  const unique = [...new Set(ranks)].sort((a, b) => b - a)
  if (unique.length !== 5) return null

  if (unique[0] - unique[4] === 4) {
    return unique[0]
  }

  if (
    unique[0] === 14 &&
    unique[1] === 5 &&
    unique[2] === 4 &&
    unique[3] === 3 &&
    unique[4] === 2
  ) {
    return 5
  }

  return null
}

function evaluateFive(cards: Card[]): EvaluatedHand {
  const ranks = sortedRanks(cards)
  const counts = rankCounts(cards)
  const countValues = [...counts.values()].sort((a, b) => b - a)
  const flush = isFlush(cards)
  const straightHigh = straightHighCard(ranks)
  const straight = straightHigh !== null

  if (flush && straight && ranks.includes(14) && ranks.includes(13)) {
    return buildResult('royal-flush', cards, [14])
  }

  if (flush && straight) {
    return buildResult('straight-flush', cards, [straightHigh!])
  }

  if (countValues[0] === 4) {
    const quad = [...counts.entries()].find(([, n]) => n === 4)![0]
    const kicker = [...counts.entries()].find(([, n]) => n === 1)![0]
    return buildResult('four-of-a-kind', cards, [quad, kicker])
  }

  if (countValues[0] === 3 && countValues[1] === 2) {
    const trips = [...counts.entries()].find(([, n]) => n === 3)![0]
    const pair = [...counts.entries()].find(([, n]) => n === 2)![0]
    return buildResult('full-house', cards, [trips, pair])
  }

  if (flush) {
    return buildResult('flush', cards, ranks)
  }

  if (straight) {
    return buildResult('straight', cards, [straightHigh!])
  }

  if (countValues[0] === 3) {
    const trips = [...counts.entries()].find(([, n]) => n === 3)![0]
    const kickers = ranks.filter((r) => r !== trips).slice(0, 2)
    return buildResult('three-of-a-kind', cards, [trips, ...kickers])
  }

  if (countValues[0] === 2 && countValues[1] === 2) {
    const pairs = [...counts.entries()]
      .filter(([, n]) => n === 2)
      .map(([r]) => r)
      .sort((a, b) => b - a)
    const kicker = [...counts.entries()].find(([, n]) => n === 1)![0]
    return buildResult('two-pair', cards, [...pairs, kicker])
  }

  if (countValues[0] === 2) {
    const pair = [...counts.entries()].find(([, n]) => n === 2)![0]
    const kickers = ranks.filter((r) => r !== pair).slice(0, 3)
    return buildResult('one-pair', cards, [pair, ...kickers])
  }

  return buildResult('high-card', cards, ranks)
}

function buildResult(
  category: HandCategory,
  cards: Card[],
  tiebreak: number[],
): EvaluatedHand {
  return {
    category,
    label: CATEGORY_LABELS[category],
    description: describeHand(category, tiebreak),
    score: CATEGORY_SCORE[category],
    tiebreak,
    bestFive: cards,
  }
}

function describeHand(category: HandCategory, tiebreak: number[]): string {
  const rankName = (r: number) => {
    const map: Record<number, string> = {
      14: 'Ace',
      13: 'King',
      12: 'Queen',
      11: 'Jack',
      10: 'Ten',
    }
    return map[r] ?? String(r)
  }

  switch (category) {
    case 'royal-flush':
      return 'Ace-high straight flush — the best possible hand.'
    case 'straight-flush':
      return `${rankName(tiebreak[0])}-high straight flush.`
    case 'four-of-a-kind':
      return `Four ${rankName(tiebreak[0])}s with ${rankName(tiebreak[1])} kicker.`
    case 'full-house':
      return `${rankName(tiebreak[0])}s full of ${rankName(tiebreak[1])}s.`
    case 'flush':
      return `${rankName(tiebreak[0])}-high flush.`
    case 'straight':
      return `${rankName(tiebreak[0])}-high straight.`
    case 'three-of-a-kind':
      return `Three ${rankName(tiebreak[0])}s.`
    case 'two-pair':
      return `${rankName(tiebreak[0])}s and ${rankName(tiebreak[1])}s.`
    case 'one-pair':
      return `Pair of ${rankName(tiebreak[0])}s.`
    case 'high-card':
      return `${rankName(tiebreak[0])} high.`
  }
}

export function evaluateHand(cards: Card[]): EvaluatedHand {
  if (cards.length < 5) {
    throw new Error('Need at least 5 cards to evaluate a hand')
  }

  if (cards.length === 5) {
    return evaluateFive(cards)
  }

  const combos = combinations(cards, 5)
  let best = evaluateFive(combos[0])

  for (const combo of combos.slice(1)) {
    const result = evaluateFive(combo)
    if (compareHands(result, best) > 0) {
      best = result
    }
  }

  return best
}

export function compareHands(a: EvaluatedHand, b: EvaluatedHand): number {
  if (a.score !== b.score) return a.score - b.score

  for (let i = 0; i < Math.max(a.tiebreak.length, b.tiebreak.length); i++) {
    const diff = (a.tiebreak[i] ?? 0) - (b.tiebreak[i] ?? 0)
    if (diff !== 0) return diff
  }

  return 0
}