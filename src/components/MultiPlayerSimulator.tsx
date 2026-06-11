import { useCallback, useEffect, useMemo, useState } from 'react'
import type { MultiPlayerHand, SimulatorPhase } from '../types/poker'
import { evaluateHand } from '../lib/handEvaluator'
import { resolveShowdown } from '../lib/sidePots'
import { recordSimulatorRun } from '../lib/progress'
import { PlayingCard } from './PlayingCard'

const PHASE_ORDER: SimulatorPhase[] = ['idle', 'hole', 'flop', 'turn', 'river', 'showdown', 'done']

const PHASE_LABELS: Record<SimulatorPhase, string> = {
  idle: 'Ready',
  hole: 'Hole Cards Dealt',
  flop: 'The Flop',
  turn: 'The Turn',
  river: 'The River',
  showdown: 'Showdown',
  done: 'Hand Complete',
}

const SEAT_POSITIONS: Record<number, { top: string; left: string }[]> = {
  3: [
    { top: '72%', left: '50%' },
    { top: '18%', left: '22%' },
    { top: '18%', left: '78%' },
  ],
  4: [
    { top: '72%', left: '50%' },
    { top: '42%', left: '8%' },
    { top: '12%', left: '50%' },
    { top: '42%', left: '92%' },
  ],
  5: [
    { top: '72%', left: '50%' },
    { top: '55%', left: '12%' },
    { top: '18%', left: '22%' },
    { top: '18%', left: '78%' },
    { top: '55%', left: '88%' },
  ],
  6: [
    { top: '72%', left: '50%' },
    { top: '58%', left: '10%' },
    { top: '22%', left: '15%' },
    { top: '8%', left: '50%' },
    { top: '22%', left: '85%' },
    { top: '58%', left: '90%' },
  ],
}

function visibleCommunity(community: MultiPlayerHand['community'], phase: SimulatorPhase) {
  if (phase === 'flop' || phase === 'turn' || phase === 'river' || phase === 'showdown' || phase === 'done') {
    const count = phase === 'flop' ? 3 : phase === 'turn' ? 4 : 5
    return community.slice(0, count)
  }
  return []
}

interface MultiPlayerSimulatorProps {
  hand: MultiPlayerHand
}

export function MultiPlayerSimulator({ hand }: MultiPlayerSimulatorProps) {
  const [phase, setPhase] = useState<SimulatorPhase>('idle')
  const [dealing, setDealing] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  const activePlayers = hand.players.filter((p) => !p.folded)
  const count = hand.players.length
  const seats = SEAT_POSITIONS[count] ?? SEAT_POSITIONS[6]

  const community = visibleCommunity(hand.community, phase)
  const showHole = phase !== 'idle'
  const showEval = phase === 'showdown' || phase === 'done'

  const showdown = useMemo(() => {
    if (!showEval) return null
    return resolveShowdown(hand.players, hand.community)
  }, [showEval, hand])

  const winnerIds = useMemo(() => {
    if (!showdown) return new Set<string>()
    const ids = new Set<string>()
    for (const r of showdown.results) {
      for (const id of r.winnerIds) ids.add(id)
    }
    return ids
  }, [showdown])

  const advance = useCallback(() => {
    setPhase((current) => {
      const idx = PHASE_ORDER.indexOf(current)
      const next = PHASE_ORDER[Math.min(idx + 1, PHASE_ORDER.length - 1)]
      if (next === 'done' && current !== 'done') recordSimulatorRun()
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setPhase('idle')
    setDealing(false)
  }, [])

  useEffect(() => {
    if (!autoPlay || phase === 'idle' || phase === 'done') return
    const delay = phase === 'showdown' ? 2800 : 1400
    const timer = setTimeout(advance, delay)
    return () => clearTimeout(timer)
  }, [autoPlay, phase, advance])

  function handleDeal() {
    setDealing(true)
    setPhase('hole')
    setTimeout(() => setDealing(false), 600)
  }

  return (
    <div className="simulator">
      <div className="simulator__phase">
        <span className="simulator__phase-label">{PHASE_LABELS[phase]}</span>
        <span className="simulator__player-count">{count} players · {activePlayers.length} at showdown</span>
      </div>

      <div className={`multi-table ${dealing ? 'dealing' : ''}`}>
        <div className="multi-table__felt">
          <div className="multi-table__community">
            {community.length > 0 ? (
              community.map((card, i) => (
                <PlayingCard key={i} card={card} size="sm" className="deal-in" style={{ animationDelay: `${i * 100}ms` }} />
              ))
            ) : (
              <span className="poker-table__placeholder">Community cards</span>
            )}
          </div>

          {hand.players.map((player, index) => {
            const pos = seats[index]
            const isWinner = winnerIds.has(player.id)
            const evalHand = showEval && !player.folded
              ? evaluateHand([...player.holeCards, ...hand.community])
              : null

            return (
              <div
                key={player.id}
                className={`multi-seat ${player.folded ? 'folded' : ''} ${isWinner ? 'winner' : ''}`}
                style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -50%)' }}
              >
                <span className="multi-seat__position">{player.position}</span>
                <span className="multi-seat__name">{player.name}</span>
                <div className="multi-seat__cards">
                  {showHole && !player.folded ? (
                    player.holeCards.map((card, i) => (
                      <PlayingCard key={i} card={card} size="sm" className="deal-in" style={{ animationDelay: `${index * 80 + i * 60}ms` }} />
                    ))
                  ) : (
                    <>
                      <PlayingCard card={player.holeCards[0]} size="sm" faceDown={!player.folded} />
                      <PlayingCard card={player.holeCards[1]} size="sm" faceDown={!player.folded} />
                    </>
                  )}
                </div>
                <span className="multi-seat__stack">
                  {player.bet > 0 ? `Bet ${player.bet}` : `Stack ${player.stack}`}
                </span>
                {player.folded && <span className="multi-seat__folded">Folded</span>}
                {evalHand && <span className="multi-seat__hand">{evalHand.label}</span>}
              </div>
            )
          })}
        </div>
      </div>

      {showdown && (
        <div className="side-pots">
          <h3>Pot Distribution</h3>
          {showdown.pots.map((pot, i) => {
            const result = showdown.results.find((r) => r.potIndex === i)
            const winnerNames = result
              ? result.winnerIds.map((id) => hand.players.find((p) => p.id === id)?.name).filter(Boolean)
              : []
            return (
              <div key={i} className="side-pot-row">
                <span className="side-pot-row__amount">
                  {showdown.pots.length > 1 ? (i === 0 ? 'Main pot' : `Side pot ${i}`) : 'Pot'}: {pot.amount} chips
                </span>
                <span className="side-pot-row__eligible">
                  Eligible: {pot.eligibleIds.map((id) => hand.players.find((p) => p.id === id)?.name).join(', ')}
                </span>
                {result && (
                  <span className="side-pot-row__winner">
                    Winner{result.winnerIds.length > 1 ? 's' : ''}: {winnerNames.join(', ')} ({result.handLabel})
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}

      <div className="simulator__controls">
        {phase === 'idle' && (
          <button type="button" className="btn btn--primary" onClick={handleDeal}>
            Deal Hand
          </button>
        )}
        {phase !== 'idle' && phase !== 'done' && (
          <button type="button" className="btn btn--primary" onClick={advance}>
            Next Street
          </button>
        )}
        {phase === 'done' && (
          <button type="button" className="btn btn--primary" onClick={reset}>
            Deal Again
          </button>
        )}
        <label className="simulator__autoplay">
          <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} />
          Auto-play streets
        </label>
      </div>
    </div>
  )
}