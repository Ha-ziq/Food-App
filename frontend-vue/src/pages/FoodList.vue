<script setup>
import { ref, onMounted } from 'vue'
import { getFoods } from '../api/foods.js'
import FoodCard from '../components/FoodCard.vue'

const foods = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    foods.value= await getFoods()
    }
   catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>


<template>
    <h1>Food List</h1>   
    <p v-if="loading">Loading...</p>
    <p v-else-if="error">Error: {{ error }}</p>
        <ul v-else>
            <li v-for="food in foods" :key="food.id">
                <FoodCard :food="food" />
            </li>
        </ul>        
</template>
