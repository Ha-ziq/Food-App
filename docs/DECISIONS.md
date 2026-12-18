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
