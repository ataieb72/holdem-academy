import { useState } from 'react'
import { simulatorHands } from '../data/simulatorHands'
import { multiPlayerHands } from '../data/multiPlayerHands'
import { ShowdownSimulator } from '../components/ShowdownSimulator'
import { MultiPlayerSimulator } from '../components/MultiPlayerSimulator'

type SimMode = 'heads-up' | 'multi'

export function Simulator() {
  const [mode, setMode] = useState<SimMode>('heads-up')
  const [huIndex, setHuIndex] = useState(0)
  const [mpIndex, setMpIndex] = useState(0)

  const huHand = simulatorHands[huIndex]
  const mpHand = multiPlayerHands[mpIndex]

  return (
    <div className="page simulator-page">
      <header className="page-header">
        <h1>Showdown Simulator</h1>
        <p>
          Watch hands play out street by street — heads-up or multi-player tables with position badges,
          side pots, and animated dealing.
        </p>
      </header>

      <div className="auth-tabs">
        <button type="button" className={mode === 'heads-up' ? 'active' : ''} onClick={() => setMode('heads-up')}>
          Heads-Up (2 players)
        </button>
        <button type="button" className={mode === 'multi' ? 'active' : ''} onClick={() => setMode('multi')}>
          Multi-Table (3–6 players)
        </button>
      </div>

      {mode === 'heads-up' ? (
        <>
          <div className="simulator-picker">
            {simulatorHands.map((h, i) => (
              <button key={h.id} type="button" className={i === huIndex ? 'active' : ''} onClick={() => setHuIndex(i)}>
                {h.title}
              </button>
            ))}
          </div>
          <p className="simulator-description">{huHand.description}</p>
          <ShowdownSimulator key={huHand.id} hand={huHand} />
        </>
      ) : (
        <>
          <div className="simulator-picker">
            {multiPlayerHands.map((h, i) => (
              <button key={h.id} type="button" className={i === mpIndex ? 'active' : ''} onClick={() => setMpIndex(i)}>
                {h.title} ({h.players.length}p)
              </button>
            ))}
          </div>
          <p className="simulator-description">{mpHand.description}</p>
          <MultiPlayerSimulator key={mpHand.id} hand={mpHand} />
        </>
      )}
    </div>
  )
}