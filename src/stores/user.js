import { defineStore } from 'pinia'
import { loginApi, getUserInfoApi, logoutApi } from '@/api/user'
import { resetRouter } from '@/router'
import Cookies from 'js-cookie'

export const useUserStore = defineStore('user', {
  // 1. 补充 isLogin 状态，初始化时基于 Token 是否存在判断
  state: () => ({
    token: Cookies.get('token') || '', // Token存在Cookie中
    userInfo: {}, // 用户信息
    routes: [], // 权限路由
    isLogin: !!Cookies.get('token') // 核心补充：登录状态（有Token则为true）
  }),
  actions: {
    // 2. 修复登录方法：同步更新 isLogin 状态
    async login(loginForm) {
      try {
        const res = await loginApi(loginForm)
        // 存储 Token（和你原有逻辑一致）
        this.token = res.data.access_token // 修正：res.token → res.data.data.access_token
        Cookies.set('token', this.token) // 同步存入 Cookie
        // 核心：标记为已登录
        this.isLogin = true
        // 可选：登录后立即获取用户信息（按需）
        await this.getUserInfo()
        return res // 返回结果给组件
      } catch (err) {
        this.isLogin = false // 登录失败重置状态
        throw err // 抛出错误给组件捕获
      }
    },
    // 获取用户信息（原有逻辑，无需修改）
    async getUserInfo() {
      const res = await getUserInfoApi()
      this.userInfo = res
      return res
    },
    // 生成权限路由（原有逻辑，无需修改）
    async generateRoutes() {
      const role = this.userInfo.role
      let accessRoutes = []
      if (role === 'admin') {
        accessRoutes = (await import('@/router/index.js')).asyncRoutes
      } else {
        accessRoutes = []
      }
      this.routes = accessRoutes
      return accessRoutes
    },
    // 3. 修复退出登录：同步重置 isLogin 状态
    async logout() {
      try {
        await logoutApi()
      } finally {
        // 无论接口是否成功，都清空状态（兜底）
        this.token = ''
        this.userInfo = {}
        this.routes = []
        this.isLogin = false // 核心：标记为未登录
        Cookies.remove('token')
        resetRouter()
      }
    }
  }
})