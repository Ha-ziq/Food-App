<script setup>
import { ref, onMounted} from 'vue'
import { useRoute } from 'vue-router'
import { getFood } from '../api/foods.js'

const route = useRoute()
// const router = useRouter()
const food = ref(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  const id = route.params.id
  try {
    const data = await getFood(id)
    food.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

</script>

<template>
  <div>
      <h1>Food Detail</h1>
      <RouterLink to="/">Back to Food List</RouterLink>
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
    </div>
  </div>
</template>