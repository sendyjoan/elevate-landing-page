import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../views/LandingPage.vue')
    },
    {
      path: '/admin/login',
      component: () => import('../views/admin/AdminLogin.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/admin',
      component: () => import('../views/admin/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', redirect: '/admin/dashboard' },
        { path: 'dashboard', component: () => import('../views/admin/AdminDashboard.vue') },
        { path: 'bootcamps', component: () => import('../views/admin/AdminBootcamps.vue') },
        { path: 'enrollments', component: () => import('../views/admin/AdminEnrollments.vue') },
        { path: 'contacts', component: () => import('../views/admin/AdminContacts.vue') },
        { path: 'newsletter', component: () => import('../views/admin/AdminNewsletter.vue') }
      ]
    }
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const token = localStorage.getItem('admin_token')
  const expires = Number(localStorage.getItem('admin_expires') || 0)
  const loggedIn = token && Date.now() < expires

  if (to.meta.requiresAuth && !loggedIn) return '/admin/login'
  if (to.meta.guestOnly && loggedIn) return '/admin/dashboard'
})

export default router
