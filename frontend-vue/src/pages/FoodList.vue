<script setup>
import { ref, onMounted } from 'vue'
import { getFoods, deleteFood } from '../api/foods.js'
import FoodCard from '../components/FoodCard.vue'

const foods = ref([])
const loading = ref(true)
const error = ref('')
const deleteError = ref('')

onMounted(async () => {
  try {
    foods.value = await getFoods()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

async function handleDelete(id) {
  if (!window.confirm('Are you sure you want to delete this food?')) return
  deleteError.value = ''
  try {
    await deleteFood(id)
    foods.value = foods.value.filter((food) => food.id !== id)
  } catch (err) {
    deleteError.value = err.message
  }
}
</script>

<template>
  <h1>Food List</h1>
  <RouterLink to="/foods/new">Add New Food</RouterLink>
  <p v-if="deleteError">Error deleting food: {{ deleteError }}</p>
  <p v-if="loading">Loading...</p>
  <p v-else-if="error">Error: {{ error }}</p>
  <ul v-else>
    <li v-for="food in foods" :key="food.id">
      <FoodCard :food="food" @delete-food="handleDelete" />
    </li>
  </ul>
</template>
