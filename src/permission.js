import router from './router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { resetRouter } from './router'

// 白名单（无需登录即可访问）
const whiteList = ['/login']

// 路由守卫
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const token = userStore.token

  // 有Token（已登录）
  if (token) {
    if (to.path === '/login') {
      // 已登录跳转到首页
      next({ path: '/' })
    } else {
      // 判断是否有用户信息
      if (userStore.userInfo.id) {
        next()
      } else {
        try {
          // 获取用户信息和权限
          await userStore.getUserInfo()
          // 动态添加路由
          const accessRoutes = await userStore.generateRoutes()
          accessRoutes.forEach(route => {
            router.addRoute(route)
          })
          // 确保路由添加完成后跳转
          next({ ...to, replace: true })
        } catch (error) {
          // 清除Token，跳转到登录页
          await userStore.logout()
          ElMessage.error(error.message || '验证失败，请重新登录')
          next(`/login?redirect=${to.path}`)
        }
      }
    }
  } else {
    // 无Token（未登录）
    if (whiteList.includes(to.path)) {
      next()
    } else {
      // 跳转到登录页，并记录跳转前的路径
      next(`/login?redirect=${to.path}`)
    }
  }
})