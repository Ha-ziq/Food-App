# Decisions Log

Short records of each choice and why. Newest at the bottom. Format: **Decision** — Why (alternatives considered).

1. **Two separate apps in one repo (`backend/`, `frontend/`)** — Clear separation; each runs and is tested on its own. (Alt: React inside Rails via jsbundling — mixes concerns.)
2. **Rails in API-only mode** — We only serve JSON; skips views, cookies/session middleware and asset pipeline.
3. **PostgreSQL** — Already installed; production-grade; enforces constraints well. (Alt: SQLite — simpler but less realistic.)
4. **Serializers in separate files, using Alba** — One source of truth for JSON shape; whitelists fields so new/internal columns never leak; keeps controllers thin. Alba is actively maintained and fast. (Alt: inline `as_json` in controllers — duplicated across actions; ActiveModel::Serializers — largely unmaintained; Blueprinter / jsonapi-serializer — fine but not needed.)
5. **Namespaced, versioned API: `/api/v1`, `Api::V1::FoodsController`** — Lets us ship a breaking `v2` later without breaking existing clients; separates API controllers from anything else. Class is `Api` (not `API`) because Zeitwerk derives it from the `api/` folder.
6. **5 actions only (no `new`/`edit`)** — Those actions only render HTML forms; React renders the forms. Edit form uses `show` to prefill.
7. **JSON envelope `{ data }` / `{ errors: { field: [msgs] } }`** — Predictable for the frontend; field-keyed errors map straight onto form inputs.
8. **`price` as `decimal(10,2)`** — Exact money arithmetic (floats give 12.4999…). Serialized as a string to keep precision.
9. **`category` as a string limited to a fixed list** — Keeps v1 to one table. Possible later upgrade: `categories` table with `has_many`/`belongs_to`.
10. **Validation in DB and model** — DB constraints are the hard guarantee; model validations give readable messages.
11. **Minitest** — Ships with Rails, no extra setup. (Alt: RSpec.)
12. **Frontend: React + Vite, plain JavaScript** — Fast dev server, minimal config. (Alt: TypeScript — can add later.)
13. **User handles all git commits/pushes** — Claude never commits or pushes.
14. **Tailwind CSS for styling (frontend)** — Utility classes, no separate CSS files to maintain. Installed in Phase 4 via the official Vite plugin (`@tailwindcss/vite`, Tailwind v4).
15. **Lean `rails new` (`--skip-kamal --skip-thruster --skip-docker --skip-solid`)** — Deployment tooling and Solid Cache/Queue/Cable aren't needed for a learning CRUD app and add extra production databases/config. Can be added later.
16. **Case-insensitive unique name, enforced twice** — Model: `uniqueness: { case_sensitive: false }`; DB: unique index on `LOWER(name)`. Plus `normalizes :name` strips spaces. The index catches race conditions the model check can't.
17. **One error message per empty field** — `allow_nil`/`allow_blank` on numericality/inclusion so an empty field only says "can't be blank". Cleaner under form inputs.
18. **`available` validated with `inclusion: [true, false]`** — `presence` treats `false` as blank, so it can't be used on booleans.
19. **`image_processing` gem disabled** — Not used (no image uploads); libvips printed DLL warnings on Windows on every command.
20. **`Api::V1::BaseController`** — All v1 controllers inherit from it. Holds `rescue_from` (404, 400) and render helpers so every response has the same envelope and resource controllers stay short.
21. **`params.expect` (Rails 8) for strong params** — Stricter than `require(...).permit(...)`: rejects malformed shapes (e.g. `food` as a string) with 400 instead of a 500.
22. **`price` serialized with `format("%.2f")`** — Always `"12.50"`, never `"12.5"`; done in the serializer because it's presentation, not data.
23. **CORS origins from env `FRONTEND_ORIGINS`** — Default `http://localhost:5173`; production URL can be added without code changes. Only `/api/*` is opened.
24. **`index` sorted by name** — Predictable order for the UI (DB order isn't guaranteed).
25. **Rely on `wrap_parameters`, but frontend sends `{ food: {...} }`** — Explicit is clearer; flat bodies still work.
26. **API tests are integration tests (`ActionDispatch::IntegrationTest`) in `test/controllers/api/v1/`** — They go through the real router, middleware (CORS) and serializer, so they test the API exactly as React sees it. Folder mirrors the controller's namespace.
27. **Tests assert exact JSON keys** — Guards the serializer whitelist: if a column leaks (e.g. `created_at`), a test fails.
28. **Rule: every new endpoint or validation gets a test in the same phase.** Run `bin/rails test` before declaring a phase done.
29. **Vite 8 template (React 19, oxlint)** — Current `create-vite` default; oxlint replaces ESLint in the template and is much faster.
30. **React Router v7 in declarative mode (`<BrowserRouter>` + `<Routes>`)** — Simplest mode to learn; package is `react-router` (v7 merged `react-router-dom` into it).
31. **Tailwind v4 via `@tailwindcss/vite`** — No `tailwind.config.js`/PostCSS needed; one `@import "tailwindcss"` line. Class names must be written in full (no `bg-${color}-100`) so Tailwind can find them.
32. **Call the API directly with CORS, not a Vite proxy** — Exercises the CORS setup from Phase 2 and mirrors production (separate origins). Base URL from `VITE_API_URL`, default `http://localhost:3000/api/v1`. `strictPort: true` because CORS only allows :5173.
33. **All network code in `src/api/`** — Pages never call `fetch` directly; `client.js` handles JSON, the `{ data }` envelope and turns error responses into `ApiError` once.
34. **Small `useFetch` hook instead of a data library (TanStack Query, etc.)** — Enough for 5 endpoints and easier to understand. Loading state is derived (result belongs to the current `arg`?) rather than set inside the effect, which satisfies React's lint rules and avoids stale responses when the URL changes.
35. **Server is the source of truth for validation** — Form uses `noValidate` and shows Rails' 422 messages under each field; no duplicated rules in JS (except the category list for the dropdown).
36. **Inline two-step delete instead of `window.confirm()`** — Looks consistent, accessible, and doesn't block the page.
37. **Price displayed as USD via `Intl.NumberFormat`** — Change currency in `src/config.js` only.
38. **No frontend test runner yet** — Verified via lint, build, and API flow checks. Vitest + Testing Library is a candidate for Phase 5/later.
39. **Frontend rewritten to beginner-simple style (supersedes 33, 34, 36, 37 and the env-var part of 32)** — User found the first version (custom `useFetch` hook, `ApiError` class, many small components) too complex. Now: each page uses `useState` + `useEffect` + functions from `api/foods.js`; `createFood`/`updateFood` return Rails' JSON and the page checks `result.errors`; `window.confirm` for delete; price shown as `$` + the API string. API URL hardcoded in `api/foods.js` (no env var). Trade-off accepted: less error handling (e.g. server-down only handled on the list page).
40. **Redux Toolkit for frontend data (`createSlice` + `createAsyncThunk`, not RTK Query)** — User wanted to learn Redux. One `foods` slice holds `{ items, loading, error }`; five thunks (`fetchFoods`, `fetchFood`, `addFood`, `editFood`, `removeFood`) are the only code that calls `api/foods.js`. RTK Query would cache automatically but hides how Redux works, so plain thunks were chosen for learning. Only shared data goes in the store; form inputs, form errors and per-page `loading` stay in `useState`. Partly supersedes 39 (pages no longer call `api/foods.js` directly).
41. **Delete updates the store instead of reloading the list** — `removeFood` returns the `id`; the reducer filters it out of `items`. One request, no "Loading..." flash. No `pending` case on purpose, so the list stays on screen.
42. **Detail/Edit read the food from the store, and also fetch it** — Shows instantly when coming from the list; `fetchFood(id)` makes a refresh (empty store) work and keeps the copy fresh. `Number(id)` because URL params are strings and API ids are numbers.
43. **Validation errors via `rejectWithValue` + `.unwrap()`** — 422 errors arrive in the page's `catch`, same shape as before (`{ field: [msgs] }`). Network failure is caught in the thunk and turned into `{ base: ["Could not reach the server..."] }`, shown at the top of `FoodForm`, so the page never receives Redux's internal error object.
