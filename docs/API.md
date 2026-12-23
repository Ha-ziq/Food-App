# API Reference — v1

Base URL (dev): `http://localhost:3000/api/v1`
All requests and responses use `Content-Type: application/json`.

> Status: **implemented** (Phase 2). Code: `backend/app/controllers/api/v1/foods_controller.rb`, JSON shape: `backend/app/serializers/food_serializer.rb`. Update this file if anything changes.
>
> CORS: only origins in env `FRONTEND_ORIGINS` (default `http://localhost:5173`) may call `/api/*` from a browser.

## Response format

**Success**
```json
{ "data": { ... } }          // single record
{ "data": [ { ... }, ... ] } // list
```

**Errors**
```json
{ "errors": { "name": ["can't be blank"], "price": ["must be greater than 0"] } }
```
| Status | When |
|---|---|
| 404 Not Found | `:id` doesn't exist → `{ "errors": { "base": ["Food not found"] } }` |
| 422 Unprocessable Content | Validation failed → field-keyed errors as above |
| 400 Bad Request | Body has no food fields at all → `{ "errors": { "base": ["param is missing or the value is empty or invalid: food"] } }` |

## Food object
| Field | Type | Notes |
|---|---|---|
| id | integer | |
| name | string | required, unique |
| description | string | always `"hello"` in responses (the saved value is not returned) |
| price | string | decimal as string, e.g. `"12.50"` (keeps precision) |
| category | string | `Starter` \| `Main` \| `Dessert` \| `Drink` |
| available | boolean | default `true` |

## Endpoints

### List foods
`GET /foods` → **200** — sorted by `name` A→Z
```json
{ "data": [
  { "id": 1, "name": "Chicken Biryani", "description": "hello", "price": "12.50", "category": "Main", "available": true }
] }
```

### Get one food
`GET /foods/:id` → **200** `{ "data": { ...food } }` · **404** if not found

### Create food
`POST /foods`
```json
{ "food": { "name": "Gulab Jamun", "description": "Milk dumplings in syrup", "price": 4.0, "category": "Dessert", "available": true } }
```
→ **201** `{ "data": { ...food } }` · **422** on validation errors

### Update food
`PATCH /foods/:id` (also `PUT`) — send only fields to change
```json
{ "food": { "price": 13.0, "available": false } }
```
→ **200** `{ "data": { ...food } }` · **404** · **422**

### Delete food
`DELETE /foods/:id` → **204** (no body) · **404**

## Permitted params
`food: [:name, :description, :price, :category, :available]` — anything else (e.g. `id`, `created_at`) is silently ignored.

**The `food` wrapper key is recommended but optional:** Rails' `wrap_parameters` automatically wraps a flat JSON body (`{ "name": ..., "price": ... }`) into `food: {...}` using the model's column names. The frontend will always send the wrapped form for clarity.
