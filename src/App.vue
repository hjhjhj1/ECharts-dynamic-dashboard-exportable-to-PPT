<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <!-- 页面标题 -->
    <div class="max-w-7xl mx-auto mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">
        ECharts 动态仪表盘
      </h1>
      <p class="text-gray-600">
        实时数据可视化与 PPT 导出功能
      </p>
    </div>

    <!-- 导出按钮 -->
    <div class="max-w-7xl mx-auto mb-6 flex justify-end">
      <button
        @click="handleExportPPT"
        class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg flex items-center"
        :disabled="exporting"
      >
        <svg
          v-if="!exporting"
          class="w-5 h-5 mr-2"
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
        <svg
          v-else
          class="w-5 h-5 mr-2 animate-spin"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        {{ exporting ? '导出中...' : '导出 PPT' }}
      </button>
    </div>

    <!-- 图表网格布局 -->
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- 折线图 -->
        <ChartCard
          ref="chartRefs.line"
          title="周度趋势"
          :fetch-data="generateLineChartData"
          @chart-ready="handleChartReady"
        ></ChartCard>

        <!-- 饼图 -->
        <ChartCard
          ref="chartRefs.pie"
          title="产品分布"
          :fetch-data="generatePieChartData"
          @chart-ready="handleChartReady"
        ></ChartCard>

        <!-- 柱状图 -->
        <ChartCard
          ref="chartRefs.bar"
          title="月度销售"
          :fetch-data="generateBarChartData"
          @chart-ready="handleChartReady"
        ></ChartCard>

        <!-- 仪表盘 -->
        <ChartCard
          ref="chartRefs.gauge"
          title="完成率"
          :fetch-data="generateGaugeChartData"
          @chart-ready="handleChartReady"
        ></ChartCard>

        <!-- 散点图 -->
        <ChartCard
          ref="chartRefs.scatter"
          title="数据分布"
          :fetch-data="generateScatterChartData"
          @chart-ready="handleChartReady"
        ></ChartCard>

        <!-- 雷达图 -->
        <ChartCard
          ref="chartRefs.radar"
          title="部门绩效"
          :fetch-data="generateRadarChartData"
          @chart-ready="handleChartReady"
        ></ChartCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import PptxGenJS from 'pptxgenjs';
import ChartCard from './components/ChartCard.vue';
import {
  generateLineChartData,
  generatePieChartData,
  generateBarChartData,
  generateGaugeChartData,
  generateScatterChartData,
  generateRadarChartData
} from './utils/mockData';

// 图表引用
const chartRefs = ref({
  line: null,
  pie: null,
  bar: null,
  gauge: null,
  scatter: null,
  radar: null
});

// 准备好的图表
const readyCharts = ref([]);

// 导出状态
const exporting = ref(false);

// 自动刷新定时器
let autoRefreshTimer = null;

// 图表准备好时的回调
const handleChartReady = (chart) => {
  readyCharts.value.push(chart);
};

// 自动刷新所有图表
const autoRefreshCharts = async () => {
  const chartKeys = Object.keys(chartRefs.value);

  for (let i = 0; i < chartKeys.length; i++) {
    const chartRef = chartRefs.value[chartKeys[i]];
    if (chartRef) {
      await chartRef.handleRefresh();

      // 每个图表刷新后等待 1 秒
      if (i < chartKeys.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
  }
};

// 导出 PPT
const handleExportPPT = async () => {
  if (exporting.value) return;

  exporting.value = true;

  try {
    // 创建 PPT 实例
    const pptx = new PptxGenJS();

    // 遍历所有准备好的图表
    for (const chart of readyCharts.value) {
      const imageData = chart.getImage();

      if (imageData) {
        // 创建新幻灯片
        const slide = pptx.addSlide();

        // 添加图表标题
        slide.addText(chart.id, {
          x: 0.5,
          y: 0.3,
          w: 9,
          h: 0.8,
          fontSize: 24,
          bold: true,
          color: '363636'
        });

        // 添加图表图片
        slide.addImage({
          data: imageData,
          x: 0.5,
          y: 1.2,
          w: 9,
          h: 5
        });
      }
    }

    // 导出 PPT
    const fileName = `仪表盘报告_${new Date().toISOString().slice(0, 10)}.pptx`;
    await pptx.writeFile({ fileName: fileName });

    console.log('PPT 导出成功');

  } catch (error) {
    console.error('PPT 导出失败:', error);
    alert('PPT 导出失败，请重试');
  } finally {
    exporting.value = false;
  }
};

onMounted(() => {
  // 启动自动刷新（每 30 秒）
  autoRefreshTimer = setInterval(() => {
    autoRefreshCharts();
  }, 30000);
});

onUnmounted(() => {
  // 清除定时器
  if (autoRefreshTimer) {
    clearInterval(autoRefreshTimer);
  }
});
</script>
