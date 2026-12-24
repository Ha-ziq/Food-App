<script setup>
import CategoryBadge from './CategoryBadge.vue'

defineProps({
  food: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['delete-food'])
</script>

<template>
  <article
    class="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    :class="{ 'opacity-70': !food.available }"
  >
    <div class="flex items-center justify-between gap-3">
      <CategoryBadge :category="food.category" />
      <span v-if="!food.available" class="text-xs font-medium uppercase tracking-wide text-stone-500">
        Sold out
      </span>
    </div>

    <h2 class="mt-3 text-lg font-semibold text-stone-900">
      <RouterLink :to="`/foods/${food.id}`" class="hover:text-orange-700">{{ food.name }}</RouterLink>
    </h2>

    <p v-if="food.description" class="mt-1 flex-1 line-clamp-2 text-sm text-stone-600">
      {{ food.description }}
    </p>
    <p v-else class="mt-1 flex-1 text-sm italic text-stone-400">No description</p>

    <div class="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
      <span class="text-lg font-bold text-orange-700">${{ food.price }}</span>
      <div class="flex gap-1 text-sm">
        <RouterLink
          :to="`/foods/${food.id}/edit`"
          class="rounded-md px-3 py-1.5 font-medium text-stone-600 hover:bg-stone-100"
        >
          Edit
        </RouterLink>
        <button
          @click="emit('delete-food', food.id)"
          class="rounded-md px-3 py-1.5 font-medium text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  </article>
</template>
