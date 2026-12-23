# CLAUDE.md — Food_APP

Read this first in every session. Keep it short and current.

## What this is
A simple CRUD app for managing food items (dishes).
- `backend/`  — Rails 8.1 **API-only** app (JSON only, no views). Runs on http://localhost:3000
- `frontend/` — React (Vite, plain JavaScript, Tailwind CSS). Runs on http://localhost:5173
- `docs/`     — Project documentation (see below)

## Stack (versions on dev machine)
Ruby 4.0.10 · Rails 8.1.4.1 · PostgreSQL 19 · Minitest · Alba (serializers) · rack-cors
Node 22 / npm 10 · Vite 8 · React 19 · React Router 7 (`react-router` pkg) · Tailwind CSS 4 (`@tailwindcss/vite`) · oxlint

Dev machine is **Windows**. DB login comes from env `PGUSER=postgres` + `%APPDATA%\postgresql\pgpass.conf` (nothing secret in `database.yml`). Databases: `food_app_development`, `food_app_test`.

## Current status
See `docs/PROGRESS.md` for the phase checklist. **Update it at the end of every phase.**

## Rules / conventions (must follow)
1. **Git: never commit or push.** The user makes all commits and pushes themselves. `git init` / `git status` / `git diff` are fine.
2. **Docs move with code.** Any change to schema, routes, JSON shape or a decision updates the matching doc in the same step.
3. **Stop after each phase** so the user can review before continuing. End every phase with a **learning explanation**: what was done, how it was done, which gems were used and why, and a short walkthrough of the key code.
4. **API is namespaced and versioned:** routes under `/api/v1`, controllers in `app/controllers/api/v1/`, classes `Api::V1::...` (note `Api`, not `API` — Zeitwerk inflection).
5. **Only 5 actions** per resource: index, show, create, update, destroy. No `new`/`edit` — forms live in React.
6. **Serialization in separate files:** `app/serializers/<model>_serializer.rb` using Alba. Controllers call the serializer; never `render json: record` directly (it leaks every column).
   API controllers inherit `Api::V1::BaseController` and use its `render_data` / `render_validation_errors`; 404/400 are handled there by `rescue_from`.
   CORS origins come from env `FRONTEND_ORIGINS` (default `http://localhost:5173`).
7. **JSON envelope:** success → `{ "data": ... }`; validation errors → `{ "errors": { "field": ["msg"] } }` with status 422; not found → `{ "errors": { "base": ["Food not found"] } }` with 404.
8. Validate in **both** the DB (constraints) and the model (friendly messages).
9. Money is `decimal(10,2)`, never float.
10. **Tests:** model tests in `test/models/`, API request tests in `test/controllers/api/v1/` (`ActionDispatch::IntegrationTest`). Any new endpoint/validation/field gets tests; `bin/rails test` must be green before a phase is done.
11. **Frontend must stay beginner-simple** (user's explicit request): only `useState`, `useEffect`, `fetch`, React Router — plus **Redux Toolkit** (`createSlice` + `createAsyncThunk`, no RTK Query) — all 4 pages use the `foods` slice (`src/foodsSlice.js`, store in `src/store.js`). Only shared data goes in the store; form values/errors and per-page `loading` stay in `useState`.
   **Redux work is user-implemented:** Claude guides one step at a time (what to do, how, why, what problem it solves) and waits for the user to finish each step. Don't write the Redux code for them unless asked; reviewing their code is fine.
   Otherwise: no custom hooks, error classes, context, or helper/utility files. All fetch calls in `frontend/src/api/foods.js`, and only the slice's thunks call them (pages never import `api/foods.js`). Tailwind classes kept simple. `window.confirm` for delete is fine. Category `<option>`s in `FoodForm.jsx` must match `Food::CATEGORIES`.

## Common commands
```bash
# backend
cd backend && bin/rails server            # start API on :3000
cd backend && bin/rails db:prepare        # create + migrate (+ seed on first create)
cd backend && bin/rails test              # run tests
cd backend && bin/rails routes -g food    # list food routes

# frontend
cd frontend && npm run dev                # start React on :5173
cd frontend && npm run lint               # oxlint
cd frontend && npm run build              # production build (catches compile errors)
```
(Commands become valid as each phase is completed.)
**PowerShell:** `bin/rails` can't be run directly — use `ruby bin/rails ...` (Git Bash works with either).

## Docs map
- `docs/ARCHITECTURE.md` — request flow & where code lives
- `docs/API.md`          — endpoints, request/response examples, error format
- `docs/DECISIONS.md`    — why we chose what we chose
- `docs/PROGRESS.md`     — phase checklist / what's next
