import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Route definitions
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'campaigns',
    component: () => import('../views/CampaignsView.vue'),
    meta: {
      title: 'Campaigns',
    },
  },
  // Future routes - uncomment when ready
  // {
  //   path: '/campaigns/new',
  //   name: 'campaign-create',
  //   component: () => import('@/views/CampaignCreateView.vue'),
  //   meta: {
  //     title: 'Create Campaign',
  //   },
  // },
  // {
  //   path: '/campaigns/:id',
  //   name: 'campaign-detail',
  //   component: () => import('@/views/CampaignDetailView.vue'),
  //   meta: {
  //     title: 'Campaign Details',
  //   },
  // },
  // {
  //   path: '/campaigns/:id/edit',
  //   name: 'campaign-edit',
  //   component: () => import('@/views/CampaignEditView.vue'),
  //   meta: {
  //     title: 'Edit Campaign',
  //   },
  // },
  // Catch-all 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: {
      title: 'Page Not Found',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

// Navigation guard for setting page title
router.beforeEach((to, _from, next) => {
  const defaultTitle = 'Campaign Analytics'
  document.title = to.meta.title ? `${to.meta.title} | ${defaultTitle}` : defaultTitle
  next()
})

export default router
