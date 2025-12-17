# Aurora Calm — Meditation App (Expo + Express + MongoDB)

Full-stack meditation experience with theming, glassmorphism, audio player, JWT auth, and AI meditation coach.

## Requirements
- Node.js 18+
- MongoDB running locally or in the cloud
- Expo Go on your mobile device (or iOS/Android emulator)

## Backend (Express)
1. `cd backend`
2. `cp env.example .env` and set `MONGO_URI`, `JWT_SECRET`, `OPENAI_API_KEY` (optional for live coach).
3. Install: `npm install`
4. Run dev server: `npm run dev` (defaults to port 4000).

## Frontend (Expo)
1. `cd frontend`
2. Install: `npm install`
3. Update `src/services/api.js` `BASE_URL` to your machine's LAN IP if testing on a device (e.g., `http://192.168.1.10:4000/api`).
4. Start: `npm start` (or `npx expo start`). Scan the QR with Expo Go.

## Features
- JWT login/signup, theme preference persisted server-side.
- Welcome with nature/light/dark theme pick and glass cards.
- Session catalog seeded automatically (nature, light, dark mood sessions).
- Expo AV audio player with timer + seek.
- Futuristic gradients + glassmorphism via `expo-blur` and `LinearGradient`.
- Chatbot coach backed by OpenAI (falls back to local guidance if no key).

## Notes
- Audio uses royalty-free demo URLs; replace with your own streams if desired.
- To persist theme on the backend, PATCH `/api/auth/theme` with `{ theme }` using the stored token.
- If using a device, ensure the backend is reachable over LAN and not `localhost`.

