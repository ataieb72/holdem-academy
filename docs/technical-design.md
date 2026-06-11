# Technical Design — Hold'em Academy

## Architecture

```
Browser (React SPA)
    │
    ├── localStorage (guest progress)
    │
    └── /api/* ──► FastAPI (port 8000)
                      │
                      └── SQLite (data/app.db)
```

## Frontend Routes

| Path | Page |
|------|------|
| `/` | Home dashboard |
| `/lessons` | Lesson list |
| `/lessons/:id` | Lesson detail |
| `/simulator` | Animated showdown |
| `/practice` | Scenario trainer (filterable) |
| `/quiz` | Knowledge quiz |
| `/rankings` | Hand rankings |
| `/evaluator` | 7-card hand evaluator |
| `/account` | Auth + progress |

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Get JWT |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/progress` | Yes | Fetch progress |
| PUT | `/api/progress` | Yes | Save progress |

## Hand Evaluation

`src/lib/handEvaluator.ts` — evaluates best 5-card hand from 5–7 cards using combination enumeration and category scoring.

## Progress Model

```typescript
{
  completedLessons: string[]
  completedScenarios: string[]
  quizBestScore: number
  quizAttempts: number
  quizLastScore: number
  simulatorRuns: number
}
```