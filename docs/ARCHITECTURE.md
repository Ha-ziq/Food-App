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
1. **React page** (`FoodDetailPage`) dispatches the **thunk** `fetchFood(1)` (`src/foodsSlice.js`), which calls the **API client** (`src/api/foods.js`) → `fetch("http://localhost:3000/api/v1/foods/1")`.
2. **CORS** (`rack-cors`) checks the request comes from the allowed frontend origin.
3. **Router** (`config/routes.rb`) maps it via `namespace :api → namespace :v1 → resources :foods` to `Api::V1::FoodsController#show`.
4. **Controller** loads the record with the **model** (`Food.find`). It only deals with HTTP: params, status codes, choosing what to render.
5. **Serializer** (`FoodSerializer`) turns the record into a hash containing *only* whitelisted fields.
6. Controller renders `{ "data": { ... } }` with status 200 (via `render_data` in `BaseController`).
   - If `Food.find` fails, `BaseController`'s `rescue_from` returns `{ "errors": { "base": ["Food not found"] } }` with 404 — the action never runs.
7. The thunk dispatches `fetchFood/fulfilled`; the slice's reducer puts the food into `state.foods.items`; every component reading it with `useSelector` re-renders.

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
| Redux store | `frontend/src/store.js` | Creates the one store; registers the `foods` slice |
| Redux slice | `frontend/src/foodsSlice.js` | Thunks (call the API client) + reducers (update `state.foods`) |
| Pages/components | `frontend/src/pages/`, `frontend/src/components/` | UI and forms; pages `dispatch` thunks and read with `useSelector` |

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
main.jsx                 entry: <App/> inside <BrowserRouter> inside <Provider store={store}>
App.jsx                  <Header/> + <Routes> (URL → page)
index.css                @import "tailwindcss"
store.js                 configureStore({ reducer: { foods: foodsReducer } })
foodsSlice.js            state { items, loading, error } + thunks fetchFoods, fetchFood, addFood, editFood, removeFood
api/foods.js             getFoods, getFood, createFood, updateFood, deleteFood (plain fetch; only the slice calls these)
components/FoodForm.jsx  form used by New and Edit pages; shows Rails errors (incl. errors.base)
components/FoodCard.jsx  one food in the menu list (props: food, onDelete)
components/Header.jsx    top bar: logo + "Add Food" link
components/FieldError.jsx red error text for one form field (props: label, messages)
pages/FoodListPage.jsx   /
pages/FoodDetailPage.jsx /foods/:id
pages/NewFoodPage.jsx    /foods/new
pages/EditFoodPage.jsx   /foods/:id/edit
```

**Redux data flow:**
```
page ──dispatch(thunk)──▶ thunk (foodsSlice.js) ──▶ api/foods.js ──▶ Rails
                              │ dispatches pending / fulfilled / rejected
                              ▼
                         reducers (extraReducers) update state.foods
                              │
page ◀──useSelector────── store re-renders every component that reads the changed data
```

| What | Where it lives | Why |
|---|---|---|
| The list of foods (`items`), list `loading`/`error` | Redux store | Shared by all pages; e.g. detail page shows a food from the list instantly |
| Form field values | `useState` in `FoodForm` | Only the form uses them |
| Form errors | `useState` in New/Edit page | Only that page uses them |
| Detail/Edit `loading` flag | `useState` in the page | Only that page uses it |

**How a page loads data:** list page: `useEffect(() => { dispatch(fetchFoods()) }, [dispatch])` and reads `state.foods`. Detail/Edit: find the food with `useSelector(state => state.foods.items.find(item => item.id === Number(id)))` (shown instantly if already loaded) and also `dispatch(fetchFood(id))` so it works after a page refresh (empty store).
**How form errors work:** `addFood`/`editFood` thunks use `rejectWithValue(result.errors)` when Rails returns 422 (or `{ base: [...] }` if Rails can't be reached). The page does `await dispatch(addFood(food)).unwrap()` in `try/catch`: success → navigate; `catch (railsErrors)` → `setErrors` → `<FoodForm errors={errors}>` shows each under its field.

## Frontend routes → API calls
| React route | Page | API calls |
|---|---|---|
| `/` | Food list | `GET /foods`, `DELETE /foods/:id` |
| `/foods/new` | New food form | `POST /foods` |
| `/foods/:id` | Food detail | `GET /foods/:id` |
| `/foods/:id/edit` | Edit food form | `GET /foods/:id` (prefill), `PATCH /foods/:id` |

(All API paths are prefixed with `/api/v1`.)
