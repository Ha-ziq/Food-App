import { createRouter, createWebHistory } from 'vue-router'
import FoodList from '../pages/FoodList.vue'
import FoodDetail from '../pages/FoodDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: FoodList },
    {path: '/foods/:id', component: FoodDetail},

  ],
})

export default router
