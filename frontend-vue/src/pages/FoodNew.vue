<script setup>
import FoodForm from '../components/FoodForm.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createFood } from '../api/foods.js'

const errors = ref({})
const router = useRouter()

const food = {
  name: '',
  description: '',
  price: '',
  category: '',
  available: true,
}

async function handleSave(newFood) {
  try {
    const createdFood = await createFood(newFood)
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
  <div>
    <h1>Add New Food</h1>
    <FoodForm :food="food" :errors="errors" @save="handleSave" />
  </div>
</template>
