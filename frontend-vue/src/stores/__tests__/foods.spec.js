import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useFoodsStore } from '../foods.js'
import { getFoods, getFood, updateFood, deleteFood } from '../../api/foods.js'

vi.mock('../../api/foods.js')

const daal = { id: 1, name: 'Daal' }
const kheer = { id: 2, name: 'Kheer' }

describe('foods store', () => {
  let store

  // There is no component here, so we turn Pinia on ourselves.
  // Every spec gets a new store with two foods in it.
  beforeEach(() => {
    setActivePinia(createPinia())
    store = useFoodsStore()
    store.foods = [daal, kheer]
  })
  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('fetchFoods', () => {
    it('loads the foods', async () => {
      getFoods.mockResolvedValue([kheer])

      await store.fetchFoods()

      expect(store.foods).toEqual([kheer])
      expect(store.loading).toBe(false)
    })

    it('saves the error message, and clears it on the next try', async () => {
      getFoods.mockRejectedValue(new Error('Failed to fetch'))
      await store.fetchFoods()
      expect(store.error).toBe('Failed to fetch')
      expect(store.loading).toBe(false)

      getFoods.mockResolvedValue([daal])
      await store.fetchFoods()
      expect(store.error).toBe('')
    })
  })

  describe('fetchFood', () => {
    it('uses the food in the store without asking Rails', async () => {
      // '1' is a string, like an id from the URL
      expect(await store.fetchFood('1')).toEqual(daal)
      expect(getFood).not.toHaveBeenCalled()
    })

    it('asks Rails when the food is not in the store', async () => {
      getFood.mockResolvedValue({ id: 3, name: 'Chai' })

      expect(await store.fetchFood('3')).toEqual({ id: 3, name: 'Chai' })
      expect(getFood).toHaveBeenCalledWith('3')
    })
  })

  describe('editFood', () => {
    it('swaps the old food for the new one', async () => {
      updateFood.mockResolvedValue({ data: { id: 1, name: 'Daal Fry' } })

      await store.editFood('1', { name: 'Daal Fry' })

      expect(updateFood).toHaveBeenCalledWith('1', { name: 'Daal Fry' })
      expect(store.foods).toEqual([{ id: 1, name: 'Daal Fry' }, kheer])
    })

    it('returns validation errors and keeps the list as it was', async () => {
      updateFood.mockResolvedValue({ errors: { name: ["can't be blank"] } })

      const result = await store.editFood('1', { name: '' })

      expect(result.errors.name).toEqual(["can't be blank"])
      expect(store.foods).toEqual([daal, kheer])
    })
  })

  describe('removeFood', () => {
    it('removes the food from the list', async () => {
      deleteFood.mockResolvedValue()

      await store.removeFood('1')

      expect(store.foods).toEqual([kheer])
    })

    it('lets the error through and keeps the food when the delete fails', async () => {
      deleteFood.mockRejectedValue(new Error('HTTP status 500'))

      await expect(store.removeFood('1')).rejects.toThrow('HTTP status 500')
      expect(store.foods).toEqual([daal, kheer])
    })
  })
})
