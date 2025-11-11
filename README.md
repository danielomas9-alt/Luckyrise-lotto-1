LuckyRise prototype repository
==============================
What's included:
- backend/: Node + Express API with SQLite (endpoints: /api/entries, /api/winners, /api/testimonials)
- frontend/: React + Vite prototype that talks to the backend (default API: http://localhost:4000/api)

Quick start (requires Node.js >= 18):
1. Backend:
   cd backend
   npm install
   npm start
   This will create a SQLite database `data.sqlite` from schema.sql on first run.

2. Frontend:
   cd frontend
   npm install
   npm run dev
   Open http://localhost:5173 (Vite default). To point the frontend to the backend, set VITE_API_BASE in .env, e.g.:
     VITE_API_BASE=http://localhost:4000/api

Notes:
- This is a developer prototype. Do **not** use in production without legal review, CAPTCHA, authentication, rate-limiting, and secure hosting.
- Replace placeholder copy, assets, and refine consent flows before publishing.

