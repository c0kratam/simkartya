import { createRouter, createWebHistory } from 'vue-router'
import SimCardsView from '../views/SimCardsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: SimCardsView,
    },
    {
      path: '/about',
      name: 'about',      
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
