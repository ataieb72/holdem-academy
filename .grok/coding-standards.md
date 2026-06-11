# Coding Standards — Hold'em Academy

## Stack

- **Frontend**: React 19, TypeScript, Vite, React Router
- **Backend**: FastAPI, SQLAlchemy, SQLite, JWT auth
- **Styling**: Plain CSS (casino felt theme), no CSS framework

## Frontend Conventions

- Pages in `src/pages/`, reusable UI in `src/components/`
- Static content in `src/data/`, logic in `src/lib/`
- Types in `src/types/poker.ts`
- Progress: localStorage first, sync to API when authenticated

## Backend Conventions

- Thin route handlers in `main.py`
- SQLAlchemy models in `models.py`
- Pydantic schemas for request/response validation
- JWT bearer auth for protected endpoints

## Git

- Focused commits per feature
- No drive-by refactors

## Security

- Never commit JWT_SECRET for production
- Passwords hashed with bcrypt
- CORS restricted to dev origins (expand for deploy)