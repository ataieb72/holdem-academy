export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades'

export type Rank = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14

export interface Card {
  rank: Rank
  suit: Suit
}

export type HandCategory =
  | 'royal-flush'
  | 'straight-flush'
  | 'four-of-a-kind'
  | 'full-house'
  | 'flush'
  | 'straight'
  | 'three-of-a-kind'
  | 'two-pair'
  | 'one-pair'
  | 'high-card'

export interface EvaluatedHand {
  category: HandCategory
  label: string
  description: string
  score: number
  tiebreak: number[]
  bestFive: Card[]
}

export interface Lesson {
  id: string
  title: string
  summary: string
  duration: string
  sections: LessonSection[]
}

export interface LessonSection {
  heading: string
  content: string
  tip?: string
}

export type ScenarioCategory = 'general' | 'blinds' | 'tournament' | 'icm'

export interface PracticeScenario {
  id: string
  title: string
  category: ScenarioCategory
  situation: string
  holeCards: Card[]
  communityCards: Card[]
  position: string
  pot: string
  action: string
  options: ScenarioOption[]
}

export type SimulatorPhase = 'idle' | 'hole' | 'flop' | 'turn' | 'river' | 'showdown' | 'done'

export interface SimulatorPlayer {
  name: string
  holeCards: Card[]
}

export interface SimulatorHand {
  id: string
  title: string
  description: string
  player1: SimulatorPlayer
  player2: SimulatorPlayer
  community: Card[]
}

export interface MultiPlayerSeat {
  id: string
  name: string
  position: string
  holeCards: Card[]
  stack: number
  bet: number
  folded?: boolean
}

export interface MultiPlayerHand {
  id: string
  title: string
  description: string
  community: Card[]
  players: MultiPlayerSeat[]
}

export interface SidePot {
  amount: number
  eligibleIds: string[]
}

export type RangeAction = 'raise' | 'call' | 'fold' | '3bet'

export type TablePosition = 'utg' | 'mp' | 'co' | 'btn' | 'sb' | 'bb'

export interface PositionRange {
  position: TablePosition
  label: string
  description: string
  hands: Record<string, RangeAction>
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  category: string
}

export interface ScenarioOption {
  id: string
  label: string
  correct: boolean
  feedback: string
}

export interface HandRankingEntry {
  rank: number
  name: string
  category: HandCategory
  description: string
  example: Card[]
  beats: string
}