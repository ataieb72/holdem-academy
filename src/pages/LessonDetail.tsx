import { Link, useParams } from 'react-router-dom'
import { getLesson, lessons } from '../data/lessons'
import { markLessonComplete } from '../lib/progress'

export function LessonDetail() {
  const { lessonId } = useParams()
  const lesson = lessonId ? getLesson(lessonId) : undefined
  const currentIndex = lessons.findIndex((l) => l.id === lessonId)
  const nextLesson = currentIndex >= 0 ? lessons[currentIndex + 1] : undefined

  if (!lesson) {
    return (
      <div className="page">
        <p>Lesson not found.</p>
        <Link to="/lessons">Back to lessons</Link>
      </div>
    )
  }

  function handleComplete() {
    if (lessonId) markLessonComplete(lessonId)
  }

  return (
    <div className="page lesson-detail">
      <Link to="/lessons" className="back-link">← All lessons</Link>
      <header className="page-header">
        <p className="eyebrow">Lesson {currentIndex + 1} of {lessons.length}</p>
        <h1>{lesson.title}</h1>
        <p>{lesson.summary}</p>
      </header>

      <div className="lesson-content">
        {lesson.sections.map((section) => (
          <article key={section.heading} className="lesson-section">
            <h2>{section.heading}</h2>
            <p>{section.content}</p>
            {section.tip && (
              <div className="tip-box">
                <strong>Tip:</strong> {section.tip}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="lesson-actions">
        <button type="button" className="btn btn--primary" onClick={handleComplete}>
          Mark as Complete
        </button>
        {nextLesson ? (
          <Link to={`/lessons/${nextLesson.id}`} className="btn btn--secondary">
            Next: {nextLesson.title}
          </Link>
        ) : (
          <Link to="/practice" className="btn btn--secondary">
            Go to Practice
          </Link>
        )}
      </div>
    </div>
  )
}