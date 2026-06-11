import { useCallback, useEffect, useState } from 'react'
import type { Card, SimulatorHand, SimulatorPhase } from '../types/poker'
import { compareHands, evaluateHand } from '../lib/handEvaluator'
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

function visibleCommunity(community: Card[], phase: SimulatorPhase): Card[] {
  if (phase === 'flop' || phase === 'turn' || phase === 'river' || phase === 'showdown' || phase === 'done') {
    const count = phase === 'flop' ? 3 : phase === 'turn' ? 4 : 5
    return community.slice(0, count)
  }
  return []
}

interface ShowdownSimulatorProps {
  hand: SimulatorHand
}

export function ShowdownSimulator({ hand }: ShowdownSimulatorProps) {
  const [phase, setPhase] = useState<SimulatorPhase>('idle')
  const [dealing, setDealing] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  const community = visibleCommunity(hand.community, phase)
  const showHole = phase !== 'idle'
  const showEval = phase === 'showdown' || phase === 'done'

  const p1Hand = showEval ? evaluateHand([...hand.player1.holeCards, ...hand.community]) : null
  const p2Hand = showEval ? evaluateHand([...hand.player2.holeCards, ...hand.community]) : null

  let winner: 'player1' | 'player2' | 'split' | null = null
  if (p1Hand && p2Hand) {
    const cmp = compareHands(p1Hand, p2Hand)
    winner = cmp > 0 ? 'player1' : cmp < 0 ? 'player2' : 'split'
  }

  const advance = useCallback(() => {
    setPhase((current) => {
      const idx = PHASE_ORDER.indexOf(current)
      const next = PHASE_ORDER[Math.min(idx + 1, PHASE_ORDER.length - 1)]
      if (next === 'done' && current !== 'done') {
        recordSimulatorRun()
      }
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setPhase('idle')
    setDealing(false)
  }, [])

  useEffect(() => {
    if (!autoPlay || phase === 'idle' || phase === 'done') return
    const delay = phase === 'showdown' ? 2500 : 1400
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
        {phase !== 'idle' && phase !== 'done' && (
          <div className="simulator__progress">
            {PHASE_ORDER.slice(1, -1).map((p) => (
              <span key={p} className={PHASE_ORDER.indexOf(phase) >= PHASE_ORDER.indexOf(p) ? 'active' : ''} />
            ))}
          </div>
        )}
      </div>

      <div className={`simulator__table ${dealing ? 'dealing' : ''}`}>
        <div className={`simulator__player simulator__player--top ${winner === 'player2' ? 'winner' : ''}`}>
          <span className="simulator__name">{hand.player2.name}</span>
          <div className="simulator__cards">
            {showHole ? (
              hand.player2.holeCards.map((card, i) => (
                <PlayingCard key={i} card={card} className="deal-in" style={{ animationDelay: `${i * 120}ms` }} />
              ))
            ) : (
              <>
                <PlayingCard card={hand.player2.holeCards[0]} faceDown />
                <PlayingCard card={hand.player2.holeCards[1]} faceDown />
              </>
            )}
          </div>
          {showEval && p2Hand && <p className="simulator__eval">{p2Hand.label} — {p2Hand.description}</p>}
        </div>

        <div className="simulator__community">
          {community.length > 0 ? (
            community.map((card, i) => (
              <PlayingCard key={`${card.rank}-${card.suit}-${i}`} card={card} className="deal-in" style={{ animationDelay: `${i * 100}ms` }} />
            ))
          ) : (
            <span className="poker-table__placeholder">Community cards</span>
          )}
        </div>

        <div className={`simulator__player simulator__player--bottom ${winner === 'player1' ? 'winner' : ''}`}>
          <span className="simulator__name">{hand.player1.name}</span>
          <div className="simulator__cards">
            {showHole ? (
              hand.player1.holeCards.map((card, i) => (
                <PlayingCard key={i} card={card} className="deal-in" style={{ animationDelay: `${i * 120 + 200}ms` }} />
              ))
            ) : (
              <>
                <PlayingCard card={hand.player1.holeCards[0]} faceDown />
                <PlayingCard card={hand.player1.holeCards[1]} faceDown />
              </>
            )}
          </div>
          {showEval && p1Hand && <p className="simulator__eval">{p1Hand.label} — {p1Hand.description}</p>}
        </div>
      </div>

      {showEval && winner && (
        <div className="simulator__result">
          {winner === 'split' ? (
            <strong>Split pot — both players tie with the same best hand.</strong>
          ) : (
            <strong>{winner === 'player1' ? hand.player1.name : hand.player2.name} wins the pot!</strong>
          )}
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