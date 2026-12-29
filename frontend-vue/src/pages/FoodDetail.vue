<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFood } from '../api/foods.js'
import CategoryBadge from '../components/CategoryBadge.vue'
import { useFoodsStore } from '../stores/foods.js'

const store = useFoodsStore()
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
    await store.removeFoods(id)
    router.push('/')
  } catch (err) {
    deleteError.value = err.message
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <RouterLink to="/" class="text-sm font-medium text-stone-500 hover:text-stone-800">
      ← Back to menu
    </RouterLink>

    <p
      v-if="deleteError"
      class="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      Could not delete: {{ deleteError }}
    </p>

    <div v-if="loading" class="mt-4 h-72 animate-pulse rounded-2xl bg-stone-200/70"></div>
    <p
      v-else-if="error"
      class="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      Could not load this food: {{ error }}
    </p>
    <div
      v-else-if="!food"
      class="mt-4 rounded-2xl border-2 border-dashed border-stone-300 p-12 text-center text-stone-600"
    >
      Food not found.
    </div>

    <article
      v-else
      class="mt-4 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
    >
      <div class="border-b border-stone-100 bg-linear-to-br from-orange-50 to-amber-50 px-8 py-8">
        <CategoryBadge :category="food.category" />
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-stone-900">{{ food.name }}</h1>
        <p class="mt-2 text-2xl font-semibold text-orange-700">${{ food.price }}</p>
      </div>

      <div class="px-8 py-6">
        <h2 class="text-xs font-semibold uppercase tracking-wide text-stone-500">Description</h2>
        <p v-if="food.description" class="mt-2 text-stone-700">{{ food.description }}</p>
        <p v-else class="mt-2 italic text-stone-400">No description</p>

        <p class="mt-6 flex items-center gap-2 text-sm">
          <span v-if="food.available" class="h-2 w-2 rounded-full bg-green-500"></span>
          <span v-else class="h-2 w-2 rounded-full bg-stone-400"></span>
          {{ food.available ? 'Available' : 'Not available' }}
        </p>
      </div>

      <div class="flex justify-end gap-3 border-t border-stone-100 bg-stone-50 px-8 py-4">
        <button
          @click="handleDelete"
          class="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
        <RouterLink
          :to="`/foods/${food.id}/edit`"
          class="rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-700"
        >
          Edit
        </RouterLink>
      </div>
    </article>
  </div>
</template>
