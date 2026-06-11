# Project Instructions for Hold'em Academy

## Session Start

At the beginning of every new session:

1. **Run the bootstrap script**:
   ```powershell
   .\scripts\session-bootstrap.ps1
   ```
2. **Read these documents** (in order):
   | Priority | Document | Why |
   |----------|----------|-----|
   | 1 | `docs/backlog/README.md` | Project status dashboard |
   | 2 | `docs/prd.md` | What to build |
   | 3 | `docs/technical-design.md` | How it works |
   | 4 | `docs/developer-guide.md` | Setup and contributing |

## Project Overview

Interactive Texas Hold'em tutorial web app. Teaches rules, hand rankings, strategy, blinds, tournament play, and ICM through lessons, animated showdown simulator, practice scenarios, quiz mode, and hand evaluator. FastAPI backend for user accounts and cloud progress sync. Solo developer.

## Working Style

- **Step-by-step**: Walk through each task incrementally
- **TDD where practical**: Hand evaluator and API endpoints should have tests
- **Pre-commit**: `npm run build` must pass before commits

## Build & Test Commands

### Frontend
```bash
cd poker-tutorial
npm install
npm run dev          # http://localhost:5173
npm run build
```

### Backend
```bash
pip install -r backend/requirements.txt
cd backend
python -m uvicorn main:app --reload --port 8000
```

### Full stack
```powershell
.\scripts\start.ps1
```

## Skill Reference

| Skill | Use When |
|-------|----------|
| `/onboard` | Project setup (done) |
| `/orchestrator` | What's next, backlog status |
| `/coding-standards` | Implementing features |
| `/product-writer` | PRD or design updates |
| `/review` | Before merge |
| `/audit` | Quality checkpoints |