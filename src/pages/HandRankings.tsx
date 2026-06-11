import { handRankings } from '../data/handRankings'
import { PlayingCard } from '../components/PlayingCard'

export function HandRankings() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Hand Rankings</h1>
        <p>
          Texas Hold'em uses these ten hand categories. Higher ranks always beat lower ones.
          When categories tie, kickers decide the winner.
        </p>
      </header>

      <div className="rankings-list">
        {handRankings.map((entry) => (
          <article key={entry.category} className="ranking-card">
            <div className="ranking-card__header">
              <span className="ranking-card__rank">#{entry.rank}</span>
              <div>
                <h2>{entry.name}</h2>
                <p>{entry.description}</p>
              </div>
            </div>
            <div className="ranking-card__cards">
              {entry.example.map((card, index) => (
                <PlayingCard key={`${entry.category}-${index}`} card={card} size="sm" />
              ))}
            </div>
            <p className="ranking-card__beats">
              <strong>Beats:</strong> {entry.beats}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}