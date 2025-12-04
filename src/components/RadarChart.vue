<template>
  <BaseChart
    title="企业竞争力分析"
    :chart-option="chartOption"
    :on-data-refresh="loadData"
    @chart-ready="handleChartReady"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseChart from './BaseChart.vue'
import { generateRadarData } from '../utils/mockData'

const chartData = ref({
  indicators: [],
  data: []
})

const chartInstance = ref(null)

const chartOption = computed(() => ({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    data: chartData.value.data.map(d => d.name),
    top: 0
  },
  radar: {
    indicator: chartData.value.indicators
  },
  series: [
    {
      name: '企业竞争力',
      type: 'radar',
      data: chartData.value.data.map(d => ({
        value: d.value,
        name: d.name
      })),
      areaStyle: {
        opacity: 0.3
      }
    }
  ]
}))

const loadData = async () => {
  const data = await generateRadarData()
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
