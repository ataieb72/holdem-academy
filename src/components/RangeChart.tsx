import { RANGE_ACTION_COLORS, RANGE_ACTION_LABELS, RANKS, getHandKey } from '../data/ranges'
import type { RangeAction } from '../types/poker'

interface RangeChartProps {
  hands: Record<string, RangeAction>
  onCellClick?: (hand: string, action: RangeAction) => void
}

export function RangeChart({ hands, onCellClick }: RangeChartProps) {
  return (
    <div className="range-chart-wrap">
      <div className="range-chart">
        <div className="range-chart__corner" />
        {RANKS.map((rank) => (
          <div key={`col-${rank}`} className="range-chart__header">{rank}</div>
        ))}
        {RANKS.map((rowRank, row) => (
          <div key={`row-${rowRank}`} className="range-chart__row">
            <div className="range-chart__header">{rowRank}</div>
            {RANKS.map((_, col) => {
              const key = getHandKey(row, col)
              const action = hands[key] ?? 'fold'
              return (
                <button
                  key={key}
                  type="button"
                  className="range-cell"
                  style={{ backgroundColor: RANGE_ACTION_COLORS[action] }}
                  title={`${key}: ${RANGE_ACTION_LABELS[action]}`}
                  onClick={() => onCellClick?.(key, action)}
                >
                  {key}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}