import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/news', name: 'News', component: () => import('../views/News.vue') },
  { path: '/community', name: 'Community', component: () => import('../views/Community.vue') },
  { path: '/events', name: 'Events', component: () => import('../views/Events.vue') },
  { path: '/gallery', name: 'Gallery', component: () => import('../views/Gallery.vue') },
  { path: '/ranking', name: 'Ranking', component: () => import('../views/Ranking.vue') },
  { path: '/profile', name: 'Profile', component: () => import('../views/Profile.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/Login.vue') },
  { path: '/register', name: 'Register', component: () => import('../views/Register.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
