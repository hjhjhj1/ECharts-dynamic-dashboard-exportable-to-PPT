<template>
  <BaseChart
    title="地区销售对比"
    :chart-option="chartOption"
    :on-data-refresh="loadData"
    @chart-ready="handleChartReady"
  />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BaseChart from './BaseChart.vue'
import * as echarts from 'echarts'
import { generateBarData } from '../utils/mockData'

const chartData = ref({
  categories: [],
  data: []
})

const chartInstance = ref(null)

const chartOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'category',
      data: chartData.value.categories,
      axisTick: {
        alignWithLabel: true
      }
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: [
    {
      name: '销售数量',
      type: 'bar',
      barWidth: '60%',
      data: chartData.value.data,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#3b82f6' },
          { offset: 1, color: '#1d4ed8' }
        ])
      }
    }
  ]
}))

const loadData = async () => {
  const data = await generateBarData()
  chartData.value = data
}

const handleChartReady = (chart) => {
  chartInstance.value = chart
}

// 暴露获取图表实例的方法
defineExpose({
  getChartInstance: () => chartInstance.value
})
</script>
