<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
    <!-- 页面标题 -->
    <div class="max-w-7xl mx-auto mb-8">
      <h1 class="text-4xl font-bold text-gray-800 mb-2">📊 数据可视化仪表盘</h1>
      <p class="text-gray-600">实时数据监控与分析系统</p>
    </div>

    <!-- 控制面板 -->
    <div class="max-w-7xl mx-auto mb-6 flex flex-wrap justify-between items-center gap-4">
      <div class="flex items-center space-x-4">
        <button
          @click="toggleAutoRefresh"
          :class="[
            'flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all',
            autoRefreshEnabled
              ? 'bg-green-500 text-white hover:bg-green-600 shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          ]"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            ></path>
          </svg>
          <span>{{ autoRefreshEnabled ? '自动刷新: 开启' : '自动刷新: 关闭' }}</span>
        </button>
        
        <div class="text-sm text-gray-600">
          下次刷新: {{ nextRefreshTime || '--:--:--' }}
        </div>
      </div>

      <button
        @click="handleExportPPT"
        :disabled="exporting"
        class="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
      >
        <svg
          v-if="exporting"
          class="w-5 h-5 loading-spinner"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          ></path>
        </svg>
        <svg
          v-else
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          ></path>
        </svg>
        <span>{{ exporting ? '导出中...' : '导出 PPT' }}</span>
      </button>
    </div>

    <!-- 图表网格布局 -->
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <LineChart ref="lineChartRef" />
      <PieChart ref="pieChartRef" />
      <BarChart ref="barChartRef" />
      <GaugeChart ref="gaugeChartRef" />
      <ScatterChart ref="scatterChartRef" />
      <RadarChart ref="radarChartRef" />
    </div>

    <!-- 页脚信息 -->
    <div class="max-w-7xl mx-auto mt-8 text-center text-gray-500 text-sm">
      <p>© 2024 ECharts 动态仪表盘 | 支持导出 PPT | 自动刷新间隔: 30 秒</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import LineChart from './components/LineChart.vue'
import PieChart from './components/PieChart.vue'
import BarChart from './components/BarChart.vue'
import GaugeChart from './components/GaugeChart.vue'
import ScatterChart from './components/ScatterChart.vue'
import RadarChart from './components/RadarChart.vue'
import { exportToPPT } from './utils/exportPPT'

// 图表引用
const lineChartRef = ref(null)
const pieChartRef = ref(null)
const barChartRef = ref(null)
const gaugeChartRef = ref(null)
const scatterChartRef = ref(null)
const radarChartRef = ref(null)

// 状态
const autoRefreshEnabled = ref(true)
const exporting = ref(false)
const nextRefreshTime = ref('')
const autoRefreshTimer = ref(null)
const refreshInterval = 30000 // 30秒

// 获取所有图表实例
const getAllCharts = () => {
  return [
    lineChartRef.value?.getChartInstance(),
    pieChartRef.value?.getChartInstance(),
    barChartRef.value?.getChartInstance(),
    gaugeChartRef.value?.getChartInstance(),
    scatterChartRef.value?.getChartInstance(),
    radarChartRef.value?.getChartInstance()
  ].filter(Boolean)
}

// 获取所有图表标题
const getChartTitles = () => {
  return [
    '销售额趋势',
    '产品销售占比',
    '地区销售对比',
    '销售目标完成率',
    '价格与销量关系',
    '企业竞争力分析'
  ]
}

// 刷新所有图表
const refreshAllCharts = async () => {
  const charts = [
    lineChartRef.value,
    pieChartRef.value,
    barChartRef.value,
    gaugeChartRef.value,
    scatterChartRef.value,
    radarChartRef.value
  ]

  // 依次刷新图表，避免同时请求
  for (const chart of charts) {
    if (chart && chart.loadData) {
      await chart.loadData()
    }
  }

  // 更新下次刷新时间
  updateNextRefreshTime()
}

// 更新下次刷新时间
const updateNextRefreshTime = () => {
  const nextTime = new Date(Date.now() + refreshInterval)
  nextRefreshTime.value = nextTime.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 切换自动刷新
const toggleAutoRefresh = () => {
  autoRefreshEnabled.value = !autoRefreshEnabled.value
  
  if (autoRefreshEnabled.value) {
    startAutoRefresh()
  } else {
    stopAutoRefresh()
    nextRefreshTime.value = ''
  }
}

// 启动自动刷新
const startAutoRefresh = () => {
  stopAutoRefresh() // 先停止之前的定时器
  
  updateNextRefreshTime()
  
  autoRefreshTimer.value = setInterval(() => {
    if (autoRefreshEnabled.value) {
      refreshAllCharts()
    }
  }, refreshInterval)
}

// 停止自动刷新
const stopAutoRefresh = () => {
  if (autoRefreshTimer.value) {
    clearInterval(autoRefreshTimer.value)
    autoRefreshTimer.value = null
  }
}

// 导出 PPT
const handleExportPPT = async () => {
  exporting.value = true
  
  try {
    const charts = getAllCharts()
    const titles = getChartTitles()
    
    if (charts.length === 0) {
      alert('图表尚未加载完成，请稍后再试')
      return
    }
    
    const success = await exportToPPT(charts, titles)
    
    if (success) {
      alert('PPT 导出成功！')
    }
  } catch (error) {
    console.error('导出失败:', error)
    alert('导出失败，请稍后重试')
  } finally {
    exporting.value = false
  }
}

onMounted(() => {
  // 启动自动刷新
  if (autoRefreshEnabled.value) {
    startAutoRefresh()
  }
})

onUnmounted(() => {
  // 清理定时器
  stopAutoRefresh()
})
</script>

<style scoped>
/* 自定义样式 */
</style>
