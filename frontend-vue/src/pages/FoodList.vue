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
  <div class="mb-6">
    <h1 class="text-3xl font-bold tracking-tight text-stone-900">Menu</h1>
    <p v-if="!loading && !error" class="mt-1 text-sm text-stone-500">
      {{ foods.length }} {{ foods.length === 1 ? 'dish' : 'dishes' }}
    </p>
  </div>

  <p
    v-if="deleteError"
    class="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
  >
    Could not delete: {{ deleteError }}
  </p>

  <!-- Grey placeholder cards while loading -->
  <ul v-if="loading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="n in 6" :key="n" class="h-48 animate-pulse rounded-2xl bg-stone-200/70"></li>
  </ul>
  <p
    v-else-if="error"
    class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
  >
    Could not load the menu: {{ error }}. Is Rails running?
  </p>
  <div
    v-else-if="foods.length === 0"
    class="rounded-2xl border-2 border-dashed border-stone-300 p-12 text-center"
  >
    <p class="text-stone-600">No dishes yet.</p>
    <RouterLink
      to="/foods/new"
      class="mt-4 inline-block rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
    >
      Add the first one
    </RouterLink>
  </div>
  <ul v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="food in foods" :key="food.id">
      <FoodCard :food="food" @delete-food="handleDelete" />
    </li>
  </ul>
</template>
