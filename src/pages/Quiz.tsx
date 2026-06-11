import { useState } from 'react'
import { quizQuestions } from '../data/quiz'
import { loadProgress, recordQuizScore } from '../lib/progress'

export function Quiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [savedStats, setSavedStats] = useState(loadProgress())

  const question = quizQuestions[index]
  const isLast = index === quizQuestions.length - 1

  function handleAnswer(optionIndex: number) {
    if (selected !== null) return
    setSelected(optionIndex)
  }

  function finishQuiz(finalScore: number) {
    const stats = recordQuizScore(finalScore, quizQuestions.length)
    setSavedStats(stats)
    setScore(finalScore)
    setFinished(true)
  }

  function handleContinue() {
    const newScore = selected === question.correctIndex ? score + 1 : score
    if (isLast) {
      finishQuiz(newScore)
      return
    }
    setScore(newScore)
    setIndex((i) => i + 1)
    setSelected(null)
  }

  function restart() {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
    setSavedStats(loadProgress())
  }

  if (finished) {
    const pct = Math.round((score / quizQuestions.length) * 100)
    return (
      <div className="page quiz-page">
        <div className="quiz-results">
          <h1>Quiz Complete</h1>
          <p className="quiz-results__score">{score} / {quizQuestions.length}</p>
          <p className="quiz-results__pct">{pct}%</p>
          <p className="quiz-results__msg">
            {pct >= 90 ? 'Excellent — you know your Hold\'em fundamentals!' :
             pct >= 70 ? 'Solid work. Review the lessons for any missed topics.' :
             'Keep studying — try the lessons and practice scenarios.'}
          </p>
          <div className="quiz-results__stats">
            <span>Best score: {savedStats.quizBestScore}%</span>
            <span>Attempts: {savedStats.quizAttempts}</span>
          </div>
          <button type="button" className="btn btn--primary" onClick={restart}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page quiz-page">
      <header className="page-header">
        <h1>Knowledge Quiz</h1>
        <p>Question {index + 1} of {quizQuestions.length} · Score: {score}</p>
      </header>

      <div className="quiz-progress">
        <div className="progress-bar">
          <div
            className="progress-bar__fill"
            style={{ width: `${((index + (selected !== null ? 1 : 0)) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <article className="quiz-card">
        <span className="quiz-card__category">{question.category}</span>
        <h2>{question.question}</h2>
        <div className="quiz-options">
          {question.options.map((option, i) => {
            let cls = 'quiz-option'
            if (selected !== null) {
              if (i === question.correctIndex) cls += ' correct'
              else if (i === selected) cls += ' incorrect'
              else cls += ' dimmed'
            }
            return (
              <button
                key={i}
                type="button"
                className={cls}
                disabled={selected !== null}
                onClick={() => handleAnswer(i)}
              >
                <span className="quiz-option__letter">{String.fromCharCode(65 + i)}</span>
                {option}
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <div className={`feedback-box ${selected === question.correctIndex ? 'feedback-box--success' : 'feedback-box--error'}`}>
            <strong>{selected === question.correctIndex ? 'Correct!' : 'Incorrect'}</strong>
            <p>{question.explanation}</p>
          </div>
        )}

        {selected !== null && (
          <button type="button" className="btn btn--primary" onClick={handleContinue}>
            {isLast ? 'See Results' : 'Next Question'}
          </button>
        )}
      </article>
    </div>
  )
}