# Progress

Update at the end of every phase. ✅ done · 🔄 in progress · ⬜ not started

## Phase 0 — Setup ✅ (2026-12-18)
- [x] `git init` (branch `main`) — no commits; user commits/pushes
- [x] Root `.gitignore`
- [x] `CLAUDE.md`, `README.md`
- [x] `docs/` — ARCHITECTURE, API, DECISIONS, PROGRESS

## Phase 1 — Backend model ✅ (2026-12-18)
- [x] `rails new backend --api -d postgresql --skip-git --skip-kamal --skip-thruster --skip-docker --skip-solid`
- [x] `backend/.gitignore` added by hand (`--skip-git` skips it) — ignores `config/master.key`, logs, tmp
- [x] DBs renamed to `food_app_development` / `food_app_test` / `food_app_production`
- [x] `image_processing` gem disabled (unused; libvips DLL warnings on Windows)
- [x] Removed generated `backend/.github/` (GitHub only runs workflows from the repo root)
- [x] Migration for `foods` (NOT NULL constraints, `decimal(10,2)`, unique index on `LOWER(name)`)
- [x] `Food` model: validations, `normalizes :name` (strip), `Food::CATEGORIES`
- [x] `db/seeds.rb` — 8 sample foods, idempotent
- [x] Test fixtures `test/fixtures/foods.yml` (biryani, lassi)
- [x] Verified: migrate, seed (x2, no duplicates), validation messages, DB unique index, test suite boots

## Phase 2 — Serializers & controller ✅ (2026-12-18)
- [x] Gems: `alba` 4.0, `rack-cors` 3.0 (+ `config/initializers/alba.rb`)
- [x] `app/serializers/food_serializer.rb`
- [x] Routes: `namespace :api / :v1 / resources :foods, only: [5 actions]`
- [x] `Api::V1::FoodsController` (5 actions, `params.expect`)
- [x] `Api::V1::BaseController` — 404 / 400 via `rescue_from`, 422 helper, `{ data }` helper
- [x] CORS for `/api/*` from `FRONTEND_ORIGINS` (default `http://localhost:5173`)
- [x] Verified with curl: all 5 actions, 404/422/400, extra params ignored, CORS allow + deny; rubocop clean

## Phase 3 — Backend tests ✅ (2026-12-18)
- [x] Model tests — `test/models/food_test.rb` (16 tests: validations, normalization, rounding, DB constraints)
- [x] Request tests — `test/controllers/api/v1/foods_controller_test.rb` (17 tests: all 5 actions, 404/422/400, permitted params, exact JSON keys, CORS)
- [x] 33 runs, 89 assertions, 0 failures; rubocop clean
- [x] Mutation check: leaking `created_at` and permitting `:id` both make tests fail

## Phase 4 — Frontend ⬜
- [ ] Vite + React app in `frontend/`
- [ ] Tailwind CSS v4 via `@tailwindcss/vite` plugin
- [ ] React Router: `/`, `/foods/new`, `/foods/:id`, `/foods/:id/edit`
- [ ] API client `src/api/foods.js`
- [ ] List, detail, create/edit form (shows server errors per field), delete with confirm

## Phase 5 — Polish ⬜
- [ ] Loading / error / empty states
- [ ] Final docs pass

## Ideas for later
- `categories` table (has_many / belongs_to)
- Pagination, search/filter
- TypeScript on the frontend
