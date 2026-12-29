<script setup>
import FoodForm from '../components/FoodForm.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFoodsStore } from '../stores/foods.js'

const errors = ref({})
const router = useRouter()
const store = useFoodsStore()

const food = {
  name: '',
  description: '',
  price: '',
  category: '',
  available: true,
}

async function handleSave(newFood) {
  try {
    const createdFood = await store.addFood(newFood)
    if (createdFood.data) {
      router.push(`/foods/${createdFood.data.id}`)
    } else if (createdFood.errors) {
      errors.value = createdFood.errors
    }
  } catch {
    errors.value = { base: ['Could not reach the server'] }
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <RouterLink to="/" class="text-sm font-medium text-stone-500 hover:text-stone-800">
      ← Back to menu
    </RouterLink>
    <h1 class="mt-4 text-3xl font-bold tracking-tight text-stone-900">Add food</h1>
    <p class="mt-1 mb-6 text-sm text-stone-500">Add a new dish to the menu.</p>
    <FoodForm :food="food" :errors="errors" @save="handleSave" />
  </div>
</template>
