# Developer Guide — Hold'em Academy

## Prerequisites

- Node.js 20+
- Python 3.11+
- npm

## Setup

```powershell
cd "C:\Users\ahmed\Desktop\poker-tutorial"
npm install
pip install -r backend/requirements.txt
```

## Development

**Option A — frontend only** (guest mode, no account sync):
```powershell
npm run dev
```

**Option B — full stack**:
```powershell
# Terminal 1
cd backend
python -m uvicorn main:app --reload --port 8000

# Terminal 2
npm run dev
```

Vite proxies `/api` to `http://127.0.0.1:8000`.

## Project Structure

```
poker-tutorial/
├── backend/          # FastAPI + SQLite
├── src/
│   ├── components/   # UI components
│   ├── data/         # Lessons, scenarios, quiz
│   ├── lib/          # Hand eval, progress, API
│   ├── pages/        # Route pages
│   └── types/        # TypeScript types
├── docs/             # Agent Smith documentation
├── .grok/            # AI workflow config
└── scripts/          # Bootstrap & start scripts
```

## Adding Content

- **Lessons**: `src/data/lessons.ts`
- **Scenarios**: `src/data/scenarios.ts` (set `category`)
- **Quiz questions**: `src/data/quiz.ts`
- **Simulator hands**: `src/data/simulatorHands.ts`