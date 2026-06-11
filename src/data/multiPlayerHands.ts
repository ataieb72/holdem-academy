import type { MultiPlayerHand } from '../types/poker'

export const multiPlayerHands: MultiPlayerHand[] = [
  {
    id: 'six-way-flop',
    title: '6-Max Family Pot',
    description: 'Six players see a flop. Two pairs and draws — who takes it down?',
    community: [
      { rank: 13, suit: 'hearts' },
      { rank: 9, suit: 'diamonds' },
      { rank: 4, suit: 'clubs' },
      { rank: 2, suit: 'spades' },
      { rank: 9, suit: 'hearts' },
    ],
    players: [
      { id: 'p1', name: 'Alex', position: 'BTN', holeCards: [{ rank: 14, suit: 'spades' }, { rank: 14, suit: 'hearts' }], stack: 100, bet: 12 },
      { id: 'p2', name: 'Sam', position: 'SB', holeCards: [{ rank: 13, suit: 'spades' }, { rank: 13, suit: 'clubs' }], stack: 88, bet: 12 },
      { id: 'p3', name: 'Jordan', position: 'BB', holeCards: [{ rank: 11, suit: 'diamonds' }, { rank: 10, suit: 'diamonds' }], stack: 88, bet: 12, folded: true },
      { id: 'p4', name: 'Casey', position: 'UTG', holeCards: [{ rank: 9, suit: 'spades' }, { rank: 9, suit: 'clubs' }], stack: 88, bet: 12 },
      { id: 'p5', name: 'Riley', position: 'MP', holeCards: [{ rank: 14, suit: 'diamonds' }, { rank: 8, suit: 'clubs' }], stack: 88, bet: 12, folded: true },
      { id: 'p6', name: 'Morgan', position: 'CO', holeCards: [{ rank: 7, suit: 'hearts' }, { rank: 6, suit: 'hearts' }], stack: 88, bet: 12, folded: true },
    ],
  },
  {
    id: 'side-pot-allin',
    title: 'Side Pot Showdown',
    description: 'Short stack all-in, two deeper stacks battle for the side pot. Three players remain at showdown.',
    community: [
      { rank: 14, suit: 'clubs' },
      { rank: 10, suit: 'hearts' },
      { rank: 5, suit: 'diamonds' },
      { rank: 5, suit: 'spades' },
      { rank: 3, suit: 'clubs' },
    ],
    players: [
      { id: 'p1', name: 'Shorty', position: 'BTN', holeCards: [{ rank: 14, suit: 'spades' }, { rank: 14, suit: 'diamonds' }], stack: 0, bet: 30 },
      { id: 'p2', name: 'Medium', position: 'SB', holeCards: [{ rank: 10, suit: 'spades' }, { rank: 10, suit: 'clubs' }], stack: 0, bet: 90 },
      { id: 'p3', name: 'BigStack', position: 'BB', holeCards: [{ rank: 5, suit: 'hearts' }, { rank: 5, suit: 'clubs' }], stack: 210, bet: 90 },
      { id: 'p4', name: 'Folder', position: 'UTG', holeCards: [{ rank: 8, suit: 'diamonds' }, { rank: 7, suit: 'diamonds' }], stack: 200, bet: 0, folded: true },
    ],
  },
  {
    id: 'four-way-straight',
    title: '4-Way Straight on Board',
    description: 'Four players reach showdown on a board with a made straight. Who wins?',
    community: [
      { rank: 12, suit: 'hearts' },
      { rank: 11, suit: 'diamonds' },
      { rank: 10, suit: 'clubs' },
      { rank: 9, suit: 'spades' },
      { rank: 2, suit: 'hearts' },
    ],
    players: [
      { id: 'p1', name: 'Hero', position: 'BTN', holeCards: [{ rank: 8, suit: 'spades' }, { rank: 7, suit: 'clubs' }], stack: 150, bet: 40 },
      { id: 'p2', name: 'Villain A', position: 'SB', holeCards: [{ rank: 14, suit: 'hearts' }, { rank: 3, suit: 'diamonds' }], stack: 110, bet: 40 },
      { id: 'p3', name: 'Villain B', position: 'BB', holeCards: [{ rank: 13, suit: 'spades' }, { rank: 6, suit: 'hearts' }], stack: 110, bet: 40 },
      { id: 'p4', name: 'Villain C', position: 'CO', holeCards: [{ rank: 14, suit: 'clubs' }, { rank: 14, suit: 'diamonds' }], stack: 110, bet: 40 },
    ],
  },
  {
    id: 'three-way-flush',
    title: '3-Way Flush Draw',
    description: 'Three players contest a flush-heavy board. Nut flush vs lower flush vs pair.',
    community: [
      { rank: 14, suit: 'hearts' },
      { rank: 11, suit: 'hearts' },
      { rank: 6, suit: 'hearts' },
      { rank: 3, suit: 'clubs' },
      { rank: 9, suit: 'diamonds' },
    ],
    players: [
      { id: 'p1', name: 'Nut', position: 'BTN', holeCards: [{ rank: 13, suit: 'hearts' }, { rank: 8, suit: 'hearts' }], stack: 200, bet: 55 },
      { id: 'p2', name: 'LowFlush', position: 'SB', holeCards: [{ rank: 5, suit: 'hearts' }, { rank: 4, suit: 'hearts' }], stack: 145, bet: 55 },
      { id: 'p3', name: 'Pair', position: 'BB', holeCards: [{ rank: 11, suit: 'spades' }, { rank: 11, suit: 'clubs' }], stack: 145, bet: 55 },
    ],
  },
]