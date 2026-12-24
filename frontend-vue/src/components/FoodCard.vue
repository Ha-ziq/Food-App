<script setup>
const props = defineProps({
  food: {
    type: Object,
    required: true
  }
})
</script>

<template>
    <div class="food-card">
        <h2>{{ props.food.name }}</h2>
        <p>{{ props.food.description }}</p>
        <p>Price: ${{ props.food.price }}</p>
        <p>Category: {{ props.food.category }}</p>
        <p v-if="props.food.available">Available</p>
        <p v-else>Not Available</p>
    </div>



</template>