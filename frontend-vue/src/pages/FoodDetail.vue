<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFood, deleteFood } from '../api/foods.js'

const route = useRoute()
const router = useRouter()
const food = ref(null)
const loading = ref(true)
const error = ref('')
const deleteError = ref('')
const id = route.params.id

onMounted(async () => {
  try {
    const data = await getFood(id)
    food.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

async function handleDelete() {
  if (!window.confirm('Are you sure you want to delete this food?')) return
  deleteError.value = ''
  try {
    await deleteFood(id)
    router.push('/')
  } catch (err) {
    deleteError.value = err.message
  }
}
</script>

<template>
  <div>
    <h1>Food Detail</h1>
    <RouterLink to="/">Back to Food List</RouterLink>
    <p v-if="deleteError">Error deleting food: {{ deleteError }}</p>
    <p v-if="loading">Loading...</p>
    <p v-else-if="error">Error: {{ error }}</p>
    <p v-else-if="!food">Food not found</p>
    <div v-else>
      <h2>{{ food.name }}</h2>
      <p>{{ food.description }}</p>
      <p>${{ food.price }}</p>
      <p>Category: {{ food.category }}</p>
      <p v-if="food.available">Available</p>
      <p v-else>Not Available</p>
      <button @click="handleDelete">Delete</button>
    <RouterLink :to="`/foods/${food.id}/edit`">Edit</RouterLink>
    </div>
  </div>
</template>
