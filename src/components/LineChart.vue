<template>
  <BaseChart
    title="销售额趋势"
    :chart-option="chartOption"
    :on-data-refresh="loadData"
    @chart-ready="handleChartReady"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseChart from './BaseChart.vue'
import { generateLineData } from '../utils/mockData'

const chartData = ref({
  categories: [],
  series: []
})

const chartInstance = ref(null)

const chartOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985'
      }
    }
  },
  legend: {
    data: chartData.value.series.map(s => s.name),
    top: 0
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
      boundaryGap: false,
      data: chartData.value.categories
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: chartData.value.series.map(s => ({
    name: s.name,
    type: 'line',
    stack: 'Total',
    areaStyle: {},
    emphasis: {
      focus: 'series'
    },
    data: s.data
  }))
}))

const loadData = async () => {
  const data = await generateLineData()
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
