<script setup>
defineProps({
  category: {
    type: String,
    required: true,
  },
})

// One color per category. Full class names, so Tailwind can find them.
const colors = {
  Starter: 'bg-amber-100 text-amber-800',
  Main: 'bg-orange-100 text-orange-800',
  Dessert: 'bg-pink-100 text-pink-800',
  Drink: 'bg-sky-100 text-sky-800',
}
</script>

<template>
  <span
    class="inline-block rounded-full px-2.5 py-0.5 text-xs font-medium"
    :class="colors[category] || 'bg-stone-100 text-stone-700'"
  >
    {{ category }}
  </span>
</template>
