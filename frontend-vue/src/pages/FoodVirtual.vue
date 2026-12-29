<script setup>
const rowHeight = 60 // every row is exactly 60px high
import { ref, computed } from 'vue'

const foods = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Food ${i + 1}`,
  price: (i % 20) + 1,
}))

const boxHeight = 600 // same as h-[600px]
const buffer = 3      // extra rows above and below

const scrollTop = ref(0)

const firstVisible = computed(() => Math.floor(scrollTop.value / rowHeight))
const start = computed(() => Math.max(0, firstVisible.value - buffer))
const end = computed(() => firstVisible.value + Math.ceil(boxHeight / rowHeight) + buffer)

const visibleFoods = computed(() => foods.slice(start.value, end.value))
</script>

<template>
  <h1 class="mb-6 text-3xl font-bold text-stone-900">10,000 foods</h1>

  <div
  class="h-[600px] overflow-y-auto rounded-2xl border border-stone-200 bg-white"
  @scroll="scrollTop = $event.target.scrollTop"
>
  <div :style="{ height: foods.length * rowHeight + 'px' }">
    <ul :style="{ transform: `translateY(${start * rowHeight}px)` }">
      <li
        v-for="food in visibleFoods"
        :key="food.id"
        :style="{ height: rowHeight + 'px' }"
        class="flex items-center justify-between border-b border-stone-100 px-5"
      >
        <span>{{ food.name }}</span>
        <span>${{ food.price }}</span>
      </li>
    </ul>
  </div>
</div>
</template>