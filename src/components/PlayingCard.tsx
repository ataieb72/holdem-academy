import type { CSSProperties } from 'react'
import type { Card } from '../types/poker'
import { isRedSuit } from '../lib/cards'

const RANK_LABELS: Record<number, string> = {
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
}

const SUIT_SYMBOLS = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠',
} as const

interface PlayingCardProps {
  card: Card
  size?: 'sm' | 'md' | 'lg'
  faceDown?: boolean
  className?: string
  style?: CSSProperties
}

export function PlayingCard({ card, size = 'md', faceDown = false, className = '', style }: PlayingCardProps) {
  const rankLabel = RANK_LABELS[card.rank] ?? String(card.rank)
  const red = isRedSuit(card.suit)

  return (
    <div
      className={`playing-card playing-card--${size} ${faceDown ? 'playing-card--back' : ''} ${className}`}
      style={style}
    >
      {faceDown ? (
        <div className="playing-card__back-pattern" />
      ) : (
        <>
          <span className={`playing-card__rank ${red ? 'red' : 'black'}`}>{rankLabel}</span>
          <span className={`playing-card__suit ${red ? 'red' : 'black'}`}>
            {SUIT_SYMBOLS[card.suit]}
          </span>
        </>
      )}
    </div>
  )
}