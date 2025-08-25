import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import UserProfile from '@/views/UserProfile.vue'
import Profile from '@/views/Profile.vue'
import Login from '@/views/Login.vue'
import NotFound from '@/views/NotFound.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta:{layout: "default"}
    },
    {
      path: '/about',
      name: 'about',
      component: About,
      meta:{layout: "default"}
    },
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
      meta:{layout: ""}
    },
    {
      path: '/user/:id',
      component: UserProfile,
      meta:{layout: "auth"},
      beforeEnter: (to, from, next) => {
        const isAuthenticated = false
        if (isAuthenticated) {
          next()
        } else {
          next('login')
        }

      },
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta:{layout: "auth"}
    },

    {
      path: '/:catchAll(.*)',
      name: 'NotFound',
      component:NotFound,
    },
  ],
})

export default router
