<template>
  <BaseChart
    title="产品销售占比"
    :chart-option="chartOption"
    :on-data-refresh="loadData"
    @chart-ready="handleChartReady"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseChart from './BaseChart.vue'
import { generatePieData } from '../utils/mockData'

const chartData = ref([])
const chartInstance = ref(null)

const chartOption = computed(() => ({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    orient: 'vertical',
    left: 10,
    top: 20
  },
  series: [
    {
      name: '销售数量',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 20,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: chartData.value
    }
  ]
}))

const loadData = async () => {
  const data = await generatePieData()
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
