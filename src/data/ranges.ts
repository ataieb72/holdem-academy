import type { PositionRange, RangeAction, TablePosition } from '../types/poker'

export const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'] as const

export const RANGE_ACTION_LABELS: Record<RangeAction, string> = {
  raise: 'Raise / Open',
  '3bet': '3-Bet',
  call: 'Call',
  fold: 'Fold',
}

export const RANGE_ACTION_COLORS: Record<RangeAction, string> = {
  raise: '#2ecc71',
  '3bet': '#27ae60',
  call: '#f39c12',
  fold: '#2c3e50',
}

function handKey(row: number, col: number): string {
  const r1 = RANKS[row]
  const r2 = RANKS[col]
  if (row === col) return `${r1}${r2}`
  if (row < col) return `${r1}${r2}s`
  return `${r2}${r1}o`
}

function premiumPairs(): Record<string, RangeAction> {
  const hands: Record<string, RangeAction> = {}
  for (let i = 0; i < 13; i++) {
    for (let j = 0; j < 13; j++) {
      hands[handKey(i, j)] = 'fold'
    }
  }
  return hands
}

function setHands(hands: Record<string, RangeAction>, entries: [string, RangeAction][]) {
  for (const [h, a] of entries) hands[h] = a
}

const utg = premiumPairs()
setHands(utg, [
  ['AA', 'raise'], ['KK', 'raise'], ['QQ', 'raise'], ['JJ', 'raise'], ['TT', 'raise'],
  ['AKs', 'raise'], ['AQs', 'raise'], ['AJs', 'raise'], ['ATs', 'raise'],
  ['KQs', 'raise'], ['KJs', 'raise'],
  ['AKo', 'raise'], ['AQo', 'raise'],
  ['99', 'call'], ['88', 'call'], ['A9s', 'call'], ['KTs', 'call'], ['QTs', 'call'],
])

const mp = { ...utg }
setHands(mp, [
  ['99', 'raise'], ['88', 'raise'], ['77', 'raise'],
  ['A9s', 'raise'], ['A8s', 'raise'], ['K9s', 'raise'], ['QJs', 'raise'], ['JTs', 'raise'],
  ['AJo', 'raise'], ['KQo', 'call'], ['T9s', 'call'], ['98s', 'call'],
])

const co = { ...mp }
setHands(co, [
  ['77', 'raise'], ['66', 'raise'], ['55', 'raise'],
  ['A7s', 'raise'], ['A6s', 'raise'], ['A5s', 'raise'], ['K8s', 'raise'], ['K7s', 'raise'],
  ['Q9s', 'raise'], ['J9s', 'raise'], ['T8s', 'raise'], ['97s', 'raise'], ['87s', 'raise'], ['76s', 'raise'],
  ['ATo', 'raise'], ['KJo', 'raise'], ['QJo', 'call'], ['JTo', 'call'],
])

const btn = { ...co }
setHands(btn, [
  ['66', 'raise'], ['55', 'raise'], ['44', 'raise'], ['33', 'raise'], ['22', 'raise'],
  ['A4s', 'raise'], ['A3s', 'raise'], ['A2s', 'raise'], ['K6s', 'raise'], ['K5s', 'raise'],
  ['Q8s', 'raise'], ['J8s', 'raise'], ['T7s', 'raise'], ['96s', 'raise'], ['86s', 'raise'], ['75s', 'raise'], ['65s', 'raise'], ['54s', 'raise'],
  ['A9o', 'raise'], ['A8o', 'raise'], ['K9o', 'raise'], ['KTo', 'raise'], ['QTo', 'raise'], ['T9o', 'call'],
])

const sb = premiumPairs()
setHands(sb, [
  ['AA', '3bet'], ['KK', '3bet'], ['QQ', '3bet'], ['JJ', '3bet'], ['TT', 'raise'],
  ['AKs', '3bet'], ['AQs', '3bet'], ['AJs', 'raise'], ['ATs', 'raise'],
  ['KQs', 'raise'], ['KJs', 'raise'], ['QJs', 'raise'], ['JTs', 'raise'], ['T9s', 'raise'],
  ['AKo', '3bet'], ['AQo', 'raise'], ['AJo', 'raise'],
  ['99', 'raise'], ['88', 'raise'], ['77', 'call'], ['66', 'call'],
  ['A9s', 'raise'], ['A8s', 'raise'], ['A5s', 'raise'], ['K9s', 'call'], ['98s', 'call'], ['87s', 'call'],
])

const bb = premiumPairs()
setHands(bb, [
  ['AA', '3bet'], ['KK', '3bet'], ['QQ', '3bet'], ['JJ', '3bet'], ['TT', '3bet'],
  ['AKs', '3bet'], ['AQs', '3bet'], ['AJs', '3bet'], ['ATs', 'raise'],
  ['KQs', 'raise'], ['KJs', 'raise'], ['QJs', 'raise'], ['JTs', 'raise'], ['T9s', 'raise'], ['98s', 'raise'],
  ['AKo', '3bet'], ['AQo', '3bet'], ['AJo', 'raise'], ['KQo', 'raise'],
  ['99', 'raise'], ['88', 'raise'], ['77', 'raise'], ['66', 'call'], ['55', 'call'],
  ['A9s', 'raise'], ['A8s', 'raise'], ['A7s', 'raise'], ['A6s', 'raise'], ['A5s', 'raise'],
  ['K9s', 'raise'], ['K8s', 'call'], ['Q9s', 'call'], ['J9s', 'call'], ['T8s', 'call'], ['97s', 'call'], ['87s', 'call'], ['76s', 'call'], ['65s', 'call'],
  ['A9o', 'call'], ['K9o', 'call'], ['Q9o', 'call'],
])

export const positionRanges: PositionRange[] = [
  {
    position: 'utg',
    label: 'UTG (Under the Gun)',
    description: 'Tightest opening range — only premium pairs, strong suited aces, and top broadways.',
    hands: utg,
  },
  {
    position: 'mp',
    label: 'MP (Middle Position)',
    description: 'Add medium pairs, more suited connectors, and some suited aces.',
    hands: mp,
  },
  {
    position: 'co',
    label: 'CO (Cutoff)',
    description: 'Wider range — steal position one seat before the button. Add suited one-gappers and more offsuit broadways.',
    hands: co,
  },
  {
    position: 'btn',
    label: 'BTN (Button)',
    description: 'Widest opening range. Position advantage lets you play many suited and connected hands profitably.',
    hands: btn,
  },
  {
    position: 'sb',
    label: 'SB (Small Blind)',
    description: 'Defend/3-bet range vs button opens. 3-bet premiums, raise playable hands, call some suited connectors.',
    hands: sb,
  },
  {
    position: 'bb',
    label: 'BB (Big Blind)',
    description: 'Defend range vs steals. You already have 1 BB invested — defend wider with correct pot odds.',
    hands: bb,
  },
]

export function getRangeForPosition(pos: TablePosition): PositionRange {
  return positionRanges.find((r) => r.position === pos) ?? positionRanges[0]
}

export function getHandKey(row: number, col: number): string {
  return handKey(row, col)
}

export function countActions(hands: Record<string, RangeAction>) {
  const counts = { raise: 0, '3bet': 0, call: 0, fold: 0 }
  for (const action of Object.values(hands)) counts[action]++
  return counts
}