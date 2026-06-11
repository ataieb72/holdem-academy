import type { ProgressState } from './progress'

const API_BASE = '/api'

export interface AuthUser {
  token: string
  username: string
  email: string
}

const TOKEN_KEY = 'holdem-academy-token'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }))
    const detail = err.detail
    const message = Array.isArray(detail)
      ? detail.map((d: { msg?: string }) => d.msg).filter(Boolean).join(', ')
      : detail
    throw new Error(message ?? 'Request failed')
  }
  return res.json()
}

export async function register(email: string, username: string, password: string): Promise<AuthUser> {
  const data = await request<AuthUser>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, username, password }),
  })
  setToken(data.token)
  return data
}

export interface GoogleConfig {
  enabled: boolean
  client_id: string | null
}

export async function fetchGoogleConfig(): Promise<GoogleConfig> {
  return request<GoogleConfig>('/auth/google/config')
}

export async function loginWithGoogle(credential: string): Promise<AuthUser> {
  const data = await request<AuthUser>('/auth/google', {
    method: 'POST',
    body: JSON.stringify({ credential }),
  })
  setToken(data.token)
  return data
}

export async function login(email: string, password: string): Promise<AuthUser> {
  const data = await request<AuthUser>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  setToken(data.token)
  return data
}

export function logout(): void {
  setToken(null)
}

export async function fetchMe(): Promise<{ username: string; email: string } | null> {
  if (!getToken()) return null
  try {
    return await request('/auth/me')
  } catch {
    setToken(null)
    return null
  }
}

export async function fetchProgress(): Promise<ProgressState | null> {
  if (!getToken()) return null
  try {
    return await request<ProgressState>('/progress')
  } catch {
    return null
  }
}

export async function syncProgress(state: ProgressState): Promise<void> {
  if (!getToken()) return
  await request('/progress', {
    method: 'PUT',
    body: JSON.stringify(state),
  })
}