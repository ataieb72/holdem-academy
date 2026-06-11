import { useMemo, useState } from 'react'
import { scenarioCategories, scenarios } from '../data/scenarios'
import { PokerTable } from '../components/PokerTable'
import { markScenarioComplete } from '../lib/progress'
import type { ScenarioCategory } from '../types/poker'

export function Practice() {
  const [category, setCategory] = useState<ScenarioCategory | 'all'>('all')
  const [activeId, setActiveId] = useState(scenarios[0].id)
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = useMemo(
    () => (category === 'all' ? scenarios : scenarios.filter((s) => s.category === category)),
    [category],
  )

  const scenario = filtered.find((s) => s.id === activeId) ?? filtered[0]
  const activeIndex = filtered.findIndex((s) => s.id === scenario?.id)

  function handleSelect(optionId: string) {
    if (!scenario) return
    setSelected(optionId)
    const option = scenario.options.find((o) => o.id === optionId)
    if (option?.correct) {
      markScenarioComplete(scenario.id)
    }
  }

  function handleNext() {
    setSelected(null)
    const next = filtered[(activeIndex + 1) % filtered.length]
    setActiveId(next.id)
  }

  function handleCategoryChange(cat: ScenarioCategory | 'all') {
    setCategory(cat)
    setSelected(null)
    const list = cat === 'all' ? scenarios : scenarios.filter((s) => s.category === cat)
    setActiveId(list[0]?.id ?? scenarios[0].id)
  }

  if (!scenario) return null

  const chosen = scenario.options.find((o) => o.id === selected)

  return (
    <div className="page practice-page">
      <header className="page-header">
        <h1>Practice Scenarios</h1>
        <p>
          Scenario {activeIndex + 1} of {filtered.length} — make the best decision and learn why.
        </p>
      </header>

      <div className="category-tabs">
        {scenarioCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={category === cat.id ? 'active' : ''}
            onClick={() => handleCategoryChange(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="practice-layout">
        <div className="practice-main">
          <span className="badge">{scenario.category}</span>
          <h2>{scenario.title}</h2>
          <p className="practice-situation">{scenario.situation}</p>

          <PokerTable
            holeCards={scenario.holeCards}
            communityCards={scenario.communityCards}
            label="Your hand"
          />

          <div className="practice-meta">
            <span><strong>Position:</strong> {scenario.position}</span>
            <span><strong>Pot:</strong> {scenario.pot}</span>
            <span><strong>Action:</strong> {scenario.action}</span>
          </div>

          <div className="practice-options">
            {scenario.options.map((option) => {
              let className = 'practice-option'
              if (selected) {
                if (option.correct) className += ' correct'
                else if (option.id === selected) className += ' incorrect'
                else className += ' dimmed'
              }
              return (
                <button
                  key={option.id}
                  type="button"
                  className={className}
                  disabled={selected !== null}
                  onClick={() => handleSelect(option.id)}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          {chosen && (
            <div className={`feedback-box ${chosen.correct ? 'feedback-box--success' : 'feedback-box--error'}`}>
              <strong>{chosen.correct ? 'Correct!' : 'Not quite.'}</strong>
              <p>{chosen.feedback}</p>
            </div>
          )}

          {selected && (
            <button type="button" className="btn btn--primary" onClick={handleNext}>
              Next Scenario
            </button>
          )}
        </div>

        <aside className="practice-sidebar">
          <h3>Scenarios ({filtered.length})</h3>
          <ul>
            {filtered.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={s.id === scenario.id ? 'active' : ''}
                  onClick={() => {
                    setActiveId(s.id)
                    setSelected(null)
                  }}
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}