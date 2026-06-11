import { useOnline } from '../hooks/useOnline'

export function OfflineBanner() {
  const online = useOnline()

  if (online) return null

  return (
    <div className="offline-banner" role="status">
      <span>You're offline</span>
      <span className="offline-banner__detail">
        Lessons, rankings, quiz, and practice still work. Account sync needs a connection.
      </span>
    </div>
  )
}