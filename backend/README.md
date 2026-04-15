# Online Voting Backend

## Setup

1. Copy environment file:
   - `cp .env.example .env` (PowerShell: `Copy-Item .env.example .env`)
2. Install dependencies:
   - `npm install`
3. Ensure PostgreSQL is running and `DATABASE_URL` credentials in `.env` are valid.
4. Start dev server:
   - `npm run dev`

## Automatic bootstrap on startup

- On server start, backend automatically:
  - connects to PostgreSQL using `DATABASE_URL`
  - creates database `online_voting` if it does not exist
  - runs `../database/schema.sql` to create/update schema
- Startup stops immediately if PostgreSQL connection fails.
- Console logs include:
  - `Database Connected Successfully`
  - `Schema Loaded`

## Health check

- `GET /health` returns server and database status.

## Optional manual schema bootstrap

- `npm run db:bootstrap`

## Optional admin seed

- `node src/scripts/seedAdmin.js`

Default admin credentials:
- Username: `admin`
- Password: `admin123`
