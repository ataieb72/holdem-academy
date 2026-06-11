# Hold'em Academy

An interactive Texas Hold'em poker tutorial. Learn rules, strategy, blinds, tournaments, and ICM through lessons, practice, quizzes, and an animated showdown simulator.

## Features

- **6 lessons** — rules through basic strategy
- **Showdown simulator** — heads-up + 3–6 player tables with side pots
- **Starting hand ranges** — interactive 13×13 matrix per position
- **12 practice scenarios** — general, blinds, tournament, ICM
- **Knowledge quiz** — 12 questions with scoring
- **Hand evaluator** — best 5-card hand from 5–7 cards
- **User accounts** — email/password or Google sign-in, cloud progress sync
- **Guest mode** — localStorage progress without signing in
- **PWA** — installable app with offline lesson access

## Quick Start

```powershell
cd "C:\Users\ahmed\Desktop\poker-tutorial"
npm install
pip install -r backend/requirements.txt

# Frontend only
npm run dev

# Full stack (two terminals)
cd backend; python -m uvicorn main:app --reload --port 8000
npm run dev
```

Open http://localhost:5173

### Google Sign-In (optional)

Copy `.env.example` to `.env` and set your Google OAuth Client ID from [Google Cloud Console](https://console.cloud.google.com/). Also set `GOOGLE_CLIENT_ID` when starting the backend.

## Deploy

### GitHub Pages (frontend + offline PWA)

```powershell
git remote set-url origin https://github.com/ataieb72/holdem-academy.git
git push -u origin main
```

Then enable **Pages → GitHub Actions** in repo settings.

**Live at:** https://ataieb72.github.io/holdem-academy/

### Render (full stack with accounts API)

[Render](https://render.com) → **New Blueprint** → connect `ataieb72/holdem-academy`

Full guide: [docs/deployment-guide.md](docs/deployment-guide.md)

Local production test:
```powershell
.\scripts\deploy-prod.ps1
```

## Agent Smith Workflow

This project uses the Agent Smith dev methodology. Start sessions with:

```powershell
.\scripts\session-bootstrap.ps1
```

See `docs/backlog/README.md` for status and `docs/prd.md` for the product vision.

## Tech Stack

- React 19 + TypeScript + Vite
- FastAPI + SQLite + JWT
- Plain CSS (casino theme)