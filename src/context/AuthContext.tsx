import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import * as api from '../lib/api'
import { mergeRemoteProgress } from '../lib/progress'

interface AuthState {
  username: string
  email: string
}

interface AuthContextValue {
  user: AuthState | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, username: string, password: string) => Promise<void>
  loginWithGoogle: (credential: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthState | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function init() {
      const me = await api.fetchMe()
      if (me) {
        setUser(me)
        const remote = await api.fetchProgress()
        if (remote) mergeRemoteProgress(remote)
      }
      setLoading(false)
    }
    init()
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.login(email, password)
    setUser({ username: data.username, email: data.email })
    const remote = await api.fetchProgress()
    if (remote) mergeRemoteProgress(remote)
  }, [])

  const register = useCallback(async (email: string, username: string, password: string) => {
    const data = await api.register(email, username, password)
    setUser({ username: data.username, email: data.email })
  }, [])

  const loginWithGoogle = useCallback(async (credential: string) => {
    const data = await api.loginWithGoogle(credential)
    setUser({ username: data.username, email: data.email })
    const remote = await api.fetchProgress()
    if (remote) mergeRemoteProgress(remote)
  }, [])

  const logout = useCallback(() => {
    api.logout()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}