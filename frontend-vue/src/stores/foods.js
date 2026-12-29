import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getFoods, deleteFood, getFood, updateFood, createFood } from '../api/foods.js'

export const useFoodsStore = defineStore('foods', () => {
  const foods = ref([])
  const loading = ref(true)
  const error = ref('')

  async function fetchFoods() {
    loading.value = true
    error.value = ''
    try {
      foods.value = await getFoods()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function removeFood(id) {
    await deleteFood(id) // if this throws, the next line doesn't run
    foods.value = foods.value.filter((food) => food.id !== Number(id))
  }

  // Look in the store first, and ask Rails only if it isn't there
  async function fetchFood(id) {
    const found = foods.value.find((food) => food.id === Number(id))
    if (found) return found
    return getFood(id)
  }

  // Save in Rails, then swap the old food for the new one in the list
  async function editFood(id, values) {
    const result = await updateFood(id, values)
    if (result.data) {
      foods.value = foods.value.map((food) => (food.id === result.data.id ? result.data : food))
    }
    return result
  }

  async function addFood(values) {
    const result = await createFood(values)
    if (result.data) {
      foods.value.push(result.data)
    }
    return result
  }

  return { foods, loading, error, fetchFoods, fetchFood, editFood, removeFood, addFood }
})
