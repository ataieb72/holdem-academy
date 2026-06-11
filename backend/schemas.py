from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=32)
    password: str = Field(min_length=6, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class AuthResponse(BaseModel):
    token: str
    username: str
    email: str


class UserResponse(BaseModel):
    username: str
    email: str


class GoogleAuthRequest(BaseModel):
    credential: str


class GoogleConfigResponse(BaseModel):
    enabled: bool
    client_id: str | None = None


class ProgressPayload(BaseModel):
    completedLessons: list[str] = []
    completedScenarios: list[str] = []
    quizBestScore: int = 0
    quizAttempts: int = 0
    quizLastScore: int = 0
    simulatorRuns: int = 0