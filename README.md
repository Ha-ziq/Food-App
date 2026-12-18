# Food_APP

A simple CRUD app for managing food items. A **Rails 8 API** serves JSON (via serializers) to a **React** frontend.

```
Food_APP/
├── backend/    Rails API-only app  → http://localhost:3000/api/v1
├── frontend/   React + Vite app    → http://localhost:5173
└── docs/       Architecture, API reference, decisions, progress
```

## Prerequisites
- Ruby 4.0+ and Rails 8.1+
- PostgreSQL (running locally)
- Node 22+ and npm

## Getting started
> The `backend/` and `frontend/` apps are created in Phases 1 and 4. These steps work once those phases are done.

```bash
# 1. Backend
cd backend
bundle install
bin/rails db:prepare      # creates the database, runs migrations, loads seed data
bin/rails server          # http://localhost:3000

# 2. Frontend (in a second terminal)
cd frontend
npm install
npm run dev               # http://localhost:5173
```

> **Windows / PowerShell:** run Rails commands as `ruby bin/rails ...` (e.g. `ruby bin/rails server`).
> Database login is taken from `PGUSER` / `PGPASSWORD` env vars or `%APPDATA%\postgresql\pgpass.conf`.

## Running tests
```bash
cd backend && bin/rails test
```

## Documentation
| File | What's in it |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How a request flows from React to the database and back |
| [docs/API.md](docs/API.md) | Every endpoint, with example requests and responses |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Why each technical choice was made |
| [docs/PROGRESS.md](docs/PROGRESS.md) | Build phases and current status |
