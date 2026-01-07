<!-- src/views/404/index.vue -->
<template>
  <div class="page-404">
    <h1>404 Not Found</h1>
    <p>你访问的页面不存在</p>
    <el-button type="primary" @click="goBack">返回首页</el-button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// 返回首页
const goBack = () => {
  router.push('/dashboard')
}
</script>

<style scoped>
.page-404 {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 20px;
}

.page-404 h1 {
  font-size: 80px;
  color: #f56c6c;
  margin-bottom: 20px;
}

.page-404 button {
  margin-top: 20px;
}
</style>