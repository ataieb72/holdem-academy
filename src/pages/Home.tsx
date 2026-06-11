import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { quizQuestions } from '../data/quiz'
import { scenarios } from '../data/scenarios'
import { loadProgress } from '../lib/progress'

export function Home() {
  const progress = loadProgress()
  const lessonPct = Math.round((progress.completedLessons.length / lessons.length) * 100)
  const practicePct = Math.round((progress.completedScenarios.length / scenarios.length) * 100)

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Free interactive tutorial</p>
          <h1>Master Texas Hold'em from zero to confident</h1>
          <p className="hero__lead">
            Structured lessons, animated showdowns, quiz mode, blinds/tournament/ICM practice,
            and cloud-synced progress — everything you need to learn poker the right way.
          </p>
          <div className="hero__actions">
            <Link to="/lessons/intro" className="btn btn--primary">
              Start Learning
            </Link>
            <Link to="/simulator" className="btn btn--secondary">
              Watch a Showdown
            </Link>
          </div>
        </div>
        <div className="hero__stats">
          <div className="stat-card">
            <span className="stat-card__value">{lessons.length}</span>
            <span className="stat-card__label">Lessons</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__value">{scenarios.length}</span>
            <span className="stat-card__label">Scenarios</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__value">{quizQuestions.length}</span>
            <span className="stat-card__label">Quiz Qs</span>
          </div>
        </div>
      </section>

      <section className="progress-overview">
        <h2>Your Progress</h2>
        <div className="progress-grid">
          <div className="progress-item">
            <div className="progress-item__header">
              <span>Lessons</span>
              <span>{lessonPct}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{ width: `${lessonPct}%` }} />
            </div>
          </div>
          <div className="progress-item">
            <div className="progress-item__header">
              <span>Practice</span>
              <span>{practicePct}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{ width: `${practicePct}%` }} />
            </div>
          </div>
          <div className="progress-item">
            <div className="progress-item__header">
              <span>Quiz Best</span>
              <span>{progress.quizBestScore}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{ width: `${progress.quizBestScore}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <Link to="/lessons" className="feature-card">
          <span className="feature-card__icon">📚</span>
          <h3>Guided Lessons</h3>
          <p>Rules, betting, position, board reading, and basic strategy.</p>
        </Link>
        <Link to="/simulator" className="feature-card">
          <span className="feature-card__icon">🎬</span>
          <h3>Showdown Simulator</h3>
          <p>Heads-up and 3–6 player tables with side pots and position badges.</p>
        </Link>
        <Link to="/practice" className="feature-card">
          <span className="feature-card__icon">🎯</span>
          <h3>Practice Scenarios</h3>
          <p>General, blinds, tournament, and ICM spots with instant feedback.</p>
        </Link>
        <Link to="/ranges" className="feature-card">
          <span className="feature-card__icon">📊</span>
          <h3>Starting Hand Ranges</h3>
          <p>Interactive 13×13 matrix for every 6-max position.</p>
        </Link>
        <Link to="/quiz" className="feature-card">
          <span className="feature-card__icon">✅</span>
          <h3>Knowledge Quiz</h3>
          <p>12 questions with scoring, explanations, and best-score tracking.</p>
        </Link>
        <Link to="/rankings" className="feature-card">
          <span className="feature-card__icon">🃏</span>
          <h3>Hand Rankings</h3>
          <p>Visual reference for every hand category.</p>
        </Link>
        <Link to="/account" className="feature-card">
          <span className="feature-card__icon">☁️</span>
          <h3>Cloud Progress</h3>
          <p>Create an account to sync progress across devices.</p>
        </Link>
      </section>
    </div>
  )
}