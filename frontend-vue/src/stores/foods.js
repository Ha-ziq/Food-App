import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getFoods, deleteFood } from '../api/foods.js'

export const useFoodsStore = defineStore('foods', () => {
  const foods = ref([])
  const loading = ref(true)
  const error = ref('')
  const deleteError = ref('')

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

  
  async function removeFoods(id) {
    await deleteFood(id) // if this throws, the next line doesn't run
    foods.value = foods.value.filter((food) => food.id !== Number(id))
  }
  return { foods, loading, error, deleteError, fetchFoods, removeFoods }
})
