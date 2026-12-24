<script setup>
defineProps({
  food: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['delete-food'])
</script>

<template>
    <div class="food-card">
        <h2>{{ food.name }}</h2>
        <p>{{ food.description }}</p>
        <p>${{ food.price }}</p>
        <p>Category: {{ food.category }}</p>
        <p v-if="food.available">Available</p>
        <p v-else>Not Available</p>
        <button @click="emit('delete-food', food.id)">Delete</button>
    </div>



</template>