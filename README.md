# The Colonnade Hotel London — Virtual Concierge

A React + Vite virtual concierge for The Colonnade Hotel (Little Venice, London), powered by Gemini 2.5 Flash through a serverless Netlify Function so the API key never leaks to the browser.

## Local development

```bash
npm install
echo 'GEMINI_API_KEY="your-key-here"' > .env.local
npm run dev
```

App runs on http://localhost:3000. The Vite dev server proxies `/api/gemini` to the same handler used by the Netlify Function in production, so behavior matches locally.

## Deploy to Netlify

1. Push this repo to GitHub.
2. New site → import from GitHub. Netlify reads `netlify.toml` automatically:
   - Build: `npm run build`
   - Publish: `dist`
   - Functions: `netlify/functions`
3. In **Site configuration → Environment variables**, add `GEMINI_API_KEY` (server-side; not exposed in the bundle).
4. Deploy. The chat will call `/api/gemini`, which Netlify rewrites to the function.

## Architecture

- `src/` — React app (Vite + Tailwind v4 + motion).
- `netlify/functions/gemini.ts` — serverless proxy to Gemini. Reads `GEMINI_API_KEY` from server env.
- `netlify/lib/concierge.ts` — shared Gemini client + system prompt (used by the function and by the local Vite middleware).
- `vite.config.ts` — declares a dev-only middleware that emulates `/api/gemini` against the same handler.

## Firestore (optional)

`src/services/dbService.ts` persists chat sessions to Firestore. The configured Firebase project currently has Anonymous Auth disabled, so writes fail silently — the chat still works without persistence. To enable: turn on Anonymous Auth in Firebase Console and relax `firestore.rules`.
