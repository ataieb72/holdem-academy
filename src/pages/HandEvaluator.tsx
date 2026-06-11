import { useMemo, useState } from 'react'
import { cardNotation, createDeck, parseCard } from '../lib/cards'
import { evaluateHand } from '../lib/handEvaluator'
import { PlayingCard } from '../components/PlayingCard'
import type { Card } from '../types/poker'

const PRESETS: { label: string; cards: string[] }[] = [
  {
    label: 'Royal Flush',
    cards: ['AS', 'KS', 'QS', 'JS', 'TS', '2H', '3D'],
  },
  {
    label: 'Full House',
    cards: ['KH', 'KD', 'KC', '5S', '5H', '2D', '9C'],
  },
  {
    label: 'Nut Flush Draw',
    cards: ['AH', 'KH', 'QH', '7H', '3C', '2S', '9D'],
  },
]

export function HandEvaluator() {
  const [input, setInput] = useState('AS KS QH JH TC 9D 2S')
  const [error, setError] = useState<string | null>(null)

  const result = useMemo(() => {
    try {
      const parts = input.trim().split(/\s+/).filter(Boolean)
      if (parts.length < 5) {
        setError('Enter at least 5 cards (space-separated, e.g. AS KH TD 9C 2S).')
        return null
      }
      const cards: Card[] = parts.map(parseCard)
      const unique = new Set(cards.map((c) => `${c.rank}-${c.suit}`))
      if (unique.size !== cards.length) {
        setError('Duplicate cards are not allowed.')
        return null
      }
      setError(null)
      return evaluateHand(cards)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid card input')
      return null
    }
  }, [input])

  const deck = createDeck()

  function addCard(card: Card) {
    const notation = cardNotation(card)
    const parts = input.trim().split(/\s+/).filter(Boolean)
    if (parts.length >= 7) return
    setInput(parts.length ? `${input.trim()} ${notation}` : notation)
  }

  return (
    <div className="page evaluator-page">
      <header className="page-header">
        <h1>Hand Evaluator</h1>
        <p>
          Enter 5–7 cards using rank + suit (e.g. <code>AS</code> for Ace of Spades, <code>TH</code> for Ten of Hearts).
          The evaluator finds your best five-card hand.
        </p>
      </header>

      <div className="evaluator-layout">
        <section className="evaluator-panel">
          <label htmlFor="card-input">Your cards</label>
          <input
            id="card-input"
            className="text-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="AS KS QH JH TC 9D 2S"
          />
          {error && <p className="error-text">{error}</p>}

          <div className="preset-row">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className="btn btn--secondary btn--small"
                onClick={() => setInput(preset.cards.join(' '))}
              >
                {preset.label}
              </button>
            ))}
            <button type="button" className="btn btn--secondary btn--small" onClick={() => setInput('')}>
              Clear
            </button>
          </div>

          {result && (
            <div className="evaluator-result">
              <h2>{result.label}</h2>
              <p>{result.description}</p>
              <div className="evaluator-result__cards">
                {result.bestFive.map((card, index) => (
                  <PlayingCard key={`best-${index}`} card={card} />
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="evaluator-picker">
          <h3>Click to add cards</h3>
          <div className="card-picker-grid">
            {deck.map((card) => (
              <button
                key={`${card.rank}-${card.suit}`}
                type="button"
                className="card-picker-btn"
                onClick={() => addCard(card)}
              >
                <PlayingCard card={card} size="sm" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}