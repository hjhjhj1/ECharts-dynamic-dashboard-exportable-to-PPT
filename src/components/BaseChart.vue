<template>
  <div class="chart-card bg-white rounded-lg shadow-md p-6">
    <!-- 卡片头部 -->
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-gray-800">{{ title }}</h3>
      <button
        @click="handleRefresh"
        :disabled="loading"
        class="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg
          v-if="loading"
          class="w-4 h-4 loading-spinner"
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
          class="w-4 h-4"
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
        <span>刷新</span>
      </button>
    </div>

    <!-- 图表容器 -->
    <div class="relative">
      <div
        ref="chartRef"
        :style="{ height: chartHeight }"
        class="w-full"
      ></div>
      
      <!-- Loading 遮罩 -->
      <div
        v-if="loading"
        class="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 rounded"
      >
        <div class="flex flex-col items-center space-y-2">
          <svg class="w-8 h-8 text-blue-600 loading-spinner" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            ></path>
          </svg>
          <span class="text-sm text-gray-600">加载中...</span>
        </div>
      </div>
    </div>

    <!-- 全屏按钮 -->
    <button
      @click="handleFullscreen"
      class="absolute bottom-4 right-4 p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
      title="全屏显示"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
        ></path>
      </svg>
    </button>

    <!-- 全屏覆盖层 -->
    <div
      v-if="isFullscreen"
      class="fullscreen-overlay"
      @click.self="handleFullscreen"
    >
      <div class="fullscreen-chart bg-white rounded-lg p-6 relative">
        <button
          @click="handleFullscreen"
          class="absolute top-4 right-4 p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
        <h3 class="text-xl font-semibold text-gray-800 mb-4">{{ title }}</h3>
        <div ref="fullscreenChartRef" style="height: calc(100% - 80px)"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  chartHeight: {
    type: String,
    default: '300px'
  },
  onDataRefresh: {
    type: Function,
    required: true
  },
  chartOption: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['chart-ready'])

const chartRef = ref(null)
const fullscreenChartRef = ref(null)
const chartInstance = ref(null)
const fullscreenChartInstance = ref(null)
const loading = ref(false)
const isFullscreen = ref(false)

// 初始化图表
const initChart = (dom, option) => {
  if (!dom) return null
  const chart = echarts.init(dom)
  chart.setOption(option)
  return chart
}

// 更新图表数据
const updateChart = async () => {
  loading.value = true
  try {
    await props.onDataRefresh()
  } catch (error) {
    console.error('更新图表数据失败:', error)
  } finally {
    loading.value = false
  }
}

// 刷新图表
const handleRefresh = () => {
  updateChart()
}

// 全屏切换
const handleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value
}

// 响应式调整
const handleResize = () => {
  chartInstance.value?.resize()
  fullscreenChartInstance.value?.resize()
}

onMounted(() => {
  chartInstance.value = initChart(chartRef.value, props.chartOption)
  emit('chart-ready', chartInstance.value)
  
  window.addEventListener('resize', handleResize)
  
  // 初始加载数据
  updateChart()
})

onUnmounted(() => {
  chartInstance.value?.dispose()
  fullscreenChartInstance.value?.dispose()
  window.removeEventListener('resize', handleResize)
})

watch(() => props.chartOption, (newOption) => {
  chartInstance.value?.setOption(newOption)
  fullscreenChartInstance.value?.setOption(newOption)
}, { deep: true })

watch(isFullscreen, (newVal) => {
  if (newVal && fullscreenChartRef.value) {
    setTimeout(() => {
      fullscreenChartInstance.value = initChart(fullscreenChartRef.value, props.chartOption)
    }, 100)
  } else {
    fullscreenChartInstance.value?.dispose()
    fullscreenChartInstance.value = null
  }
})
</script>

<style scoped>
.chart-card {
  position: relative;
}
</style>
