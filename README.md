# Sudoku Web + API

Full-stack scaffold for offline-capable Sudoku web app with React/Vite frontend and Node.js/Express backend (MongoDB + Socket.io). Mobile app can plug into same API later.

## Stack
- Frontend: React + Vite, Zustand, React Query, Axios, IndexedDB queue, Socket.io client ready.
- Backend: Node + Express, TypeScript, Mongoose (MongoDB), JWT auth, Zod validation, Socket.io namespace `/sync`.

## Quick start
### Backend
1. `cd backend`
2. `cp .env.example .env` and update values (Mongo URI, JWT secret, allowed CORS origins). If no Mongo is running, the server will auto-fallback to an in-memory Mongo for dev (controlled by `USE_IN_MEMORY_DB`, on by default in the example).
3. Install deps: `npm install`
4. Run dev: `npm run dev` (API defaults to http://localhost:4000)

### Frontend
1. `cd frontend`
2. Install deps: `npm install`
3. Set API URL if needed: `echo "VITE_API_URL=http://localhost:4000/api" > .env`
4. Run dev: `npm run dev` (Vite defaults to http://localhost:5173)

## Key backend routes
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/puzzle/:level`, `GET /api/daily`
- `POST /api/progress`, `POST /api/complete`, `GET /api/progress/:puzzleId`
- `GET /api/leaderboard?period=all|daily|weekly`
- Health: `GET /api/health`

## Sync + offline flow
- Frontend saves moves to IndexedDB and tries immediate API calls; if offline, ops are queued and flushed when reconnected.
- Socket.io namespace `/sync` available; clients emit `joinPuzzle`, `progressPatch`, `completed` for real-time multi-device updates.

## Puzzle seeding
Pre-generate puzzles offline and insert into Mongo `puzzles` collection. Required fields: `level`, `difficulty` (easy|medium|hard|expert), `puzzleData` (9x9 numbers with zeros for blanks), `solution` (9x9).

## Scripts
- Backend: `npm run dev` (ts-node-dev), `npm run build`, `npm start` (runs compiled dist).
- Frontend: `npm run dev`, `npm run build`, `npm run preview`.

## Next steps
- Add puzzle generator/import script under `backend/src/jobs`.
- Harden validation + rate limiting; add Redis caching for leaderboards.
- Implement real cell locking/conflict rules in `SudokuGrid` and server-side validation nuances.
- Add service worker for background sync + asset caching.
- Wire mobile app to reuse the API and Socket.io namespace.
