<template>
  <div class="layout-container">
    <!-- 侧边栏 -->
    <div class="sidebar">
      <el-menu
        default-active="/dashboard"
        class="el-menu-vertical-demo"
        router
        text-color="#fff"
        active-text-color="#fff"
      >
        <el-menu-item index="/dashboard">
          <el-icon><Dashboard /></el-icon>
          <template #title>仪表盘</template>
        </el-menu-item>
        <el-sub-menu index="/user">
          <template #title>
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="/user/list">
            <el-icon><UserFilled /></el-icon>
            <template #title>用户列表</template>
          </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="/role">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>角色管理</span>
          </template>
          <el-menu-item index="/role/list">
            <el-icon><Team /></el-icon>
            <template #title>角色列表</template>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 头部 -->
      <div class="header">
        <div>Vue3 权限后台管理系统</div>
        <div>
          <span>欢迎您：{{ userInfo.name }}</span>
          <el-button type="text" @click="logout">退出登录</el-button>
        </div>
      </div>
      <!-- 路由视图 -->
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { Dashboard, User, UserFilled, Setting, Team } from '@element-plus/icons-vue'

const userStore = useUserStore()
const userInfo = userStore.userInfo

// 退出登录
const logout = async () => {
  await userStore.logout()
  ElMessage.success('退出登录成功')
}
</script>

<style scoped>
</style>