import * as api from './api'

const STORAGE_KEY = 'holdem-academy-progress'

export interface ProgressState {
  completedLessons: string[]
  completedScenarios: string[]
  quizBestScore: number
  quizAttempts: number
  quizLastScore: number
  simulatorRuns: number
}

const defaultState: ProgressState = {
  completedLessons: [],
  completedScenarios: [],
  quizBestScore: 0,
  quizAttempts: 0,
  quizLastScore: 0,
  simulatorRuns: 0,
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultState }
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return { ...defaultState }
  }
}

export function saveProgress(state: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  api.syncProgress(state).catch(() => {})
}

function update(mutator: (state: ProgressState) => void): ProgressState {
  const state = loadProgress()
  mutator(state)
  saveProgress(state)
  return state
}

export function markLessonComplete(lessonId: string): ProgressState {
  return update((state) => {
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId)
    }
  })
}

export function markScenarioComplete(scenarioId: string): ProgressState {
  return update((state) => {
    if (!state.completedScenarios.includes(scenarioId)) {
      state.completedScenarios.push(scenarioId)
    }
  })
}

export function recordQuizScore(score: number, total: number): ProgressState {
  const pct = Math.round((score / total) * 100)
  return update((state) => {
    state.quizAttempts += 1
    state.quizLastScore = pct
    state.quizBestScore = Math.max(state.quizBestScore, pct)
  })
}

export function recordSimulatorRun(): ProgressState {
  return update((state) => {
    state.simulatorRuns += 1
  })
}

export function mergeRemoteProgress(remote: Partial<ProgressState>): ProgressState {
  const local = loadProgress()
  const merged: ProgressState = {
    completedLessons: [...new Set([...local.completedLessons, ...(remote.completedLessons ?? [])])],
    completedScenarios: [...new Set([...local.completedScenarios, ...(remote.completedScenarios ?? [])])],
    quizBestScore: Math.max(local.quizBestScore, remote.quizBestScore ?? 0),
    quizAttempts: Math.max(local.quizAttempts, remote.quizAttempts ?? 0),
    quizLastScore: remote.quizLastScore ?? local.quizLastScore,
    simulatorRuns: Math.max(local.simulatorRuns, remote.simulatorRuns ?? 0),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
  return merged
}