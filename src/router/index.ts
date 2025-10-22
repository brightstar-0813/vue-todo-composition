import { createRouter, createWebHistory } from 'vue-router'
import OptionsApi from '../views/OptionsApi.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/options',
      name: 'options',
      component: () => OptionsApi,
    },
    {
      path: '/composition',
      name: 'composition',
      component: () => import('../views/CompositionApi.vue'),
    },
  ],
})

export default router
