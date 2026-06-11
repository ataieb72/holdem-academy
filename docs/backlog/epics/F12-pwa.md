# F12 — PWA / Offline Lessons

**Status**: ✅ Done

## Delivered

- `vite-plugin-pwa` with service worker (auto-update)
- Web app manifest — installable on mobile/desktop
- Precaches app shell (JS, CSS, HTML) so lessons/rankings/quiz work offline
- Runtime caching for Google Fonts and API (network-first)
- Offline banner when connection drops
- Install prompt (Add to Home Screen)
- Custom poker-themed `pwa-icon.svg`

## Offline-capable features

- All 6 lessons (bundled in app)
- Hand rankings, quiz, practice scenarios, ranges
- Simulator, hand evaluator
- Local progress (localStorage)

## Requires network

- Account sign-in / Google OAuth
- Cloud progress sync