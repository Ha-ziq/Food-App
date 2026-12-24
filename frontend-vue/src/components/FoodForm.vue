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
  <form
    @submit.prevent="handleSubmit"
    class="space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
  >
    <div
      v-if="errors.base"
      class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {{ errors.base.join(', ') }}
    </div>

    <div>
      <label for="name" class="mb-1 block text-sm font-medium text-stone-700">Name</label>
      <!-- :class adds the red border only when Rails sent an error for this field -->
      <input
        type="text"
        id="name"
        v-model="name"
        placeholder="e.g. Chicken Biryani"
        class="w-full rounded-lg border px-3 py-2 shadow-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
        :class="errors.name ? 'border-red-400' : 'border-stone-300'"
      />
      <p v-if="errors.name" class="mt-1 text-sm text-red-600">
        Name {{ errors.name.join(', ') }}
      </p>
    </div>

    <div>
      <label for="description" class="mb-1 block text-sm font-medium text-stone-700">
        Description <span class="font-normal text-stone-400">(optional)</span>
      </label>
      <textarea
        id="description"
        v-model="description"
        rows="3"
        placeholder="What makes it good?"
        class="w-full rounded-lg border px-3 py-2 shadow-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
        :class="errors.description ? 'border-red-400' : 'border-stone-300'"
      ></textarea>
      <p v-if="errors.description" class="mt-1 text-sm text-red-600">
        Description {{ errors.description.join(', ') }}
      </p>
    </div>

    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="price" class="mb-1 block text-sm font-medium text-stone-700">Price</label>
        <div class="relative">
          <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-stone-400">
            $
          </span>
          <input
            type="number"
            step="0.01"
            id="price"
            v-model.number="price"
            placeholder="0.00"
            class="w-full rounded-lg border py-2 pr-3 pl-7 shadow-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
            :class="errors.price ? 'border-red-400' : 'border-stone-300'"
          />
        </div>
        <p v-if="errors.price" class="mt-1 text-sm text-red-600">
          Price {{ errors.price.join(', ') }}
        </p>
      </div>

      <div>
        <label for="category" class="mb-1 block text-sm font-medium text-stone-700">Category</label>
        <select
          id="category"
          v-model="category"
          class="w-full rounded-lg border bg-white px-3 py-2 shadow-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
          :class="errors.category ? 'border-red-400' : 'border-stone-300'"
        >
          <option disabled value="">Please select one</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
        <p v-if="errors.category" class="mt-1 text-sm text-red-600">
          Category {{ errors.category.join(', ') }}
        </p>
      </div>
    </div>

    <label
      for="available"
      class="flex cursor-pointer items-center gap-3 rounded-lg border border-stone-200 px-4 py-3 hover:bg-stone-50"
    >
      <input type="checkbox" id="available" v-model="available" class="h-4 w-4 accent-orange-600" />
      <span>
        <span class="block text-sm font-medium text-stone-700">Available</span>
        <span class="block text-xs text-stone-500">Untick if this dish is sold out.</span>
      </span>
    </label>

    <div class="flex justify-end gap-3 border-t border-stone-100 pt-5">
      <!-- $router is the same router as useRouter(), usable directly in the template -->
      <button
        type="button"
        @click="$router.back()"
        class="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="rounded-lg bg-orange-600 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-700"
      >
        Save
      </button>
    </div>
  </form>
</template>