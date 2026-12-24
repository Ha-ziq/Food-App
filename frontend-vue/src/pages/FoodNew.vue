<script setup>
import FoodForm from '../components/FoodForm.vue'

const food = {

    name: '',
    description: '',
    price: 0,
    category: '',
    available: true
}

function handleSave(newFood) {
    console.log('Saving food:', newFood)
    // Here you would typically send the new food data to your backend API
}

</script>

<template>
    <div>
        <h1>Add New Food</h1>
        <FoodForm :food="food" @save="handleSave" />
    </div>
</template>