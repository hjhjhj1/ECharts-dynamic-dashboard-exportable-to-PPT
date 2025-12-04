<template>
  <div class="bg-white rounded-lg shadow-md p-4">
    <!-- 卡片头部 -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-800">{{ title }}</h3>
      <button
        @click="handleRefresh"
        class="p-2 rounded-full hover:bg-gray-100 transition-colors"
        :disabled="loading"
        title="刷新数据"
      >
        <svg
          class="w-5 h-5 text-gray-600"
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
      </button>
    </div>

    <!-- 图表容器 -->
    <div class="chart-container relative" ref="chartContainer">
      <!-- 加载覆盖层 -->
      <div v-if="loading" class="loading-overlay">
        <div class="loading-spinner"></div>
      </div>
    </div>

    <!-- 卡片底部 -->
    <div class="flex items-center justify-between mt-4">
      <span class="text-sm text-gray-500">{{ lastUpdateTime }}</span>
      <button
        @click="handleFullscreen"
        class="p-2 rounded-full hover:bg-gray-100 transition-colors"
        title="全屏显示"
      >
        <svg
          class="w-5 h-5 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
          ></path>
        </svg>
      </button>
    </div>

    <!-- 全屏模态框 -->
    <div v-if="fullscreenVisible" class="fullscreen-modal" @click.self="handleCloseFullscreen">
      <div class="bg-white rounded-lg p-6 relative w-full">
        <button
          @click="handleCloseFullscreen"
          class="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
        >
          <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h3 class="text-xl font-semibold mb-4 text-gray-800">{{ title }}</h3>
        <div class="chart-container" ref="fullscreenChartContainer"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  fetchData: {
    type: Function,
    required: true
  }
});

const emit = defineEmits(['chartReady']);

const chartContainer = ref(null);
const fullscreenChartContainer = ref(null);
const chartInstance = ref(null);
const fullscreenChartInstance = ref(null);
const loading = ref(false);
const fullscreenVisible = ref(false);
const lastUpdateTime = ref('');

// 初始化图表
function initChart(container) {
  if (!container) return null;
  const chart = echarts.init(container);
  
  // 响应式调整
  const resizeObserver = new ResizeObserver(() => {
    chart.resize();
  });
  resizeObserver.observe(container);
  
  return chart;
}

// 加载图表数据
async function loadChartData() {
  loading.value = true;
  
  try {
    const option = await props.fetchData();
    
    if (chartInstance.value) {
      chartInstance.value.setOption(option);
    }
    
    if (fullscreenChartInstance.value) {
      fullscreenChartInstance.value.setOption(option);
    }
    
    // 更新最后更新时间
    const now = new Date();
    lastUpdateTime.value = `最后更新: ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    
  } catch (error) {
    console.error('加载图表数据失败:', error);
  } finally {
    loading.value = false;
  }
}

// 刷新数据
const handleRefresh = () => {
  loadChartData();
};

// 全屏显示
const handleFullscreen = () => {
  fullscreenVisible.value = true;
  
  // 延迟初始化全屏图表，确保DOM已渲染
  setTimeout(() => {
    if (fullscreenChartContainer.value && !fullscreenChartInstance.value) {
      fullscreenChartInstance.value = initChart(fullscreenChartContainer.value);
      
      // 同步数据
      if (chartInstance.value) {
        const option = chartInstance.value.getOption();
        fullscreenChartInstance.value.setOption(option);
      }
    } else if (fullscreenChartInstance.value) {
      fullscreenChartInstance.value.resize();
    }
  }, 100);
};

// 关闭全屏
const handleCloseFullscreen = () => {
  fullscreenVisible.value = false;
};

// 获取图表截图
const getChartImage = () => {
  if (chartInstance.value) {
    return chartInstance.value.getDataURL({ 
      pixelRatio: 2, // 提高分辨率
      backgroundColor: '#fff'
    });
  }
  return null;
};

onMounted(() => {
  // 初始化图表
  if (chartContainer.value) {
    chartInstance.value = initChart(chartContainer.value);
    
    // 加载初始数据
    loadChartData();
    
    // 通知父组件图表已准备好
    emit('chartReady', { id: props.title, getImage: getChartImage });
  }
});

onUnmounted(() => {
  // 销毁图表实例
  if (chartInstance.value) {
    chartInstance.value.dispose();
  }
  if (fullscreenChartInstance.value) {
    fullscreenChartInstance.value.dispose();
  }
});

// 暴露方法给父组件
defineExpose({ handleRefresh, getChartImage });
</script>
