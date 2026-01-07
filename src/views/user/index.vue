<template>
  <div class="table-container">
    <!-- 搜索表单 -->
    <el-form :model="searchForm" inline style="margin-bottom: 20px;">
      <el-form-item label="用户名">
        <el-input v-model="searchForm.username" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="启用" value="1" />
          <el-option label="禁用" value="0" />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getUserList">查询</el-button>
        <el-button @click="resetSearch">重置</el-button>
        <el-button type="success" @click="handleAdd">新增</el-button>
        <el-button type="danger" @click="handleBatchDelete" :disabled="!selectedIds.length">批量删除</el-button>
      </el-form-item>
    </el-form>

    <!-- 用户表格 -->
    <el-table
      :data="userList"
      border
      v-loading="loading"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="name" label="真实姓名" />
      <el-table-column prop="role" label="角色" />
      <el-table-column prop="status" label="状态">
        <template #default="scope">
          <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
            {{ scope.row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="200" />
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button size="small" type="primary" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
          <el-button size="small" type="warning" @click="handleChangeStatus(scope.row)">
            {{ scope.row.status === 1 ? '禁用' : '启用' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="pageInfo.pageNum"
      :page-sizes="[10, 20, 50, 100]"
      :page-size="pageInfo.pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="pageInfo.total"
      style="margin-top: 20px; text-align: right;"
    >
    </el-pagination>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" title="用户编辑" width="500px">
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="80px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" disabled />
        </el-form-item>
        <el-form-item label="真实姓名" prop="name">
          <el-input v-model="formData.name" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="formData.role" placeholder="请选择角色">
            <el-option label="管理员" value="admin" />
            <el-option label="普通用户" value="user" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="1">启用</el-radio>
            <el-radio label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserListApi, deleteUserApi, batchDeleteUserApi } from '@/api/user'

// 搜索表单
const searchForm = ref({
  username: '',
  status: '',
  dateRange: []
})

// 加载状态
const loading = ref(false)

// 表格数据
const userList = ref([])

// 分页信息
const pageInfo = ref({
  pageNum: 1,
  pageSize: 10,
  total: 100
})

// 选中的ID
const selectedIds = ref([])

// 弹窗相关
const dialogVisible = ref(false)
const formRef = ref(null)
const formData = ref({
  id: '',
  username: '',
  name: '',
  role: '',
  status: 1
})

// 表单校验规则
const formRules = ref({
  name: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ]
})

// 获取用户列表
const getUserList = async () => {
  loading.value = true
  try {
    // 模拟接口请求
    // const res = await getUserListApi({ ...searchForm.value, ...pageInfo.value })
    // userList.value = res.list
    // pageInfo.value.total = res.total

    // 模拟数据
    userList.value = Array.from({ length: pageInfo.value.pageSize }, (_, i) => ({
      id: pageInfo.value.pageNum * pageInfo.value.pageSize - (pageInfo.value.pageSize - i - 1),
      username: `user${i + 1}`,
      name: `用户${i + 1}`,
      role: i % 2 === 0 ? 'admin' : 'user',
      status: i % 3 === 0 ? 0 : 1,
      createTime: '2026-01-0' + (i % 9 + 1) + ' 12:00:00'
    }))
  } catch (error) {
    ElMessage.error('获取用户列表失败')
  } finally {
    loading.value = false
  }
}

// 重置搜索
const resetSearch = () => {
  searchForm.value = {
    username: '',
    status: '',
    dateRange: []
  }
  getUserList()
}

// 分页大小改变
const handleSizeChange = (val) => {
  pageInfo.value.pageSize = val
  getUserList()
}

// 当前页改变
const handleCurrentChange = (val) => {
  pageInfo.value.pageNum = val
  getUserList()
}

// 选择项改变
const handleSelectionChange = (val) => {
  selectedIds.value = val.map(item => item.id)
}

// 新增用户
const handleAdd = () => {
  formData.value = {
    id: '',
    username: '',
    name: '',
    role: '',
    status: 1
  }
  dialogVisible.value = true
}

// 编辑用户
const handleEdit = (row) => {
  formData.value = { ...row }
  dialogVisible.value = true
}

// 保存用户
const handleSave = async () => {
  const valid = await formRef.value.validate()
  if (!valid) return

  // 模拟保存接口
  ElMessage.success(formData.value.id ? '编辑成功' : '新增成功')
  dialogVisible.value = false
  getUserList()
}

// 删除用户
const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
      type: 'warning'
    })
    // 模拟删除接口
    // await deleteUserApi(id)
    ElMessage.success('删除成功')
    getUserList()
  } catch (error) {
    ElMessage.info('取消删除')
  }
}

// 批量删除
const handleBatchDelete = async () => {
  try {
    await ElMessageBox.confirm('确定要批量删除选中的用户吗？', '提示', {
      type: 'warning'
    })
    // 模拟批量删除接口
    // await batchDeleteUserApi(selectedIds.value)
    ElMessage.success('批量删除成功')
    getUserList()
  } catch (error) {
    ElMessage.info('取消批量删除')
  }
}

// 切换状态
const handleChangeStatus = async (row) => {
  try {
    await ElMessageBox.confirm(`确定要${row.status === 1 ? '禁用' : '启用'}该用户吗？`, '提示', {
      type: 'warning'
    })
    // 模拟切换状态接口
    row.status = row.status === 1 ? 0 : 1
    ElMessage.success('状态切换成功')
  } catch (error) {
    ElMessage.info('取消操作')
  }
}

// 页面加载时获取列表
onMounted(() => {
  getUserList()
})
</script>

<style scoped>
</style>