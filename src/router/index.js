import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const constantRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    hidden: true
  },
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    children: [
      // 用空路径作为默认子路由，访问 / 时直接渲染 dashboard
      {
        path: '', // 空路径表示默认子路由
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '仪表盘', icon: 'Dashboard', affix: true }
      }
    ]
  },
  { path: '/404', component: () => import('@/views/404/index.vue'), hidden: true },
  { path: '/:pathMatch(.*)*', redirect: '/404', hidden: true }
]

// 动态路由（需要权限）
const asyncRoutes = [
  {
    path: '/user',
    component: () => import('@/layout/index.vue'),
    name: 'User',
    meta: { title: '用户管理', icon: 'User' },
    children: [{ path: 'list', name: 'UserList', component: () => import('@/views/user/index.vue') }]
  },
  {
    path: '/role',
    component: () => import('@/layout/index.vue'),
    name: 'Role',
    meta: { title: '角色管理', icon: 'Setting' },
    children: [{ path: 'list', name: 'RoleList', component: () => import('@/views/role/index.vue') }]
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes
})

// 正确的重置路由
export function resetRouter() {
  const newRouter = createRouter({ history: createWebHistory(), routes: constantRoutes })
  router.matcher = newRouter.matcher
}

// 动态路由注入（仅登录成功后调用一次）
export function addAsyncRoutes() {
  const hasAsync = router.getRoutes().some(r => r.name === 'User')
  if (!hasAsync) asyncRoutes.forEach(route => router.addRoute(route))
}

// ========== 官方推荐的「零循环」守卫写法 ==========
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const isLogin = userStore.isLogin

  // 唯一重定向场景：未登录 + 非登录页 → 跳登录页
  if (!isLogin && to.path !== '/login') {
    next({ path: '/login', query: { redirect: to.fullPath } })
    return // 立即终止，不执行后续逻辑
  }

  // 唯一终止场景：已登录 + 登录页 → 跳首页（仅一次）
  if (isLogin && to.path === '/login') {
    next('/')
    return // 立即终止，不执行后续逻辑
  }

  // 所有其他情况：直接放行（包括已登录访问/dashboard）
  // 👉 核心：这里不做任何重定向、不调用任何可能触发导航的方法
  next()
})

export default router