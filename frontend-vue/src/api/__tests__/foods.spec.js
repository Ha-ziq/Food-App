import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getFoods, getFood, createFood, updateFood, deleteFood } from '../foods.js'

const API_URL = 'http://localhost:3000/api/v1/foods'

// Builds a fake response, like the one fetch gives us
function fakeResponse(json, ok = true, status = 200) {
  return { ok, status, json: async () => json }
}

describe('api/foods', () => {
  // Replace the real fetch, so no request ever reaches Rails
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('getFoods returns the list inside data', async () => {
    fetch.mockResolvedValue(fakeResponse({ data: [{ id: 1, name: 'Daal' }] }))

    expect(await getFoods()).toEqual([{ id: 1, name: 'Daal' }])
    expect(fetch).toHaveBeenCalledWith(API_URL)
  })

  it('getFood returns one food', async () => {
    fetch.mockResolvedValue(fakeResponse({ data: { id: 1, name: 'Daal' } }))

    expect(await getFood(1)).toEqual({ id: 1, name: 'Daal' })
    expect(fetch).toHaveBeenCalledWith(`${API_URL}/1`)
  })

  it('getFood returns undefined when the food does not exist', async () => {
    fetch.mockResolvedValue(fakeResponse({ errors: { base: ['Food not found'] } }, false, 404))

    expect(await getFood(99)).toBeUndefined()
  })

  it('createFood sends a POST with the food', async () => {
    fetch.mockResolvedValue(fakeResponse({ data: { id: 1, name: 'Daal' } }))

    const result = await createFood({ name: 'Daal' })

    const [url, options] = fetch.mock.calls[0]
    expect(url).toBe(API_URL)
    expect(options.method).toBe('POST')
    expect(JSON.parse(options.body)).toEqual({ food: { name: 'Daal' } })
    expect(result).toEqual({ data: { id: 1, name: 'Daal' } })
  })

  it('updateFood sends a PATCH and returns validation errors', async () => {
    fetch.mockResolvedValue(fakeResponse({ errors: { name: ["can't be blank"] } }, false, 422))

    const result = await updateFood(1, { name: '' })

    const [url, options] = fetch.mock.calls[0]
    expect(url).toBe(`${API_URL}/1`)
    expect(options.method).toBe('PATCH')
    expect(JSON.parse(options.body)).toEqual({ food: { name: '' } })
    expect(result).toEqual({ errors: { name: ["can't be blank"] } })
  })

  it('deleteFood sends a DELETE', async () => {
    fetch.mockResolvedValue({ ok: true, status: 204 })

    await deleteFood(1)

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/1`, { method: 'DELETE' })
  })

  it('deleteFood throws when Rails answers with an error', async () => {
    fetch.mockResolvedValue({ ok: false, status: 404 })

    await expect(deleteFood(1)).rejects.toThrow('404')
  })
})
