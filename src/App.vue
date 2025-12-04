<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
    <!-- 头部 -->
    <div class="max-w-7xl mx-auto mb-8">
      <div class="bg-white rounded-lg shadow-lg p-6">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 class="text-3xl font-bold text-gray-800 mb-2">
              ECharts 动态仪表盘
            </h1>
            <p class="text-gray-600">
              实时数据可视化 · 支持 PPT 导出 · 自动刷新
            </p>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>下次自动刷新: {{ autoRefreshCountdown }}s</span>
            </div>
            <button
              @click="handleExportPPT"
              class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition-all transform hover:scale-105 active:scale-95"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>导出 PPT</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 图表网格 -->
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- 折线图 -->
        <ChartCard
          ref="chartRefs"
          title="年度销售额趋势"
          :option="lineChartOption"
          :loading="chartLoadings[0]"
          @refresh="refreshChart(0)"
        />

        <!-- 柱状图 -->
        <ChartCard
          ref="chartRefs"
          title="产品销量对比"
          :option="barChartOption"
          :loading="chartLoadings[1]"
          @refresh="refreshChart(1)"
        />

        <!-- 饼图 -->
        <ChartCard
          ref="chartRefs"
          title="访问来源分布"
          :option="pieChartOption"
          :loading="chartLoadings[2]"
          @refresh="refreshChart(2)"
        />

        <!-- 仪表盘 -->
        <ChartCard
          ref="chartRefs"
          title="目标完成率"
          :option="gaugeChartOption"
          :loading="chartLoadings[3]"
          @refresh="refreshChart(3)"
        />

        <!-- 雷达图 -->
        <ChartCard
          ref="chartRefs"
          title="部门绩效评估"
          :option="radarChartOption"
          :loading="chartLoadings[4]"
          @refresh="refreshChart(4)"
        />

        <!-- 散点图 -->
        <ChartCard
          ref="chartRefs"
          title="数据分布分析"
          :option="scatterChartOption"
          :loading="chartLoadings[5]"
          @refresh="refreshChart(5)"
        />
      </div>
    </div>

    <!-- 导出加载提示 -->
    <div v-if="exportLoading" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 flex flex-col items-center gap-4">
        <div class="spinner w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
        <p class="text-lg text-gray-700">正在生成 PPT...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'
import ChartCard from './components/ChartCard.vue'
import {
  generateLineData,
  generateBarData,
  generatePieData,
  generateGaugeData,
  generateRadarData,
  generateScatterData,
  getLineChartOption,
  getBarChartOption,
  getPieChartOption,
  getGaugeChartOption,
  getRadarChartOption,
  getScatterChartOption
} from './utils/chartUtils'
import { exportChartsToPPT } from './utils/pptExporter'

// 图表引用
const chartRefs = ref([])

// 图表加载状态
const chartLoadings = ref([false, false, false, false, false, false])

// 导出加载状态
const exportLoading = ref(false)

// 自动刷新倒计时
const autoRefreshCountdown = ref(30)
let refreshInterval = null
let countdownInterval = null

// 图表数据和配置
const lineChartOption = ref({})
const barChartOption = ref({})
const pieChartOption = ref({})
const gaugeChartOption = ref({})
const radarChartOption = ref({})
const scatterChartOption = ref({})

// 图表标题
const chartTitles = [
  '年度销售额趋势',
  '产品销量对比',
  '访问来源分布',
  '目标完成率',
  '部门绩效评估',
  '数据分布分析'
]

// 初始化图表数据
const initCharts = () => {
  lineChartOption.value = getLineChartOption(generateLineData())
  barChartOption.value = getBarChartOption(generateBarData())
  pieChartOption.value = getPieChartOption(generatePieData())
  gaugeChartOption.value = getGaugeChartOption(generateGaugeData())
  radarChartOption.value = getRadarChartOption(generateRadarData())
  scatterChartOption.value = getScatterChartOption(generateScatterData())
}

// 刷新单个图表
const refreshChart = async (index) => {
  chartLoadings.value[index] = true

  // 模拟随机延迟 0.5-1.5s
  const delay = Math.random() * 1000 + 500

  await new Promise(resolve => setTimeout(resolve, delay))

  switch (index) {
    case 0:
      lineChartOption.value = getLineChartOption(generateLineData())
      break
    case 1:
      barChartOption.value = getBarChartOption(generateBarData())
      break
    case 2:
      pieChartOption.value = getPieChartOption(generatePieData())
      break
    case 3:
      gaugeChartOption.value = getGaugeChartOption(generateGaugeData())
      break
    case 4:
      radarChartOption.value = getRadarChartOption(generateRadarData())
      break
    case 5:
      scatterChartOption.value = getScatterChartOption(generateScatterData())
      break
  }

  chartLoadings.value[index] = false
}

// 刷新所有图表（依次刷新）
const refreshAllCharts = async () => {
  for (let i = 0; i < 6; i++) {
    await refreshChart(i)
    // 图表之间间隔 0.2s
    await new Promise(resolve => setTimeout(resolve, 200))
  }
}

// 导出 PPT
const handleExportPPT = async () => {
  exportLoading.value = true

  try {
    // 获取所有图表实例
    const chartInstances = chartRefs.value.map(ref => {
      return ref?.getChartInstance ? ref.getChartInstance() : null
    }).filter(instance => instance)

    console.log('获取到的图表实例数量:', chartInstances.length)

    if (chartInstances.length === 6) {
      await exportChartsToPPT(chartInstances, chartTitles)
      alert('PPT 导出成功！')
    } else {
      console.error('未能获取到所有图表实例，仅获取到:', chartInstances.length)
      alert('导出失败：未能获取到所有图表数据，请稍后重试')
    }
  } catch (error) {
    console.error('导出 PPT 失败:', error)
    alert('导出 PPT 失败，请重试')
  } finally {
    exportLoading.value = false
  }
}

// 启动自动刷新
const startAutoRefresh = () => {
  refreshInterval = setInterval(() => {
    refreshAllCharts()
    autoRefreshCountdown.value = 30
  }, 30000)

  countdownInterval = setInterval(() => {
    if (autoRefreshCountdown.value > 0) {
      autoRefreshCountdown.value--
    }
  }, 1000)
}

// 停止自动刷新
const stopAutoRefresh = () => {
  if (refreshInterval) {
    clearInterval(refreshInterval)
    refreshInterval = null
  }
  if (countdownInterval) {
    clearInterval(countdownInterval)
    countdownInterval = null
  }
}

onMounted(() => {
  initCharts()
  startAutoRefresh()
})

onUnmounted(() => {
  stopAutoRefresh()
})
</script>
