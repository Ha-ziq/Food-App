<script setup>

import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFood, updateFood } from '../api/foods.js'
import FoodForm from '@/components/FoodForm.vue'

const route = useRoute()
const router = useRouter()
const food = ref(null)
const loading = ref(true)
const errors = ref({})
const error = ref('')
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

async function handleSave(values) {
   try {
    const createdFood = await updateFood(id, values)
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
    <h1>Edit Food</h1>
    <p v-if="loading">Loading...</p>
    <p v-else-if="error">Error: {{ error }}</p>
    <p v-else-if="!food">Food not found</p>
    <div v-else>
      <FoodForm :food="food" :errors="errors" @save="handleSave" />
    </div>
  </div>
</template>