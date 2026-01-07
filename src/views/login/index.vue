<template>
  <div style="display: flex; justify-content: center; align-items: center; height: 100%; background-color: #f5f5f5;">
    <div class="form-container" style="width: 400px;">
      <h2 style="text-align: center; margin-bottom: 20px;">后台管理系统登录</h2>
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        label-width="80px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="loginForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="验证码" prop="code">
          <el-input v-model="loginForm.code" placeholder="请输入验证码" style="width: 60%;" />
          <el-button style="margin-left: 10px;">刷新</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

// 登录表单
const loginFormRef = ref(null)
const loginForm = ref({
  username: 'admin',
  password: '123456',
  code: '1234'
})

// 表单校验规则
const loginRules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' }
  ]
})

// 处理登录
const handleLogin = async () => {
  // 表单校验
  const valid = await loginFormRef.value.validate()
  if (!valid) return

  try {
    // 模拟登录（实际对接接口）
    await userStore.login({
      username: loginForm.value.username,
      password: loginForm.value.password
    })

    ElMessage.success('登录成功')

    // 加这 3 行调试！
    console.log('当前路由对象：', router.currentRoute.value)
    console.log('拿到的 redirect 参数：', router.currentRoute.value.query?.redirect)
    console.log('Pinia 登录状态：', userStore.isLogin)
    // 跳转到之前的页面，默认首页
    const redirect = router.currentRoute.value.query.redirect || '/'
    router.push(redirect)
  } catch (error) {
    ElMessage.error('登录失败：' + error.message)
  }
}
</script>

<style scoped>
</style>