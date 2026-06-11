import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import * as api from '../lib/api'

interface GoogleConfig {
  enabled: boolean
  client_id: string | null
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string
            callback: (response: { credential: string }) => void
          }) => void
          renderButton: (
            element: HTMLElement,
            config: { theme?: string; size?: string; width?: number },
          ) => void
        }
      }
    }
  }
}

export function GoogleSignIn() {
  const { loginWithGoogle } = useAuth()
  const containerRef = useRef<HTMLDivElement>(null)
  const [config, setConfig] = useState<GoogleConfig | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.fetchGoogleConfig().then(setConfig).catch(() => setConfig({ enabled: false, client_id: null }))
  }, [])

  useEffect(() => {
    if (!config?.enabled || !config.client_id || !containerRef.current) return

    const clientId = config.client_id

    function init() {
      if (!window.google || !containerRef.current) return
      containerRef.current.innerHTML = ''
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          setError('')
          try {
            await loginWithGoogle(response.credential)
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Google sign-in failed')
          }
        },
      })
      window.google.accounts.id.renderButton(containerRef.current, {
        theme: 'filled_black',
        size: 'large',
        width: 320,
      })
    }

    if (window.google) {
      init()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.onload = init
    document.body.appendChild(script)

    return () => {
      script.remove()
    }
  }, [config, loginWithGoogle])

  if (!config) return null

  if (!config.enabled) {
    return (
      <div className="google-signin-disabled">
        <p>Google sign-in requires <code>GOOGLE_CLIENT_ID</code> on the server and <code>VITE_GOOGLE_CLIENT_ID</code> in <code>.env</code>.</p>
      </div>
    )
  }

  return (
    <div className="google-signin">
      <div ref={containerRef} />
      {error && <p className="error-text">{error}</p>}
    </div>
  )
}