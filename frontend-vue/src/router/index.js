import { createRouter, createWebHistory } from 'vue-router'
import FoodList from '../pages/FoodList.vue'
import FoodDetail from '../pages/FoodDetail.vue'
import FoodNew from '../pages/FoodNew.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: FoodList },
    {path: '/foods/:id', component: FoodDetail},
    {path: '/foods/new' , component: FoodNew},
  ],
})

export default router
