import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { InstallPrompt } from './InstallPrompt'
import { OfflineBanner } from './OfflineBanner'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/lessons', label: 'Lessons' },
  { to: '/simulator', label: 'Simulator' },
  { to: '/practice', label: 'Practice' },
  { to: '/ranges', label: 'Ranges' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/rankings', label: 'Rankings' },
  { to: '/evaluator', label: 'Evaluator' },
]

export function Layout() {
  const { user } = useAuth()

  return (
    <div className="app-shell">
      <header className="app-header">
        <NavLink to="/" className="brand">
          <span className="brand__icon">♠</span>
          <div>
            <strong>Hold'em Academy</strong>
            <span>Texas Hold'em Tutorial</span>
          </div>
        </NavLink>
        <nav className="app-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/account" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            {user ? user.username : 'Account'}
          </NavLink>
        </nav>
      </header>
      <OfflineBanner />
      <main className="app-main">
        <InstallPrompt />
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>Learn Texas Hold'em step by step — no real money, no risk.</p>
      </footer>
    </div>
  )
}