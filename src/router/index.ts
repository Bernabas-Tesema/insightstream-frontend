import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(_, __, savedPosition) {
    return savedPosition || { top: 0 }
  },
  routes: [
    // ── Public ──────────────────────────────────
    {
      path: '/',
      name: 'landing',
      component: () => import('@/views/LandingView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/signup',
      name: 'signup',
      component: () => import('@/views/auth/SignupView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/reset-password',
      name: 'reset-password',
      component: () => import('@/views/auth/ResetPasswordView.vue'),
    },
    {
      path: '/onboarding',
      name: 'onboarding',
      component: () => import('@/views/auth/OnboardingView.vue'),
      meta: { requiresAuth: true },
    },

    // ── Dashboard (protected) ────────────────────
    {
      path: '/dashboard',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/dashboard/HomeView.vue'),
        },
        {
          path: 'insights',
          name: 'insights',
          component: () => import('@/views/dashboard/InsightsView.vue'),
        },
        {
          path: 'insights/:id',
          name: 'insight-detail',
          component: () => import('@/views/dashboard/InsightDetailView.vue'),
        },
        {
          path: 'trending',
          name: 'trending',
          component: () => import('@/views/dashboard/TrendingView.vue'),
        },
        {
          path: 'topics',
          name: 'topics',
          component: () => import('@/views/dashboard/TopicsView.vue'),
        },
        {
          path: 'topics/:id',
          name: 'topic-detail',
          component: () => import('@/views/dashboard/TopicDetailView.vue'),
        },
        {
          path: 'alerts',
          name: 'alerts',
          component: () => import('@/views/dashboard/AlertsView.vue'),
        },
        {
          path: 'search',
          name: 'search',
          component: () => import('@/views/dashboard/SearchView.vue'),
        },
        {
          path: 'scheduled-reports',
          name: 'scheduled-reports',
          component: () => import('@/views/dashboard/ScheduledReportsView.vue'),
        },
        {
          path: 'export',
          name: 'export',
          component: () => import('@/views/dashboard/ExportView.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('@/views/dashboard/ProfileView.vue'),
        },
        {
          path: 'upgrade',
          name: 'upgrade',
          component: () => import('@/views/dashboard/UpgradeView.vue'),
        },
      ],
    },

    // ── Catch-all ────────────────────────────────
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

// Navigation guard
router.beforeEach((to) => {
  const auth = useAuthStore()
  auth.hydrate()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

export default router
