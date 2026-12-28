<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { getFoods, deleteFood } from '../api/foods.js'
import FoodCard from '../components/FoodCard.vue'

const foods = ref([])
const loading = ref(true)
const error = ref('')
const deleteError = ref('')
const search = ref('')
const categoryFilter = ref('')
const sortBy = ref('name')
const page = ref(1)
const perPage = 6

onMounted(async () => {
  try {
    foods.value = await getFoods()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

const shownFoods = computed(() => {
  const filtered = foods.value.filter((food) =>
    food.name.toLowerCase().includes(search.value.toLowerCase()) && (categoryFilter.value === '' || food.category === categoryFilter.value)
  )
 filtered.sort((a, b) => {
    if (sortBy.value === 'name') {
      return a.name.localeCompare(b.name)
    } else if (sortBy.value === 'price low to high') {
      return a.price - b.price
    }else if (sortBy.value === 'price high to low') {
      return b.price - a.price
    }
    return 0
  })
  return filtered
})

const totalPages = computed(() => Math.ceil(shownFoods.value.length / perPage))

const pagedFoods = computed(() => {
  const start = (page.value - 1) * perPage
  return shownFoods.value.slice(start, start + perPage)
})

// A new search, category or sort starts again from page 1
watch([search, categoryFilter, sortBy], () => {
  page.value = 1
})

async function handleDelete(id) {
  if (!window.confirm('Are you sure you want to delete this food?')) return
  deleteError.value = ''
  try {
    await deleteFood(id)
    foods.value = foods.value.filter((food) => food.id !== id)
    // Deleted the only dish on the last page: go back one page
    if (page.value > 1 && page.value > totalPages.value) page.value--
  } catch (err) {
    deleteError.value = err.message
  }
}
</script>

<template>
  <div class="mb-6">
    <h1 class="text-3xl font-bold tracking-tight text-stone-900">Menu</h1>
    <p v-if="!loading && !error" class="mt-1 text-sm text-stone-500">
      {{ shownFoods.length }} {{ shownFoods.length === 1 ? 'dish' : 'dishes' }}
    </p>
  </div>

  <!-- Search, category and sort: stacked on phones, one row on bigger screens -->
  <div class="mb-6 flex flex-col gap-3 sm:flex-row">
    <input
      v-model="search"
      type="search"
      placeholder="Search dishes..."
      aria-label="Search dishes"
      class="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200 placeholder:text-stone-400 sm:flex-1"
    />
    <div class="grid grid-cols-2 gap-3 sm:flex">
      <select
        v-model="categoryFilter"
        aria-label="Filter by category"
        class="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
      >
        <option value="">All categories</option>
        <option value="Starter">Starter</option>
        <option value="Main">Main</option>
        <option value="Dessert">Dessert</option>
        <option value="Drink">Drink</option>
      </select>
      <select
        v-model="sortBy"
        aria-label="Sort dishes"
        class="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
      >
        <option value="name">Name</option>
        <option value="price low to high">Price: low to high</option>
        <option value="price high to low">Price: high to low</option>
      </select>
    </div>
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
  <p
    v-else-if="shownFoods.length === 0"
    class="rounded-2xl border-2 border-dashed border-stone-300 p-12 text-center text-stone-600"
  >
    No dishes match your search.
  </p>
  <ul v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="food in pagedFoods" :key="food.id">
      <FoodCard :food="food" @delete-food="handleDelete" />
    </li>
  </ul>

  <nav
    v-if="totalPages > 1"
    aria-label="Pagination"
    class="mt-8 flex items-center justify-center gap-4"
  >
    <button
      type="button"
      :disabled="page === 1"
      class="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
      @click="page--"
    >
      Previous
    </button>
    <span class="text-sm text-stone-600">Page {{ page }} of {{ totalPages }}</span>
    <button
      type="button"
      :disabled="page === totalPages"
      class="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
      @click="page++"
    >
      Next
    </button>
  </nav>
</template>
