<script setup>
import { ref } from 'vue'

const props = defineProps({
  food: {
    type: Object,
    required: true
  },
  errors: {
    type: Object,
    default: () => ({})
  }

})

const name = ref(props.food.name)
const description = ref(props.food.description)
const price = ref(props.food.price)
const category = ref(props.food.category)
const available = ref(props.food.available)
const emit = defineEmits(['save'])
const categories = ['Starter', 'Main', 'Dessert', 'Drink']

function handleSubmit() {
  emit('save', {
    name: name.value,
    description: description.value,
    price: price.value,
    category: category.value,
    available: available.value
  })
}

</script>

<template>

    <form @submit.prevent="handleSubmit">
          <div v-if="errors.base">
            <span>{{ errors.base.join(', ') }}</span>
        </div>  
        <div>
            <label for="name">Name:</label>
            <input type="text" id="name" v-model="name" />
            <span v-if="errors.name">{{ errors.name.join(', ') }}</span>
        </div>
        <div>
            <label for="description">Description:</label>
            <textarea id="description" v-model="description"></textarea>
            <span v-if="errors.description">{{ errors.description.join(', ') }}</span>
        </div>
        <div>
            <label for="price">Price:</label>
            <input type="number" id="price" v-model.number="price" />
            <span v-if="errors.price">{{ errors.price.join(', ') }}</span>
        </div>
        <div>
            <label for="category">Category:</label>
            <select id="category" v-model="category">
                <option disabled value="">Please select one</option>
                <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
            <span v-if="errors.category">{{ errors.category.join(', ') }}</span>
        </div>
        <div>
            <label for="available">Available:</label>
            <input type="checkbox" id="available" v-model="available" />
        </div>
        <button type="submit">Save</button>
    </form>
    
</template>