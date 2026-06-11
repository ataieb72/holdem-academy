import { useState } from 'react'
import { RangeChart } from '../components/RangeChart'
import { countActions, getRangeForPosition, positionRanges, RANGE_ACTION_COLORS, RANGE_ACTION_LABELS } from '../data/ranges'
import type { RangeAction, TablePosition } from '../types/poker'

export function Ranges() {
  const [position, setPosition] = useState<TablePosition>('btn')
  const [selectedHand, setSelectedHand] = useState<{ hand: string; action: RangeAction } | null>(null)

  const range = getRangeForPosition(position)
  const counts = countActions(range.hands)

  return (
    <div className="page ranges-page">
      <header className="page-header">
        <h1>Starting Hand Ranges</h1>
        <p>
          Interactive 13×13 matrix showing which hands to raise, call, or fold from each 6-max position.
          Click any cell for details.
        </p>
      </header>

      <div className="category-tabs">
        {positionRanges.map((r) => (
          <button
            key={r.position}
            type="button"
            className={position === r.position ? 'active' : ''}
            onClick={() => {
              setPosition(r.position)
              setSelectedHand(null)
            }}
          >
            {r.label.split(' ')[0]}
          </button>
        ))}
      </div>

      <p className="range-description">{range.description}</p>

      <div className="range-legend">
        {(Object.keys(RANGE_ACTION_LABELS) as RangeAction[]).map((action) => (
          <span key={action} className="range-legend__item">
            <span className="range-legend__swatch" style={{ backgroundColor: RANGE_ACTION_COLORS[action] }} />
            {RANGE_ACTION_LABELS[action]} ({counts[action]})
          </span>
        ))}
      </div>

      <RangeChart
        hands={range.hands}
        onCellClick={(hand, action) => setSelectedHand({ hand, action })}
      />

      {selectedHand && (
        <div className="range-detail">
          <strong>{selectedHand.hand}</strong> — {RANGE_ACTION_LABELS[selectedHand.action]}
          <p>
            {selectedHand.action === 'raise' && 'Open-raise this hand from this position. It has enough equity and playability.'}
            {selectedHand.action === '3bet' && 'Re-raise (3-bet) for value or as a bluff. Premium hand or strong blocker.'}
            {selectedHand.action === 'call' && 'Call a raise or complete the blind. Playable but not strong enough to raise.'}
            {selectedHand.action === 'fold' && 'Discard this hand. Not profitable from this position.'}
          </p>
        </div>
      )}

      <div className="range-tips">
        <h3>How to read the chart</h3>
        <ul>
          <li><strong>Diagonal</strong> — pocket pairs (AA, KK, …)</li>
          <li><strong>Upper triangle</strong> — suited hands (AKs = Ace-King suited)</li>
          <li><strong>Lower triangle</strong> — offsuit hands (AKo = Ace-King offsuit)</li>
        </ul>
      </div>
    </div>
  )
}