# Deploy to Render — Quick Checklist

1. Push repo to GitHub
2. [render.com](https://render.com) → **New Blueprint**
3. Select repo → Render applies `render.yaml`
4. Set `GOOGLE_CLIENT_ID` in Environment (optional)
5. Copy your URL: `https://holdem-academy-xxxx.onrender.com`
6. Update Google OAuth authorized origins with that URL

Done. The app serves frontend + API from one URL.