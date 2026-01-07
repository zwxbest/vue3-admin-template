<template>
  <div class="table-container">
    <!-- 角色表格 -->
    <el-table
      :data="roleList"
      border
      v-loading="loading"
    >
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="角色名称" />
      <el-table-column prop="desc" label="角色描述" />
      <el-table-column prop="createTime" label="创建时间" width="200" />
      <el-table-column label="操作" width="150">
        <template #default="scope">
          <el-button size="small" type="primary" @click="handleEdit(scope.row)">权限配置</el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 加载状态
const loading = ref(false)

// 表格数据
const roleList = ref([])

// 分页信息
const pageInfo = ref({
  pageNum: 1,
  pageSize: 10,
  total: 20
})

// 获取角色列表
const getRoleList = async () => {
  loading.value = true
  try {
    // 模拟接口数据
    roleList.value = Array.from({ length: pageInfo.value.pageSize }, (_, i) => ({
      id: pageInfo.value.pageNum * pageInfo.value.pageSize - (pageInfo.value.pageSize - i - 1),
      name: i % 2 === 0 ? '管理员' : '普通用户',
      desc: i % 2 === 0 ? '拥有所有权限' : '仅拥有查看权限',
      createTime: '2026-01-0' + (i % 9 + 1) + ' 12:00:00'
    }))
  } catch (error) {
    ElMessage.error('获取角色列表失败')
  } finally {
    loading.value = false
  }
}

// 分页大小改变
const handleSizeChange = (val) => {
  pageInfo.value.pageSize = val
  getRoleList()
}

// 当前页改变
const handleCurrentChange = (val) => {
  pageInfo.value.pageNum = val
  getRoleList()
}

// 编辑角色权限
const handleEdit = (row) => {
  ElMessage.info(`配置【${row.name}】的权限`)
}

// 删除角色
const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该角色吗？', '提示', {
      type: 'warning'
    })
    ElMessage.success('删除成功')
    getRoleList()
  } catch (error) {
    ElMessage.info('取消删除')
  }
}

// 页面加载时获取列表
onMounted(() => {
  getRoleList()
})
</script>

<style scoped>
</style>