import type { Card } from '../types/poker'
import { PlayingCard } from './PlayingCard'

interface PokerTableProps {
  holeCards?: Card[]
  communityCards?: Card[]
  label?: string
}

export function PokerTable({ holeCards = [], communityCards = [], label }: PokerTableProps) {
  return (
    <div className="poker-table">
      {label && <p className="poker-table__label">{label}</p>}
      <div className="poker-table__felt">
        <div className="poker-table__community">
          {communityCards.length > 0 ? (
            communityCards.map((card, index) => (
              <PlayingCard key={`${card.rank}-${card.suit}-${index}`} card={card} />
            ))
          ) : (
            <span className="poker-table__placeholder">Community cards appear here</span>
          )}
        </div>
        {holeCards.length > 0 && (
          <div className="poker-table__hole">
            {holeCards.map((card, index) => (
              <PlayingCard key={`hole-${card.rank}-${card.suit}-${index}`} card={card} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}