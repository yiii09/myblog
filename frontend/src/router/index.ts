import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { isLoggedIn } from '../stores/auth'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('../views/front/HomeView.vue') },
  { path: '/note/:id', name: 'note-detail', component: () => import('../views/front/NoteDetailView.vue') },
  { path: '/books', name: 'books', component: () => import('../views/front/BooksView.vue') },
  { path: '/about', name: 'about', component: () => import('../views/front/AboutView.vue') },
  { path: '/admin/login', name: 'admin-login', component: () => import('../views/admin/LoginView.vue') },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('../views/admin/AdminLayout.vue'),
    redirect: '/admin/dashboard',
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', name: 'admin-dashboard', component: () => import('../views/admin/DashboardView.vue') },
      { path: 'notes', name: 'admin-notes', component: () => import('../views/admin/NotesManageView.vue') },
      { path: 'notes/new', name: 'admin-note-new', component: () => import('../views/admin/NoteFormView.vue') },
      { path: 'notes/:id/edit', name: 'admin-note-edit', component: () => import('../views/admin/NoteFormView.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return { name: 'admin-login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'admin-login' && isLoggedIn.value) {
    return { name: 'admin-dashboard' }
  }
})

export default router
