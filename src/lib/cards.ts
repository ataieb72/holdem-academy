import type { Card, Rank, Suit } from '../types/poker'

const SUITS: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades']

const RANK_LABELS: Record<Rank, string> = {
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
}

const SUIT_SYMBOLS: Record<Suit, string> = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠',
}

export function formatCard(card: Card): string {
  return `${RANK_LABELS[card.rank]}${SUIT_SYMBOLS[card.suit]}`
}

const SUIT_NOTATION: Record<Suit, string> = {
  hearts: 'H',
  diamonds: 'D',
  clubs: 'C',
  spades: 'S',
}

const RANK_NOTATION: Record<Rank, string> = {
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: 'T',
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
}

export function cardNotation(card: Card): string {
  return `${RANK_NOTATION[card.rank]}${SUIT_NOTATION[card.suit]}`
}

export function isRedSuit(suit: Suit): boolean {
  return suit === 'hearts' || suit === 'diamonds'
}

export function parseCard(notation: string): Card {
  const trimmed = notation.trim().toUpperCase()
  const suitChar = trimmed.slice(-1)
  const rankPart = trimmed.slice(0, -1)

  const suitMap: Record<string, Suit> = {
    H: 'hearts',
    D: 'diamonds',
    C: 'clubs',
    S: 'spades',
  }

  const rankMap: Record<string, Rank> = {
    '2': 2,
    '3': 3,
    '4': 4,
    '5': 5,
    '6': 6,
    '7': 7,
    '8': 8,
    '9': 9,
    T: 10,
    '10': 10,
    J: 11,
    Q: 12,
    K: 13,
    A: 14,
  }

  const suit = suitMap[suitChar]
  const rank = rankMap[rankPart]

  if (!suit || !rank) {
    throw new Error(`Invalid card notation: ${notation}`)
  }

  return { rank, suit }
}

export function createDeck(): Card[] {
  const ranks: Rank[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
  return SUITS.flatMap((suit) => ranks.map((rank) => ({ rank, suit })))
}