# F11 — Google OAuth

**Status**: ✅ Done

## Delivered

- `POST /api/auth/google` — verify Google ID token, create/link user
- `GET /api/auth/google/config` — client ID for frontend
- Google Sign-In button on Account page
- Links Google account to existing email when safe
- Configure via `GOOGLE_CLIENT_ID` + `VITE_GOOGLE_CLIENT_ID`

## Setup

1. Create OAuth 2.0 Client in [Google Cloud Console](https://console.cloud.google.com/)
2. Add authorized origin: `http://localhost:5173`
3. Copy Client ID to `.env` (see `.env.example`)