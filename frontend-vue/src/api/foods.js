// All calls to the Rails API are in this file.
const API_URL = 'http://localhost:3000/api/v1/foods'

// GET all foods
export async function getFoods() {
  const response = await fetch(API_URL)
  const json = await response.json()
  return json.data
}

// GET one food (returns undefined if it doesn't exist)
export async function getFood(id) {
  const response = await fetch(`${API_URL}/${id}`)
  const json = await response.json()
  return json.data
}

// POST a new food
// Returns { data: {...} } if saved, or { errors: {...} } if invalid
export async function createFood(food) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ food: food }),
  })
  return response.json()
}

// PATCH an existing food
// Returns { data: {...} } if saved, or { errors: {...} } if invalid
export async function updateFood(id, food) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ food: food }),
  })
  return response.json()
}

// DELETE a food
export async function deleteFood(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  if (!response.ok) {
    throw new Error(`Failed to delete food with id ${id} (HTTP status ${response.status})`)
  }
}
