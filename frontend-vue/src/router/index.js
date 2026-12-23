import { createRouter, createWebHistory } from 'vue-router'
import FoodList from '../pages/FoodList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/', component: FoodList }],
})

export default router
