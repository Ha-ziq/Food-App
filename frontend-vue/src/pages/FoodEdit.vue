<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useFoodsStore } from '../stores/foods.js'
import FoodForm from '@/components/FoodForm.vue'

const store = useFoodsStore()
const route = useRoute()
const router = useRouter()
const food = ref(null)
const loading = ref(true)
const errors = ref({})
const error = ref('')
const id = route.params.id

onMounted(async () => {
  try {
    const data = await store.fetchFood(id)
    food.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

async function handleSave(values) {
  try {
    const result = await store.editFood(id, values)
    if (result.data) {
      router.push(`/foods/${result.data.id}`)
    } else if (result.errors) {
      errors.value = result.errors
    }
  } catch {
    errors.value = { base: ['Could not reach the server'] }
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <RouterLink
      :to="`/foods/${id}`"
      class="text-sm font-medium text-stone-500 hover:text-stone-800"
    >
      ← Back
    </RouterLink>
    <h1 class="mt-4 text-3xl font-bold tracking-tight text-stone-900">
      Edit {{ food ? food.name : 'food' }}
    </h1>
    <p class="mt-1 mb-6 text-sm text-stone-500">Change the details and save.</p>

    <div v-if="loading" class="h-96 animate-pulse rounded-2xl bg-stone-200/70"></div>
    <p
      v-else-if="error"
      class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      Could not load this food: {{ error }}
    </p>
    <div
      v-else-if="!food"
      class="rounded-2xl border-2 border-dashed border-stone-300 p-12 text-center text-stone-600"
    >
      Food not found.
    </div>
    <FoodForm v-else :food="food" :errors="errors" @save="handleSave" />
  </div>
</template>
