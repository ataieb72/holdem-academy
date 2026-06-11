import type { SimulatorHand } from '../types/poker'

export const simulatorHands: SimulatorHand[] = [
  {
    id: 'set-vs-overpair',
    title: 'Set vs Overpair',
    description: 'A pocket pair flops a set against an overpair. Classic cooler spot.',
    player1: {
      name: 'Hero',
      holeCards: [
        { rank: 7, suit: 'hearts' },
        { rank: 7, suit: 'diamonds' },
      ],
    },
    player2: {
      name: 'Villain',
      holeCards: [
        { rank: 14, suit: 'spades' },
        { rank: 14, suit: 'clubs' },
      ],
    },
    community: [
      { rank: 7, suit: 'clubs' },
      { rank: 13, suit: 'hearts' },
      { rank: 4, suit: 'diamonds' },
      { rank: 9, suit: 'spades' },
      { rank: 2, suit: 'hearts' },
    ],
  },
  {
    id: 'flush-vs-straight',
    title: 'Flush Beats Straight',
    description: 'Both players connect on a coordinated board — flush outruns the straight.',
    player1: {
      name: 'Hero',
      holeCards: [
        { rank: 14, suit: 'hearts' },
        { rank: 10, suit: 'hearts' },
      ],
    },
    player2: {
      name: 'Villain',
      holeCards: [
        { rank: 8, suit: 'clubs' },
        { rank: 7, suit: 'diamonds' },
      ],
    },
    community: [
      { rank: 9, suit: 'hearts' },
      { rank: 6, suit: 'hearts' },
      { rank: 2, suit: 'hearts' },
      { rank: 5, suit: 'spades' },
      { rank: 14, suit: 'diamonds' },
    ],
  },
  {
    id: 'split-pot',
    title: 'Split Pot',
    description: 'Both players play the board with the same straight — pot is chopped.',
    player1: {
      name: 'Hero',
      holeCards: [
        { rank: 14, suit: 'spades' },
        { rank: 3, suit: 'clubs' },
      ],
    },
    player2: {
      name: 'Villain',
      holeCards: [
        { rank: 14, suit: 'hearts' },
        { rank: 8, suit: 'diamonds' },
      ],
    },
    community: [
      { rank: 10, suit: 'clubs' },
      { rank: 9, suit: 'diamonds' },
      { rank: 8, suit: 'hearts' },
      { rank: 7, suit: 'spades' },
      { rank: 6, suit: 'clubs' },
    ],
  },
  {
    id: 'counterfeit',
    title: 'Counterfeited Two Pair',
    description: 'The river pairs the board, counterfeiting Hero\'s two pair.',
    player1: {
      name: 'Hero',
      holeCards: [
        { rank: 11, suit: 'spades' },
        { rank: 9, suit: 'hearts' },
      ],
    },
    player2: {
      name: 'Villain',
      holeCards: [
        { rank: 11, suit: 'diamonds' },
        { rank: 5, suit: 'clubs' },
      ],
    },
    community: [
      { rank: 11, suit: 'clubs' },
      { rank: 9, suit: 'diamonds' },
      { rank: 3, suit: 'spades' },
      { rank: 7, suit: 'hearts' },
      { rank: 9, suit: 'clubs' },
    ],
  },
]