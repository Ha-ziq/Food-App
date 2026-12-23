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

## Phase 4 — Frontend ✅ (2026-12-18)
- [x] Vite 8 + React 19 app in `frontend/` (demo files removed, oxlint kept)
- [x] Tailwind CSS 4.3 via `@tailwindcss/vite`
- [x] React Router 7: `/`, `/foods/new`, `/foods/:id`, `/foods/:id/edit`
- [x] All API calls in `src/api/foods.js` (plain fetch)
- [x] List, detail, new, edit pages; shared `FoodForm` showing Rails errors per field; delete with `window.confirm`
- [x] **Simplified to beginner style** (user request): removed `useFetch` hook, `ApiError`/client, config and extra components — 9 files, ~350 lines
- [x] Verified: `npm run lint` clean, `npm run build` ok, all routes served, each page's API flow (with browser Origin/CORS) incl. 422 → field errors
- [ ] **Manual click-through in a browser by the user** (Chrome extension wasn't connected for automated UI testing)

## Phase 4b — Redux Toolkit ✅ (2026-12-22)
- [x] Installed `@reduxjs/toolkit` 2.16 + `react-redux` 9.3
- [x] Steps 1–6 written by the user (guided): `store.js`, `foodsSlice.js` with `fetchFoods`, `<Provider>` in `main.jsx`, list page on `useSelector`/`useDispatch`
- [x] Steps 7–10 written by Claude (user asked): `removeFood`, `fetchFood`, `addFood`, `editFood` thunks; detail, new and edit pages converted; `errors.base` shown in `FoodForm`
- [x] Verified: `npm run lint` clean, `npm run build` ok; every thunk run against the live API in Node (list, 422 errors, create, update, fetch-one into empty store, not found, delete) + simulated server-down
- [ ] **Manual click-through in a browser by the user** (watch actions in Redux DevTools)

## Phase 5 — Polish ⬜
- [ ] Refine loading / error / empty states (skeletons, toasts after save/delete)
- [ ] Frontend tests (Vitest + Testing Library)
- [ ] Final docs pass

## Ideas for later
- `categories` table (has_many / belongs_to)
- Pagination, search/filter
- TypeScript on the frontend
