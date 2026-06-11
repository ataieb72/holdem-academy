import { useState } from 'react'
import { GoogleSignIn } from '../components/GoogleSignIn'
import { useAuth } from '../context/AuthContext'
import { loadProgress } from '../lib/progress'

export function Account() {
  const { user, login, register, logout } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const progress = loadProgress()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, username, password)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (user) {
    return (
      <div className="page account-page">
        <header className="page-header">
          <h1>Your Account</h1>
          <p>Signed in as <strong>{user.username}</strong> ({user.email})</p>
        </header>

        <div className="account-progress">
          <h2>Synced Progress</h2>
          <div className="account-stats">
            <div className="stat-card">
              <span className="stat-card__value">{progress.completedLessons.length}</span>
              <span className="stat-card__label">Lessons done</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{progress.completedScenarios.length}</span>
              <span className="stat-card__label">Scenarios done</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{progress.quizBestScore}%</span>
              <span className="stat-card__label">Best quiz</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{progress.simulatorRuns}</span>
              <span className="stat-card__label">Simulations</span>
            </div>
          </div>
          <p className="account-note">Progress syncs automatically when you complete lessons, scenarios, quizzes, or simulations.</p>
        </div>

        <button type="button" className="btn btn--secondary" onClick={logout}>
          Sign Out
        </button>
      </div>
    )
  }

  return (
    <div className="page account-page">
      <header className="page-header">
        <h1>Save Your Progress</h1>
        <p>Create an account to sync lessons, quiz scores, and practice progress across devices.</p>
      </header>

      <div className="auth-tabs">
        <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
          Sign In
        </button>
        <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
          Register
        </button>
      </div>

      <GoogleSignIn />

      <p className="auth-divider">or continue with email</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === 'register' && (
          <label>
            Username
            <input
              className="text-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
            />
          </label>
        )}
        <label>
          Email
          <input
            className="text-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            className="text-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>
      </form>

      <p className="account-note">Guest mode still works — progress is saved locally until you sign in.</p>
    </div>
  )
}