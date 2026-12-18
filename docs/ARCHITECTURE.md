# Architecture

## Overview
Two separate apps that talk only through HTTP + JSON.

```
┌──────────────────────┐   fetch (JSON)    ┌───────────────────────────┐      ┌────────────┐
│ React (Vite) :5173   │ ────────────────▶ │ Rails API :3000           │ ───▶ │ PostgreSQL │
│ pages → api client   │ ◀──────────────── │ route → controller →      │ ◀─── │  foods     │
└──────────────────────┘   { data } /      │ model → serializer        │      └────────────┘
                           { errors }      └───────────────────────────┘
```

## Request flow (example: `GET /api/v1/foods/1`)
1. **React page** (`FoodDetail`) calls the **API client** (`src/api/foods.js`) → `fetch("http://localhost:3000/api/v1/foods/1")`.
2. **CORS** (`rack-cors`) checks the request comes from the allowed frontend origin.
3. **Router** (`config/routes.rb`) maps it via `namespace :api → namespace :v1 → resources :foods` to `Api::V1::FoodsController#show`.
4. **Controller** loads the record with the **model** (`Food.find`). It only deals with HTTP: params, status codes, choosing what to render.
5. **Serializer** (`FoodSerializer`) turns the record into a hash containing *only* whitelisted fields.
6. Controller renders `{ "data": { ... } }` with status 200 (via `render_data` in `BaseController`).
   - If `Food.find` fails, `BaseController`'s `rescue_from` returns `{ "errors": { "base": ["Food not found"] } }` with 404 — the action never runs.
7. React stores the data in state and re-renders.

## Responsibilities (one job per layer)
| Layer | File(s) | Job |
|---|---|---|
| Model | `backend/app/models/food.rb` | Data + validation rules |
| Base API controller | `backend/app/controllers/api/v1/base_controller.rb` | Shared: `render_data`, `render_validation_errors`, `rescue_from` for 404/400 |
| Controller | `backend/app/controllers/api/v1/foods_controller.rb` | HTTP: read params, call model, pick status, render |
| CORS | `backend/config/initializers/cors.rb` | Which browser origins may call `/api/*` |
| Serializer | `backend/app/serializers/food_serializer.rb` | Decide the JSON shape sent to clients |
| Routes | `backend/config/routes.rb` | Map URLs to controller actions |
| Model tests | `backend/test/models/food_test.rb` | Validations + DB constraints |
| Request tests | `backend/test/controllers/api/v1/foods_controller_test.rb` | Every endpoint, status code and JSON shape |
| API client | `frontend/src/api/` | All `fetch` calls in one place |
| Pages/components | `frontend/src/pages/`, `frontend/src/components/` | UI and forms |

## Data model

### `foods`
| Column | Type | Null | Default | Notes |
|---|---|---|---|---|
| id | bigint | no | auto | PK |
| name | string | no | | max 100 chars; spaces stripped; unique, case-insensitive (index on `LOWER(name)`) |
| description | text | yes | | |
| price | decimal(10,2) | no | | must be > 0; extra decimals are rounded (5.555 → 5.56) |
| category | string | no | | one of `Food::CATEGORIES` = `Starter`, `Main`, `Dessert`, `Drink` |
| available | boolean | no | `true` | |
| created_at / updated_at | datetime | no | auto | not exposed in JSON |

## Frontend structure (`frontend/src/`) — kept beginner-simple on purpose
```
main.jsx                 entry: <App/> inside <BrowserRouter>
App.jsx                  header + <Routes> (URL → page)
index.css                @import "tailwindcss"
api/foods.js             getFoods, getFood, createFood, updateFood, deleteFood (plain fetch)
components/FoodForm.jsx  form used by New and Edit pages; shows Rails errors
pages/FoodListPage.jsx   /
pages/FoodDetailPage.jsx /foods/:id
pages/NewFoodPage.jsx    /foods/new
pages/EditFoodPage.jsx   /foods/:id/edit
```

**How a page loads data:** `useState` for the data + `loading`, and `useEffect(() => { getFood(id).then(...) }, [id])`.
**How form errors work:** `createFood`/`updateFood` return the Rails JSON. If it has `errors`, the page stores them in state and passes them to `<FoodForm errors={errors}>`, which shows each one under its field. Otherwise the page navigates.

## Frontend routes → API calls
| React route | Page | API calls |
|---|---|---|
| `/` | Food list | `GET /foods`, `DELETE /foods/:id` |
| `/foods/new` | New food form | `POST /foods` |
| `/foods/:id` | Food detail | `GET /foods/:id` |
| `/foods/:id/edit` | Edit food form | `GET /foods/:id` (prefill), `PATCH /foods/:id` |

(All API paths are prefixed with `/api/v1`.)
