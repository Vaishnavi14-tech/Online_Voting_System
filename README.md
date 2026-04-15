# Online Voting System

A full-stack online voting platform with role-based authentication, election management, secure voting, and visual result analytics.

## Tech Stack

- Frontend: React + Tailwind CSS + Recharts
- Backend: Node.js + Express.js
- Database: PostgreSQL

## Project Structure

```text
Online_Voting_System/
  backend/
    src/
      config/
      controllers/
      middleware/
      routes/
      scripts/
      validators/
      app.js
      server.js
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      context/
      pages/
      App.jsx
      main.jsx
      index.css
    .env.example
    package.json
    tailwind.config.js
    postcss.config.js
    vite.config.js
  database/
    schema.sql
```

## Database Setup

1. Ensure PostgreSQL is installed and running.
2. Set backend `DATABASE_URL` in `backend/.env` with valid credentials.

Database and schema are auto-bootstrapped by backend on startup.

## Backend Setup

1. Open terminal in `backend`.
2. Install dependencies:
   - `npm install`
3. Copy env file:
   - `Copy-Item .env.example .env`
4. Start backend:
   - `npm run dev`
   - Backend auto-creates database (if missing) and auto-loads schema from `database/schema.sql`.
5. Optional admin seed:
   - `node src/scripts/seedAdmin.js`

## Frontend Setup

1. Open terminal in `frontend`.
2. Install dependencies:
   - `npm install`
3. Copy env file:
   - `Copy-Item .env.example .env`
4. Start frontend:
   - `npm run dev`

## Key API Endpoints

- `GET /health`

- `POST /auth/register`
- `POST /auth/login`
- `GET /elections`
- `GET /elections/:election_id/candidates`
- `POST /vote`
- `GET /vote/status/:election_id`
- `GET /results/:election_id`
- `POST /admin/elections`
- `POST /admin/parties`
- `POST /admin/positions`
- `POST /admin/candidates`

## Default Seed Admin

- Username: `admin`
- Password: `admin123`
