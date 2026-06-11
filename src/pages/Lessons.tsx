import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { loadProgress } from '../lib/progress'

export function Lessons() {
  const progress = loadProgress()

  return (
    <div className="page">
      <header className="page-header">
        <h1>Lessons</h1>
        <p>Work through each chapter in order, or jump to the topic you need most.</p>
      </header>
      <div className="lesson-list">
        {lessons.map((lesson, index) => {
          const done = progress.completedLessons.includes(lesson.id)
          return (
            <Link key={lesson.id} to={`/lessons/${lesson.id}`} className="lesson-list-item">
              <span className="lesson-list-item__number">{index + 1}</span>
              <div className="lesson-list-item__body">
                <div className="lesson-list-item__top">
                  <h2>{lesson.title}</h2>
                  {done && <span className="badge badge--success">Complete</span>}
                </div>
                <p>{lesson.summary}</p>
                <span className="lesson-list-item__meta">{lesson.duration}</span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}