import json
import os
from pathlib import Path
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

import auth
from database import Base, engine, get_db
from models import User, UserProgress
from migrate import run_migrations
from schemas import (
    AuthResponse,
    GoogleAuthRequest,
    GoogleConfigResponse,
    LoginRequest,
    ProgressPayload,
    RegisterRequest,
    UserResponse,
)

SERVE_STATIC = os.getenv("SERVE_STATIC", "false").lower() == "true"
STATIC_DIR = Path(os.getenv("STATIC_DIR", str(Path(__file__).resolve().parent.parent / "dist")))


def _cors_origins() -> list[str]:
    raw = os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:8080",
    )
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


app = FastAPI(title="Hold'em Academy API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer(auto_error=False)

Base.metadata.create_all(bind=engine)
run_migrations()

DEFAULT_PROGRESS = {
    "completedLessons": [],
    "completedScenarios": [],
    "quizBestScore": 0,
    "quizAttempts": 0,
    "quizLastScore": 0,
    "simulatorRuns": 0,
}


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(security)],
    db: Annotated[Session, Depends(get_db)],
) -> User:
    if not credentials:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

    email = auth.decode_token(credentials.credentials)
    if not email:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user


@app.get("/health")
@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/auth/register", response_model=AuthResponse)
def register(body: RegisterRequest, db: Annotated[Session, Depends(get_db)]):
    if db.query(User).filter(User.email == body.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    if db.query(User).filter(User.username == body.username).first():
        raise HTTPException(status_code=400, detail="Username already taken")

    user = User(
        email=body.email,
        username=body.username,
        hashed_password=auth.hash_password(body.password),
    )
    db.add(user)
    db.flush()

    progress = UserProgress(user_id=user.id, data_json=json.dumps(DEFAULT_PROGRESS))
    db.add(progress)
    db.commit()

    token = auth.create_access_token(user.email)
    return AuthResponse(token=token, username=user.username, email=user.email)


def _unique_username(db: Session, base: str) -> str:
    clean = "".join(c for c in base if c.isalnum() or c in "-_")[:28] or "player"
    candidate = clean
    n = 1
    while db.query(User).filter(User.username == candidate).first():
        candidate = f"{clean}{n}"
        n += 1
    return candidate


@app.get("/api/auth/google/config", response_model=GoogleConfigResponse)
def google_config():
    client_id = auth.GOOGLE_CLIENT_ID or None
    return GoogleConfigResponse(enabled=bool(client_id), client_id=client_id)


@app.post("/api/auth/google", response_model=AuthResponse)
def google_login(body: GoogleAuthRequest, db: Annotated[Session, Depends(get_db)]):
    try:
        idinfo = auth.verify_google_token(body.credential)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=401, detail="Invalid Google token") from exc

    email = idinfo.get("email")
    google_id = idinfo.get("sub")
    if not email or not google_id:
        raise HTTPException(status_code=400, detail="Google account missing email")

    user = db.query(User).filter(User.google_id == google_id).first()
    if not user:
        user = db.query(User).filter(User.email == email).first()
        if user:
            if user.auth_provider == "local" and user.hashed_password:
                raise HTTPException(
                    status_code=400,
                    detail="An account with this email already exists. Sign in with email/password.",
                )
            user.google_id = google_id
            user.auth_provider = "google"
        else:
            username = _unique_username(db, idinfo.get("name", email.split("@")[0]))
            user = User(
                email=email,
                username=username,
                hashed_password="",
                google_id=google_id,
                auth_provider="google",
            )
            db.add(user)
            db.flush()
            progress = UserProgress(user_id=user.id, data_json=json.dumps(DEFAULT_PROGRESS))
            db.add(progress)

    db.commit()
    token = auth.create_access_token(user.email)
    return AuthResponse(token=token, username=user.username, email=user.email)


@app.post("/api/auth/login", response_model=AuthResponse)
def login(body: LoginRequest, db: Annotated[Session, Depends(get_db)]):
    user = db.query(User).filter(User.email == body.email).first()
    if not user or not user.hashed_password:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    if not auth.verify_password(body.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = auth.create_access_token(user.email)
    return AuthResponse(token=token, username=user.username, email=user.email)


@app.get("/api/auth/me", response_model=UserResponse)
def me(user: Annotated[User, Depends(get_current_user)]):
    return UserResponse(username=user.username, email=user.email)


@app.get("/api/progress", response_model=ProgressPayload)
def get_progress(user: Annotated[User, Depends(get_current_user)], db: Annotated[Session, Depends(get_db)]):
    record = db.query(UserProgress).filter(UserProgress.user_id == user.id).first()
    if not record:
        return ProgressPayload()
    data = json.loads(record.data_json)
    return ProgressPayload(**{**DEFAULT_PROGRESS, **data})


@app.put("/api/progress", response_model=ProgressPayload)
def save_progress(
    body: ProgressPayload,
    user: Annotated[User, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    record = db.query(UserProgress).filter(UserProgress.user_id == user.id).first()
    if not record:
        record = UserProgress(user_id=user.id)
        db.add(record)

    record.data_json = body.model_dump_json()
    db.commit()
    return body


def _mount_static_frontend() -> None:
    if not SERVE_STATIC or not STATIC_DIR.exists():
        return

    assets_dir = STATIC_DIR / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/")
    async def spa_index() -> FileResponse:
        return FileResponse(STATIC_DIR / "index.html")

    @app.get("/{full_path:path}")
    async def spa_fallback(full_path: str) -> FileResponse:
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="Not found")
        candidate = STATIC_DIR / full_path
        if candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(STATIC_DIR / "index.html")


_mount_static_frontend()