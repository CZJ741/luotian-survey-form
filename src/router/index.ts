import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import FormView from '../views/FormView.vue'
import SuccessView from '../views/SuccessView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView
    },
    {
      path: '/form',
      name: 'form',
      component: FormView,
      meta: { requiresAuth: true }
    },
    {
      path: '/success',
      name: 'success',
      component: SuccessView,
      meta: { requiresAuth: true }
    }
  ]
})

router.beforeEach((to, _from, next) => {
  const operator = localStorage.getItem('operator')
  if (to.meta.requiresAuth && !operator) {
    next({ name: 'login' })
  } else {
    next()
  }
})

export default router