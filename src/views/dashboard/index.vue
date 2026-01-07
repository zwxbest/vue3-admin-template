<template>
  <div>
    <!-- 数据卡片 -->
    <div style="display: flex; gap: 20px; margin-bottom: 20px;">
      <div class="card-item" style="flex: 1; text-align: center;">
        <h3>总用户数</h3>
        <p style="font-size: 30px; margin-top: 10px;">{{ totalUser }}</p>
      </div>
      <div class="card-item" style="flex: 1; text-align: center;">
        <h3>今日新增</h3>
        <p style="font-size: 30px; margin-top: 10px;">{{ todayAdd }}</p>
      </div>
      <div class="card-item" style="flex: 1; text-align: center;">
        <h3>总角色数</h3>
        <p style="font-size: 30px; margin-top: 10px;">{{ totalRole }}</p>
      </div>
    </div>

    <!-- ECharts图表 -->
    <div class="card-item">
      <h3>用户增长趋势</h3>
      <div ref="chartRef" style="width: 100%; height: 400px; margin-top: 20px;"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

// 模拟数据
const totalUser = ref(1200)
const todayAdd = ref(56)
const totalRole = ref(8)
const chartRef = ref(null)

// 初始化图表
const initChart = () => {
  const chart = echarts.init(chartRef.value)
  chart.setOption({
    title: {
      text: '近7天用户增长'
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [12, 34, 23, 56, 45, 67, 56],
        type: 'line',
        smooth: true
      }
    ]
  })
  // 自适应窗口大小
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

onMounted(() => {
  initChart()
})
</script>

<style scoped>
</style>